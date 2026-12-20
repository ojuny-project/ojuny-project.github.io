import { spawnSync } from "node:child_process";
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import process from "node:process";

export const ROOT = path.resolve(import.meta.dirname, "../..");

export function run(command, args, options = {}) {
  const environment = {
    ...process.env,
    npm_config_cache: path.join(tmpdir(), "ojuny-site-npm-cache"),
    ...options.env,
  };
  if (!environment.HOME || environment.HOME === "/homeless-shelter") {
    environment.HOME = tmpdir();
  }
  const result = spawnSync(command, args, {
    cwd: ROOT,
    encoding: "utf8",
    timeout: 1800000,
    ...options,
    env: environment,
  });
  return {
    status: result.status,
    stdout: result.stdout ?? "",
    stderr: result.stderr ?? "",
    error: result.error,
  };
}

export function runNode(args, options = {}) {
  return run(process.execPath, args, options);
}

export function stripAnsi(text) {
  return text.replace(/\x1b\[[0-9;]*m/g, "");
}

export function output(result) {
  return stripAnsi(`${result.stdout}\n${result.stderr}`);
}

let docsResult;
export function checkDocs() {
  docsResult ??= runNode(["scripts/check-docs.mjs", "src/content/docs"]);
  return docsResult;
}

let variantsResult;
export function checkVariants() {
  variantsResult ??= runNode(["scripts/check-variants.mjs"]);
  return variantsResult;
}

export function tempDir(prefix = "ojuny-site-inventory-") {
  return mkdtempSync(path.join(tmpdir(), prefix));
}

export function copyEntries(destination, entries) {
  for (const entry of entries) {
    cpSync(path.join(ROOT, entry), path.join(destination, entry), {
      recursive: true,
    });
  }
}

export function copyTree(entries) {
  const destination = tempDir();
  copyEntries(destination, entries);
  return destination;
}

export function writeFiles(root, files) {
  for (const [relative, contents] of Object.entries(files)) {
    const target = path.join(root, relative);
    mkdirSync(path.dirname(target), { recursive: true });
    writeFileSync(target, contents, "utf8");
  }
}

export function readJson(root, relative) {
  return JSON.parse(readFileSync(path.join(root, relative), "utf8"));
}

export function writeJson(root, relative, value) {
  writeFiles(root, { [relative]: `${JSON.stringify(value, null, 2)}\n` });
}

let workspace;
function createWorkspace() {
  workspace = tempDir("ojuny-site-build-");
  copyEntries(workspace, [
    "astro.config.mjs",
    "package.json",
    "package-lock.json",
    "tsconfig.json",
    ".nvmrc",
    "public",
    "scripts",
    "src",
  ]);
  cpSync(path.join(ROOT, "node_modules"), path.join(workspace, "node_modules"), {
    recursive: true,
  });
  return workspace;
}

export function resetWorkspace() {
  const root = workspace ?? createWorkspace();
  for (const entry of [
    "astro.config.mjs",
    "package.json",
    "tsconfig.json",
    ".nvmrc",
    "public",
    "scripts",
    "src",
  ]) {
    rmSync(path.join(root, entry), { recursive: true, force: true });
    cpSync(path.join(ROOT, entry), path.join(root, entry), { recursive: true });
  }
  rmSync(path.join(root, "dist"), { recursive: true, force: true });
  rmSync(path.join(root, ".astro"), { recursive: true, force: true });
  return root;
}

export function runBuild(files = {}) {
  const root = resetWorkspace();
  writeFiles(root, files);
  return { root, result: run("npm", ["run", "build"], { cwd: root }) };
}

export function runAstroCheck(files = {}) {
  const root = resetWorkspace();
  writeFiles(root, files);
  return { root, result: run("npx", ["astro", "check"], { cwd: root }) };
}
