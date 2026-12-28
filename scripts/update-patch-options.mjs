#!/usr/bin/env node
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = path.join(ROOT, "public", "patch-options.json");

const SOURCES = {
  nixos: "https://nixos.org/manual/nixos/unstable/options",
  homeManager: "https://home-manager-options.extranix.com/data/options-master.json",
  flakeParts: "https://flake.parts/options/flake-parts.html",
  nixpkgsManual: "https://nixos.org/manual/nixpkgs/unstable/",
  nixpkgsLib: "https://raw.githubusercontent.com/NixOS/nixpkgs/nixos-unstable/lib/default.nix",
};

const MAX_DESCRIPTION = 700;
const MAX_TYPE = 120;
const MAX_VALUE = 220;

function decodeEntities(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, digits) => String.fromCodePoint(Number.parseInt(digits, 16)))
    .replace(/&#(\d+);/g, (_, digits) => String.fromCodePoint(Number.parseInt(digits, 10)))
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

function stripHtml(value) {
  return decodeEntities(String(value ?? "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

function stripBlock(value) {
  return decodeEntities(
    String(value ?? "")
      .replace(/<\/(?:p|li|tr|pre|div|dt|dd)>/gi, "\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, " "),
  )
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function clip(value, limit) {
  const text = String(value ?? "").replace(/\s+/g, " ").trim();
  return text.length > limit ? `${text.slice(0, limit - 1)}…` : text;
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { "user-agent": "ojuny-site patch-options generator" },
  });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response.text();
}

function optionRecord(name, type, description, defaultValue = "", example = "", sourceName = "", sourceUrl = "") {
  const cleanName = name.trim();
  if (!cleanName || cleanName.startsWith("_imports_=")) return null;
  if (/^_imports_\b/.test(cleanName)) return null;
  return [
    cleanName,
    clip(stripHtml(type ?? ""), MAX_TYPE),
    clip(stripHtml(description ?? ""), MAX_DESCRIPTION),
    clip(stripHtml(defaultValue ?? ""), MAX_VALUE),
    clip(stripHtml(example ?? ""), MAX_VALUE),
    clip(stripHtml(sourceName ?? ""), MAX_VALUE),
    String(sourceUrl ?? "").trim(),
  ];
}

function parseNixosOptions(html) {
  const entries = [];
  const pattern =
    /<a id="opt-([^"]+)"[^>]*><\/a><a [^>]*><code class="option">([\s\S]*?)<\/code>/g;
  const matches = [...html.matchAll(pattern)];
  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    const id = match[1];
    if (id.startsWith("_imports_=")) continue;
    const name = stripHtml(match[2]);
    const end = matches[index + 1]?.index ?? html.length;
    const block = html.slice(match.index + match[0].length, end);
    const ddIndex = block.indexOf("<dd>");
    const typeIndex = block.indexOf('<span class="emphasis"><em>Type:', ddIndex === -1 ? 0 : ddIndex);
    const descriptionHtml =
      ddIndex >= 0 ? block.slice(ddIndex + 4, typeIndex >= 0 ? typeIndex : block.length) : "";
    const typeMatch = block.match(/<span class="emphasis"><em>Type:<\/em><\/span>\s*([\s\S]*?)<\/p>/);
    const defaultMatch = block.match(
      /<span class="emphasis"><em>Default:<\/em><\/span>[\s\S]*?<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/,
    );
    const exampleMatch = block.match(
      /<span class="emphasis"><em>Example:<\/em><\/span>[\s\S]*?<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/,
    );
    const declarationMatch = block.match(
      /<code class="filename"><a class="filename"\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/,
    );
    const record = optionRecord(
      name,
      typeMatch?.[1] ?? "",
      stripBlock(descriptionHtml),
      defaultMatch?.[1] ?? "",
      exampleMatch?.[1] ?? "",
      declarationMatch ? stripHtml(declarationMatch[2]) : "",
      declarationMatch?.[1] ?? "",
    );
    if (record) entries.push(record);
  }
  return entries;
}

function parseHomeManagerOptions(json) {
  const entries = [];
  for (const option of json.options ?? []) {
    const declaration = Array.isArray(option.declarations) ? option.declarations[0] : undefined;
    const record = optionRecord(
      option.title ?? "",
      option.type ?? "",
      option.description ?? "",
      option.default ?? "",
      option.example ?? "",
      declaration?.name ?? "",
      declaration?.url ?? "",
    );
    if (record) entries.push(record);
  }
  return entries;
}

function parseFlakePartsOptions(html) {
  const entries = [];
  const pattern = /<h2 id="opt-([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g;
  const matches = [...html.matchAll(pattern)];
  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    const name = stripHtml(match[2]);
    const end = matches[index + 1]?.index ?? html.length;
    const block = html.slice(match.index + match[0].length, end);
    const typeIndex = block.indexOf("<p><em>Type:</em>");
    const descriptionHtml = typeIndex >= 0 ? block.slice(0, typeIndex) : block.match(/<p>([\s\S]*?)<\/p>/)?.[0] ?? "";
    const typeMatch = block.match(/<p><em>Type:<\/em>\s*([\s\S]*?)<\/p>/);
    const defaultMatch = block.match(
      /<p><em>Default:<\/em><\/p>\s*<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/,
    );
    const declarationMatch = block.match(
      /<p><em>Declared by:<\/em><\/p>\s*<ul>[\s\S]*?<li><a href="([^"]+)">([\s\S]*?)<\/a>/,
    );
    const record = optionRecord(
      name,
      typeMatch?.[1] ?? "",
      stripBlock(descriptionHtml),
      defaultMatch?.[1] ?? "",
      "",
      declarationMatch ? stripHtml(declarationMatch[2]) : "",
      declarationMatch?.[1] ?? "",
    );
    if (record) entries.push(record);
  }
  const extra = [
    "flake.modules",
    "flake.modules.nixos",
    "flake.modules.homeManager",
    "flake.modules.flake",
    "flake.nixosModules",
    "flake.homeManagerModules",
    "perSystem.packages",
    "perSystem.apps",
    "perSystem.checks",
    "perSystem.devShells",
    "perSystem.formatter",
    "perSystem.legacyPackages",
    "perSystem.overlays",
  ];
  for (const name of extra) {
    if (!entries.some(([existing]) => existing === name)) {
      entries.push([name, "", "", "", "", "", ""]);
    }
  }
  return entries;
}

