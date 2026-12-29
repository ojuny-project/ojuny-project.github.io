#!/usr/bin/env node
import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { x } from "tar";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CATALOGUE_OUTPUT = join(ROOT, "src", "data", "catalogue.json");
const TAGS_OUTPUT = join(ROOT, "src", "data", "catalogue-tags.json");

const PATCH_REPOSITORY = "ojuny-patches";
const SERVER_MODULE_REPOSITORY = "ojuny-server-modules";

async function downloadRepository(repository) {
  const workdir = await mkdtemp(join(tmpdir(), `ojuny-catalogue-${repository}-`));
  const url = `https://codeload.github.com/ojuny-project/${repository}/tar.gz/main`;
  const response = await fetch(url, {
    headers: { "user-agent": "ojuny-site catalogue generator" },
  });
  if (!response.ok) {
    throw new Error(`${url}: HTTP ${response.status}`);
  }
  const archive = join(workdir, "repository.tar.gz");
  await writeFile(archive, Buffer.from(await response.arrayBuffer()));
  await x({ file: archive, cwd: workdir });
  const entries = await readdir(workdir, { withFileTypes: true });
  const root = entries.find(
    (entry) => entry.isDirectory() && entry.name.startsWith(`${repository}-`),
  );
  if (!root) {
    throw new Error(`${repository}: extracted directory not found`);
  }
  return { workdir, root: join(workdir, root.name) };
}

function parsePatchMetadata(text) {
  const fields = {};
  for (const line of text.replace(/\r\n?/g, "\n").split("\n")) {
    const match = line.match(/^(name|id|description|dependencies|version|tags):[ \t]*(.*)$/);
    if (match) fields[match[1]] = match[2].trim();
  }
  return fields;
}

function splitList(value) {
  return String(value ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

async function loadPatches(root) {
  const entries = await readdir(root, { withFileTypes: true });
  const patches = [];
  const tags = {};
  const directories = entries
    .filter((entry) => entry.isDirectory() && entry.name.startsWith("patch-"))
    .map((entry) => entry.name)
    .sort();

  for (const directory of directories) {
    const file = join(root, directory, "metadata.md");
    let text;
    try {
      text = await readFile(file, "utf8");
    } catch {
      continue;
    }
    const fields = parsePatchMetadata(text);
    const id = fields.id || directory;
    const version = Number.parseInt(fields.version ?? "", 10);
    if (!fields.name || !fields.description || Number.isNaN(version)) {
      throw new Error(`${directory}/metadata.md: missing name, description or numeric version`);
    }
    patches.push({
      id,
      name: fields.name,
      version,
      description: fields.description,
      dependencies: splitList(fields.dependencies),
    });
    tags[id] = splitList(fields.tags).map((tag) => tag.toLowerCase());
  }

  patches.sort((left, right) => left.id.localeCompare(right.id));
  return { patches, tags };
}

function flattenDependencies(entries) {
  return (entries ?? []).map((entry) => {
    if (typeof entry === "string") return entry;
    if (entry && Array.isArray(entry.anyOf)) return entry.anyOf.join(" or ");
    return String(entry);
  });
}

async function loadServerModules(root) {
  const modulesRoot = join(root, "modules");
  const entries = await readdir(modulesRoot, { withFileTypes: true });
  const modules = [];
  const directories = entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  for (const directory of directories) {
    const file = join(modulesRoot, directory, "metadata.json");
    let metadata;
    try {
      metadata = JSON.parse(await readFile(file, "utf8"));
    } catch {
      continue;
    }
    if (!metadata || typeof metadata !== "object" || !metadata.id) continue;
    modules.push({
      id: metadata.id,
      name: metadata.name,
      kind: metadata.kind,
      version: metadata.version,
      backendVersion: metadata.backendVersion,
      description: metadata.description,
      dependencies: flattenDependencies(metadata.dependencies),
      requiredRepositories: metadata.requiresRepositories ?? [],
    });
  }

  modules.sort((left, right) => left.id.localeCompare(right.id));
  return modules;
}

function formatTags(tags) {
  const entries = Object.entries(tags);
  const lines = entries.map(([id, values]) => {
    const encoded = values.map((value) => JSON.stringify(value)).join(", ");
    return `  ${JSON.stringify(id)}: [${encoded}]`;
  });
  return `{\n${lines.join(",\n")}\n}\n`;
}

const patchesRepository = await downloadRepository(PATCH_REPOSITORY);
const serverModulesRepository = await downloadRepository(SERVER_MODULE_REPOSITORY);

try {
  const { patches, tags } = await loadPatches(patchesRepository.root);
  const serverModules = await loadServerModules(serverModulesRepository.root);
  const catalogue = { patches, serverModules };
  await writeFile(CATALOGUE_OUTPUT, `${JSON.stringify(catalogue, null, 2)}\n`);
  await writeFile(TAGS_OUTPUT, formatTags(tags));
  console.log(
    `Wrote ${patches.length} patches and ${serverModules.length} server modules to ${path.relative(ROOT, CATALOGUE_OUTPUT)}`,
  );
} finally {
  await rm(patchesRepository.workdir, { recursive: true, force: true });
  await rm(serverModulesRepository.workdir, { recursive: true, force: true });
}