function parseLib(manualHtml, defaultNix) {
  const functions = new Set();
  const types = new Set();
  for (const match of manualHtml.matchAll(/id="function-library-lib\.([^"]+)"/g)) {
    const raw = decodeEntities(match[1]).replace(/-prime\b/g, "'");
    if (raw.startsWith("types.")) types.add(`lib.${raw}`);
    else functions.add(`lib.${raw}`);
  }

  const topLevel = new Set();
  for (const match of defaultNix.matchAll(/inherit\s*\(self\.\w+\)\s*([\s\S]*?);/g)) {
    for (const raw of match[1].split(/\s+/)) {
      const name = raw.replace(/^"|"$/g, "").replace(/^{|}$/g, "");
      if (/^[A-Za-z_][A-Za-z0-9_'-]*$/.test(name)) topLevel.add(`lib.${name}`);
    }
  }
  for (const match of defaultNix.matchAll(/inherit\s*\(builtins\)\s*([\s\S]*?);/g)) {
    for (const raw of match[1].split(/\s+/)) {
      if (/^[A-Za-z_][A-Za-z0-9_']*$/.test(raw)) topLevel.add(`lib.${raw}`);
    }
  }

  const namespaces = new Set(["lib"]);
  for (const value of [...functions, ...types]) {
    const segments = value.split(".");
    if (segments.length > 2) namespaces.add(segments.slice(0, 2).join("."));
  }
  for (const name of [
    "trivial", "fixedPoints", "attrsets", "lists", "strings", "stringsWithDeps",
    "customisation", "derivations", "maintainers", "teams", "meta", "versions",
    "modules", "options", "types", "licenses", "sourceTypes", "systems", "cli",
    "gvariant", "generators", "asserts", "debug", "misc", "fetchers", "services",
    "genericModules", "path", "filesystem", "fileset", "sources", "platforms",
    "kernel", "network", "flakes",
  ]) {
    namespaces.add(`lib.${name}`);
  }

  return {
    functions: [...functions].sort(),
    types: [...types].sort(),
    topLevel: [...topLevel].sort(),
    namespaces: [...namespaces].sort(),
  };
}

const BUILTINS = [
  "abort", "add", "all", "any", "appendContext", "attrNames", "attrValues",
  "baseNameOf", "bitAnd", "bitOr", "bitXor", "builtins", "catAttrs", "ceil",
  "compareVersions", "concatLists", "concatMap", "concatStringsSep",
  "currentSystem", "deepSeq", "dirOf", "div", "elem", "elemAt", "fetchGit",
  "fetchMercurial", "fetchTarball", "fetchTree", "filter", "filterSource",
  "floor", "foldl'", "fromJSON", "fromTOML", "functionArgs", "genList",
  "genericClosure", "getAttr", "getContext", "getEnv", "getFlake", "groupBy",
  "hasAttr", "hasContext", "hashFile", "hashString", "head", "import",
  "intersectAttrs", "isAttrs", "isBool", "isFloat", "isFunction", "isInt",
  "isList", "isNull", "isPath", "isString", "langVersion", "length",
  "lessThan", "listToAttrs", "map", "mapAttrs", "match", "max", "min", "mul",
  "nixPath", "nixVersion", "parseDrvName", "parseFlakeRef", "partition", "path",
  "pathExists", "placeholder", "readDir", "readFile", "readFileType",
  "removeAttrs", "replaceStrings", "seq", "sort", "split", "splitVersion",
  "storeDir", "storePath", "stringLength", "sub", "substring", "tail", "toFile",
  "toJSON", "toPath", "toString", "toXML", "trace", "traceVerbose", "tryEval",
  "typeOf", "unsafeDiscardStringContext", "unsafeGetAttrPos", "zipAttrsWith",
];

const NAMES = [
  "active", "assert", "cfg", "config", "else", "false", "flake", "flake-parts",
  "flake-parts.lib", "flake-parts.lib.attrsWith", "flake-parts.lib.defaultModule",
  "flake-parts.lib.deferredModuleWith", "flake-parts.lib.evalFlakeModule",
  "flake-parts.lib.importAndPublish", "flake-parts.lib.importApply",
  "flake-parts.lib.memoizeStr", "flake-parts.lib.mkAliasOptionModule",
  "flake-parts.lib.mkDeferredModuleOption", "flake-parts.lib.mkDeferredModuleType",
  "flake-parts.lib.mkFlake", "flake-parts.lib.mkPerSystemOption",
  "flake-parts.lib.mkPerSystemType", "flake-parts.lib.mkSubmoduleOptions",
  "flake-parts.lib.mkTransposedPerSystemModule", "getSystem", "home", "if",
  "inherit", "inputs", "inputs'", "let", "lib", "mkFlake", "moduleWithSystem",
  "modulesPath", "nixosConfig", "nixpkgs", "null", "options", "osConfig",
  "perSystem", "pkgs", "rec", "self", "self'", "system", "then", "true",
  "with", "withSystem", "boot", "console", "desktop", "environment", "fonts",
  "gtk", "hardware", "home", "i18n", "networking", "nix", "nixpkgs", "ojuny",
  "programs", "qt", "security", "services", "stylix", "systemd", "time",
  "users", "virtualisation", "xdg",
];

function uniqueSorted(records) {
  const seen = new Map();
  for (const record of records) {
    if (!record) continue;
    if (!seen.has(record[0])) seen.set(record[0], record);
  }
  return [...seen.values()].sort((a, b) => a[0].localeCompare(b[0]));
}

async function main() {
  const [nixosHtml, hmText, flakePartsHtml, manualHtml, libDefault] = await Promise.all([
    fetchText(SOURCES.nixos),
    fetchText(SOURCES.homeManager),
    fetchText(SOURCES.flakeParts),
    fetchText(SOURCES.nixpkgsManual),
    fetchText(SOURCES.nixpkgsLib),
  ]);

  const nixos = uniqueSorted(parseNixosOptions(nixosHtml));
  const homeManager = uniqueSorted(parseHomeManagerOptions(JSON.parse(hmText)));
  const flakeParts = uniqueSorted(parseFlakePartsOptions(flakePartsHtml));
  const lib = parseLib(manualHtml, libDefault);

  const data = {
    generated: new Date().toISOString().slice(0, 10),
    sources: SOURCES,
    nixos,
    homeManager,
    flakeParts,
    lib,
    builtins: BUILTINS,
    names: [...new Set(NAMES)].sort(),
  };

  await writeFile(OUTPUT, `${JSON.stringify(data)}\n`);
  const size = JSON.stringify(data).length;
  console.log(
    `Wrote ${path.relative(ROOT, OUTPUT)}: ${nixos.length} NixOS, ${homeManager.length} Home Manager, ` +
      `${flakeParts.length} flake-parts options, ${lib.functions.length} lib functions, ` +
      `${lib.types.length} lib types, ${lib.topLevel.length} lib aliases (${(size / 1024).toFixed(0)} KiB)`,
  );
}

await main();
