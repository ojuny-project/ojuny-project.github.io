import assert from "node:assert/strict";
import { readFileSync, rmSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  ROOT,
  checkDocs,
  checkVariants,
  copyTree,
  output,
  readJson,
  resetWorkspace,
  run,
  runAstroCheck,
  runBuild,
  runNode,
  tempDir,
  writeFiles,
  writeJson,
} from "./helpers.js";

function assertOk(result) {
  assert.equal(result.status, 0, output(result));
}

function assertFailed(result) {
  assert.notEqual(result.status, 0, output(result));
}

function variantCheckLines(result) {
  return result.stderr
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !/^npm (warn|notice)(\s|$)/.test(line));
}

function docsPage(extra = "") {
  return `---\ntitle: Inventory fixture\ndescription: Inventory fixture page.\n${extra}\n---\n\nBody.\n`;
}

function fixturePage(body) {
  return `---\ntitle: Inventory fixture\ndescription: Inventory fixture page.\n---\n\n${body}\n`;
}

function docsFixture(files) {
  const root = tempDir();
  writeFiles(root, files);
  return root;
}

function checkDocsAt(root) {
  return runNode([path.join(ROOT, "scripts/check-docs.mjs"), root]);
}

function variantFixture() {
  return copyTree(["scripts", "src/data", "src/content/docs"]);
}

function checkVariantsAt(root) {
  return runNode([path.join(ROOT, "scripts/check-variants.mjs")], { cwd: root });
}

function metricsFixture(files) {
  const root = tempDir();
  writeFiles(root, files);
  return root;
}

function runMetrics(root, ...args) {
  return runNode([path.join(ROOT, "scripts/docs-metrics.mjs"), ...args], {
    cwd: root,
  });
}

function replaceFile(root, relative, replacer) {
  const source = readFileSync(path.join(root, relative), "utf8");
  writeFiles(root, { [relative]: replacer(source) });
}

// INVENTORY: build.7.1
test("build.7.1", () => {
  const scripts = readJson(ROOT, "package.json").scripts;
  assert.match(scripts.check, /astro check/);
  const root = resetWorkspace();
  const result = run("npx", ["astro", "check"], { cwd: root });
  const text = output(result);
  assert.equal(result.status, 0, text);
  assert.match(text, /Result \(\d+ files\)/);
  assert.match(text, /0 errors/);
});

// INVENTORY: build.7.2
test("build.7.2", () => {
  const { result } = runAstroCheck({
    "src/pages/check/type-error.astro":
      '---\nconst value: number = "text";\n---\n<p>{value}</p>\n',
  });
  const text = output(result);
  assertFailed(result);
  assert.match(text, /src\/pages\/check\/type-error\.astro:2/);
  assert.match(text, /ts\(2322\)/);
});

// INVENTORY: build.7.3
test("build.7.3", () => {
  const root = resetWorkspace();
  const result = run("npx", ["astro", "check"], { cwd: root });
  const text = output(result);
  assertOk(result);
  assert.match(text, /0 errors/);
});

// INVENTORY: build.8.2
test("build.8.2", () => {
  const root = copyTree([
    "scripts",
    "src/data",
    "src/content/docs",
    "package.json",
  ]);
  const variants = readJson(root, "src/data/variants.json");
  variants[0].defaultScheme = "missing-scheme";
  writeJson(root, "src/data/variants.json", variants);

  const result = run("npm", ["run", "check:variants"], { cwd: root });
  const text = output(result);
  assert.equal(result.status, 1, text);
  assert.match(result.stderr, /missing base16 scheme/);
  const lines = variantCheckLines(result);
  assert.ok(lines.length > 0, text);
  for (const line of lines) assert.match(line, /^variant check: /);
});

// INVENTORY: build.17.1
test("build.17.1", () => {
  const { result } = runBuild({
    "src/content/docs/tools/inventory-type.md": docsPage("type: bogus"),
  });
  const text = output(result);
  assertFailed(result);
  assert.match(text, /type: Invalid option/);
});

// INVENTORY: build.17.2
test("build.17.2", () => {
  const { result } = runBuild({
    "src/content/docs/tools/inventory-audience.md": docsPage("audience: bogus"),
  });
  const text = output(result);
  assertFailed(result);
  assert.match(text, /audience: Invalid option/);
});

// INVENTORY: build.17.3
test("build.17.3", () => {
  const statuses = [
    "tested",
    "untested",
    "unsupported",
    "pending",
    "deprecated",
  ];
  const validPages = Object.fromEntries(
    statuses.map((status) => [
      `src/content/docs/tools/inventory-status-${status}.md`,
      docsPage(`status: ${status}`),
    ]),
  );
  const valid = runBuild(validPages);
  assertOk(valid.result);

  const invalid = runBuild({
    ...validPages,
    "src/content/docs/tools/inventory-status-bogus.md": docsPage(
      "status: bogus",
    ),
  });
  const text = output(invalid.result);
  assertFailed(invalid.result);
  assert.match(text, /status: Invalid option/);
});

// INVENTORY: build.17.4
test("build.17.4", () => {
  const { root, result } = runBuild({
    "src/content/docs/tools/inventory-generated.md": docsPage(),
    "src/pages/check/build-17-4.astro":
      '---\nimport { getCollection } from "astro:content";\nconst entry = (await getCollection("docs")).find((item) => item.id === "tools/inventory-generated");\n---\n<p>{JSON.stringify(entry?.data.generated)}</p>\n',
  });
  assertOk(result);
  const html = readFileSync(
    path.join(root, "dist/check/build-17-4/index.html"),
    "utf8",
  );
  assert.match(html, /<p>false<\/p>/);
});

// INVENTORY: build.17.5
test("build.17.5", () => {
  const { result } = runBuild({
    "src/content/docs/tools/inventory-applies.md": docsPage('appliesTo: ""'),
  });
  const text = output(result);
  assertFailed(result);
  assert.match(text, /appliesTo: Too small/);
});

// INVENTORY: build.17.6
test("build.17.6", () => {
  const { root, result } = runBuild({
    "src/content/docs/tools/inventory-source.md": docsPage(
      "source: template-source",
    ),
    "src/content/docs/tools/inventory-nosource.md": docsPage(),
    "src/pages/check/build-17-6.astro":
      '---\nimport { getCollection } from "astro:content";\nconst entries = await getCollection("docs");\nconst withSource = entries.find((item) => item.id === "tools/inventory-source");\nconst withoutSource = entries.find((item) => item.id === "tools/inventory-nosource");\n---\n<p id="with">{withSource?.data.source ?? ""}</p>\n<p id="without">{withoutSource?.data.source ?? ""}</p>\n',
  });
  assertOk(result);
  const html = readFileSync(
    path.join(root, "dist/check/build-17-6/index.html"),
    "utf8",
  );
  assert.match(html, /id="with">template-source<\/p>/);
  assert.match(html, /id="without"><\/p>/);
});

// INVENTORY: build.17.7
test("build.17.7", () => {
  const { root, result } = runBuild({
    "src/content/docs/tools/inventory-reviewed.md": docsPage(
      "reviewed: 2026-01-02",
    ),
    "src/pages/check/build-17-7.astro":
      '---\nimport { getCollection } from "astro:content";\nconst entry = (await getCollection("docs")).find((item) => item.id === "tools/inventory-reviewed");\n---\n<p>{entry?.data.reviewed?.constructor.name}</p>\n',
  });
  assertOk(result);
  const html = readFileSync(
    path.join(root, "dist/check/build-17-7/index.html"),
    "utf8",
  );
  assert.match(html, /<p>Date<\/p>/);
});

// INVENTORY: build.20.1
test("build.20.1", () => {
  const result = checkDocs();
  const text = output(result);
  assertOk(result);
  assert.match(text, /check-docs: ok\.\s*$/);
});

// INVENTORY: build.20.2
test("build.20.2", () => {
  const root = docsFixture({
    "page.md": "---\nsidebar:\n  order: 1\n---\n\nBody.\n",
  });
  const result = checkDocsAt(root);
  const text = output(result);
  assert.equal(result.status, 1, text);
  assert.match(text, /^page\.md:1 frontmatter needs title and description/m);
  assert.match(text, /1 frontmatter problem\(s\)/);
});

// INVENTORY: build.20.3
test("build.20.3", () => {
  const root = docsFixture({
    "page.md": fixturePage("See [missing](/nope)."),
  });
  const result = checkDocsAt(root);
  const text = output(result);
  assert.equal(result.status, 1, text);
  assert.match(text, /^page\.md:\d+ link does not resolve: \/nope/m);
});

// INVENTORY: build.20.4
test("build.20.4", () => {
  const root = docsFixture({
    "page.md": fixturePage(
      "[a](https://example.com) [b](#anchor) [c](//cdn.example.com/x) [d](mailto:user@example.com) [e](data:text/plain,x)",
    ),
  });
  const result = checkDocsAt(root);
  const text = output(result);
  assertOk(result);
  assert.match(text, /0 internal link\(s\)/);
  assert.doesNotMatch(text, /link does not resolve/);
});

// INVENTORY: build.20.5
test("build.20.5", () => {
  const root = docsFixture({
    "page.md": fixturePage("[manual](/ojuny-manual/x/)"),
  });
  const result = checkDocsAt(root);
  const text = output(result);
  assertOk(result);
  assert.match(text, /1 cross-site link\(s\)/);
  assert.doesNotMatch(text, /link does not resolve/);
});

// INVENTORY: build.20.6
test("build.20.6", () => {
  const root = docsFixture({
    "guide/page.md": fixturePage(
      "[a](../other) [b](../other.md) [c](../other.mdx) [d](../other/index.md)",
    ),
    "other.md": fixturePage("Other."),
    "other.mdx": fixturePage("Other."),
    "other/index.md": fixturePage("Other."),
  });
  const result = checkDocsAt(root);
  const text = output(result);
  assertOk(result);
  assert.match(text, /4 internal link\(s\)/);
  assert.doesNotMatch(text, /link does not resolve/);
});

// INVENTORY: build.20.7
test("build.20.7", () => {
  const root = docsFixture({
    "page.md": fixturePage(
      "your-org github:you/ TBD TODO coming soon see defaults/schema",
    ),
  });
  const result = checkDocsAt(root);
  const text = output(result);
  assert.equal(result.status, 1, text);
  const lines = text
    .split("\n")
    .filter((line) => line.includes("placeholder string:"));
  assert.equal(lines.length, 6, text);
  for (const label of [
    "your-org",
    "github:you/",
    "TBD",
    "TODO",
    "coming soon",
    "see defaults/schema",
  ]) {
    assert.ok(lines.some((line) => line.includes(label)), text);
  }
  assert.match(text, /6 placeholder\(s\)/);
});

// INVENTORY: build.20.8
test("build.20.8", () => {
  const root = docsFixture({
    "page-a.md": fixturePage("A.").replace(
      "description: Inventory fixture page.",
      "description: Inventory fixture page.\nsidebar:\n  order: 5",
    ),
    "page-b.md": fixturePage("B.").replace(
      "description: Inventory fixture page.",
      "description: Inventory fixture page.\nsidebar:\n  order: 5",
    ),
  });
  const result = checkDocsAt(root);
  const text = output(result);
  assert.equal(result.status, 1, text);
  assert.match(text, /duplicate sidebar order 5: page-a\.md, page-b\.md/);
});

// INVENTORY: build.20.9
test("build.20.9", () => {
  const root = docsFixture({
    "page-a.md": fixturePage("A.").replace(
      "description: Inventory fixture page.",
      "description: Inventory fixture page.\nsidebar:\n  order: 5",
    ),
    "page-b.md": fixturePage("B.").replace(
      "description: Inventory fixture page.",
      "description: Inventory fixture page.\nsidebar:\n  order: 5\n  hidden: true",
    ),
  });
  const result = checkDocsAt(root);
  const text = output(result);
  assertOk(result);
  assert.match(text, /0 duplicate order\(s\)/);
  assert.doesNotMatch(text, /duplicate sidebar order/);
});

// INVENTORY: build.20.10
test("build.20.10", () => {
  const root = path.join(tempDir(), "missing");
  const result = checkDocsAt(root);
  assert.equal(result.status, 2, output(result));
  assert.match(result.stderr, /^check-docs: /);
});

// INVENTORY: build.20.11
test("build.20.11", () => {
  const root = docsFixture({
    "bad.md":
      "---\nsidebar:\n  order: 5\n---\n\n[broken](/missing) TODO\n",
    "dup.md": fixturePage("Dup.").replace(
      "description: Inventory fixture page.",
      "description: Inventory fixture page.\nsidebar:\n  order: 5",
    ),
  });
  const result = checkDocsAt(root);
  const text = output(result);
  assert.equal(result.status, 1, text);
  assert.match(text, /2 page\(s\)/);
  assert.match(text, /1 internal link\(s\)/);
  assert.match(text, /0 cross-site link\(s\)/);
  assert.match(text, /1 placeholder\(s\)/);
  assert.match(text, /1 frontmatter problem\(s\)/);
  assert.match(text, /2 duplicate order\(s\)/);
});

// INVENTORY: build.20.12
test("build.20.12", () => {
  const root = docsFixture({
    "page.md": fixturePage("Body."),
    "node_modules/hidden.md": fixturePage("TODO"),
    ".git/hidden.md": fixturePage("TODO"),
  });
  const result = checkDocsAt(root);
  const text = output(result);
  assertOk(result);
  assert.match(text, /0 placeholder\(s\)/);
});

// INVENTORY: build.21.1
test("build.21.1", () => {
  const result = checkVariants();
  const text = output(result);
  assertOk(result);
  assert.match(text, /variant check: 6 variants OK/);
});

// INVENTORY: build.21.2
test("build.21.2", () => {
  const root = variantFixture();
  writeFiles(root, {
    "src/content/docs/scratch/index.md": docsPage(),
  });
  const result = checkVariantsAt(root);
  const text = output(result);
  assert.equal(result.status, 1, text);
  assert.match(
    result.stderr,
    /scratch: content directory is neither core docs nor a variant slug/,
  );
});

// INVENTORY: build.21.3
test("build.21.3", () => {
  const root = variantFixture();
  const variants = readJson(root, "src/data/variants.json");
  delete variants[0].slug;
  writeJson(root, "src/data/variants.json", variants);
  const result = checkVariantsAt(root);
  const text = output(result);
  assert.equal(result.status, 1, text);
  assert.match(
    result.stderr,
    /\(missing slug\) needs slug, name, and defaultScheme/,
  );
});

// INVENTORY: build.21.15
test("build.21.15", () => {
  const root = variantFixture();
  const variants = readJson(root, "src/data/variants.json");
  delete variants[0].slug;
  writeJson(root, "src/data/variants.json", variants);
  const result = checkVariantsAt(root);
  assert.equal(result.status, 1, output(result));
  assert.doesNotMatch(
    result.stderr,
    /missing variant hero page|missing variant documentation directory|missing unreleased marker/,
  );
});

// INVENTORY: build.21.4
test("build.21.4", () => {
  const root = variantFixture();
  const variants = readJson(root, "src/data/variants.json");
  variants[0].defaultScheme = "missing-scheme";
  writeJson(root, "src/data/variants.json", variants);
  const result = checkVariantsAt(root);
  assert.equal(result.status, 1, output(result));
  assert.match(result.stderr, /uses missing base16 scheme missing-scheme/);
});

// INVENTORY: build.21.5
test("build.21.5", () => {
  const root = variantFixture();
  rmSync(path.join(root, "src/content/docs/pro/index.mdx"));
  const result = checkVariantsAt(root);
  assert.equal(result.status, 1, output(result));
  assert.match(result.stderr, /missing variant hero page/);
});

// INVENTORY: build.21.6
test("build.21.6", () => {
  const root = variantFixture();
  replaceFile(root, "src/content/docs/pro/index.mdx", (source) =>
    source.replace(/^description:.*\n/m, ""),
  );
  const result = checkVariantsAt(root);
  assert.equal(result.status, 1, output(result));
  assert.match(result.stderr, /frontmatter needs title and description/);
});

// INVENTORY: build.21.7
test("build.21.7", () => {
  const root = variantFixture();
  replaceFile(root, "src/content/docs/pro/index.mdx", (source) =>
    source.replace("template: splash", "template: docs"),
  );
  const result = checkVariantsAt(root);
  assert.equal(result.status, 1, output(result));
  assert.match(result.stderr, /hero page must use template: splash/);
});

// INVENTORY: build.21.8
test("build.21.8", () => {
  const missing = variantFixture();
  replaceFile(missing, "src/content/docs/pro/index.mdx", (source) =>
    source.replace(/^<VariantHero .*\n/m, ""),
  );
  const missingResult = checkVariantsAt(missing);
  assert.equal(missingResult.status, 1, output(missingResult));
  assert.match(
    missingResult.stderr,
    /hero page must render VariantHero with slug="pro"/,
  );

  const wrong = variantFixture();
  replaceFile(wrong, "src/content/docs/pro/index.mdx", (source) =>
    source.replace('<VariantHero slug="pro" />', '<VariantHero slug="bogus" />'),
  );
  const wrongResult = checkVariantsAt(wrong);
  assert.equal(wrongResult.status, 1, output(wrongResult));
  assert.match(
    wrongResult.stderr,
    /hero page must render VariantHero with slug="pro"/,
  );
});

// INVENTORY: build.21.9
test("build.21.9", () => {
  const root = variantFixture();
  rmSync(path.join(root, "src/content/docs/pro/docs"), {
    recursive: true,
    force: true,
  });
  const result = checkVariantsAt(root);
  assert.equal(result.status, 1, output(result));
  assert.match(result.stderr, /missing variant documentation directory/);
  assert.doesNotMatch(result.stderr, /pro\/docs.*frontmatter needs/);
});

// INVENTORY: build.21.10
test("build.21.10", () => {
  const missingOverview = variantFixture();
  rmSync(path.join(missingOverview, "src/content/docs/pro/docs/overview.md"));
  const overviewResult = checkVariantsAt(missingOverview);
  assert.equal(overviewResult.status, 1, output(overviewResult));
  assert.match(overviewResult.stderr, /variant needs an overview page/);

  const missingTools = variantFixture();
  rmSync(path.join(missingTools, "src/content/docs/pro/docs/overview.md"));
  rmSync(path.join(missingTools, "src/content/docs/pro/docs/tools.md"));
  const toolsResult = checkVariantsAt(missingTools);
  assert.equal(toolsResult.status, 1, output(toolsResult));
  assert.match(toolsResult.stderr, /variant needs a tools page/);
});

// INVENTORY: build.21.11
test("build.21.11", () => {
  const root = variantFixture();
  replaceFile(root, "src/content/docs/pro/docs/overview.md", (source) =>
    source.replace(/^type:.*\n/m, ""),
  );
  const result = checkVariantsAt(root);
  assert.equal(result.status, 1, output(result));
  assert.match(result.stderr, /frontmatter needs type/);
});

// INVENTORY: build.21.12
test("build.21.12", () => {
  const root = variantFixture();
  replaceFile(root, "src/content/docs/pro/docs/overview.md", (source) =>
    source.replace(/^sidebar:\n  order: \d+\n/m, ""),
  );
  const result = checkVariantsAt(root);
  assert.equal(result.status, 1, output(result));
  assert.match(result.stderr, /frontmatter needs sidebar\.order/);
});

// INVENTORY: build.21.13
test("build.21.13", () => {
  const root = variantFixture();
  replaceFile(root, "src/content/docs/pro/docs/overview.md", (source) =>
    source.replace("<!-- unreleased-marker -->", ""),
  );
  const result = checkVariantsAt(root);
  assert.equal(result.status, 1, output(result));
  assert.match(result.stderr, /missing unreleased marker/);
});

// INVENTORY: build.21.14
test("build.21.14", () => {
  const root = variantFixture();
  const variants = readJson(root, "src/data/variants.json");
  delete variants[0].slug;
  writeJson(root, "src/data/variants.json", variants);
  const result = checkVariantsAt(root);
  assert.equal(result.status, 1, output(result));
  const lines = variantCheckLines(result);
  assert.ok(lines.length > 0, output(result));
  for (const line of lines) assert.match(line, /^variant check: /);
});

// INVENTORY: build.22.1
test("build.22.1", () => {
  const result = runMetrics(ROOT, "--json");
  assertOk(result);
  const report = JSON.parse(result.stdout);
  assert.ok(report.files.length > 0);
  for (const file of report.files) {
    assert.match(file.file, /^src\/content\/docs\//);
  }
});

// INVENTORY: build.22.2
test("build.22.2", () => {
  const result = runMetrics(ROOT, "--json");
  assertOk(result);
  const report = JSON.parse(result.stdout);
  for (const key of [
    "fileCount",
    "warningCount",
    "files",
    "failures",
    "exceptions",
  ]) {
    assert.ok(Object.hasOwn(report, key), key);
  }
});

// INVENTORY: build.22.3
test("build.22.3", () => {
  const result = runMetrics(ROOT, "--help");
  assertOk(result);
  assert.match(result.stdout, /Usage: node scripts\/docs-metrics\.mjs/);
});

// INVENTORY: build.22.4
test("build.22.4", () => {
  const result = runMetrics(ROOT, "--bogus");
  assert.equal(result.status, 2, output(result));
  assert.match(result.stderr, /docs-metrics: Unknown option: --bogus/);
});

// INVENTORY: build.22.5
test("build.22.5", () => {
  const result = runMetrics(ROOT, "README.md");
  assert.equal(result.status, 2, output(result));
  assert.match(result.stderr, /docs-metrics: Not a directory: README\.md/);
});

// INVENTORY: build.22.6
test("build.22.6", () => {
  const root = metricsFixture({
    "page.md": fixturePage(
      "A sentence with an em dash \u2014 here.\n\nA sentence with an en dash \u2013 here.\n\nA sentence with a curly quote \u201chere\u201d.\n\nThis is not just a phrase.\n\n## Heading \u{1F600}\n\nIn summary",
    ),
  });
  const result = runMetrics(root, "--json", root);
  assert.equal(result.status, 1, output(result));
  const report = JSON.parse(result.stdout);
  assert.equal(report.failures.length, 6, JSON.stringify(report.failures));
  const rules = new Set(report.failures.map((failure) => failure.rule));
  for (const rule of [
    "em-dash",
    "en-dash",
    "curly-quote",
    "not-just",
    "closing-summary",
    "emoji-heading",
  ]) {
    assert.ok(rules.has(rule), rule);
  }
});

// INVENTORY: build.22.7
test("build.22.7", () => {
  const root = metricsFixture({
    "page.md": fixturePage(
      "Prose sentence.\n\n```text\n\u2014\n```\n\n    \u2014\n",
    ),
  });
  const result = runMetrics(root, "--json", root);
  assertOk(result);
  const report = JSON.parse(result.stdout);
  assert.equal(report.failures.length, 0, JSON.stringify(report.failures));
});

// INVENTORY: build.22.8
test("build.22.8", () => {
  const root = metricsFixture({
    "page.md": fixturePage(
      "<!-- docs-allow: em-dash, emdash, nope -->\n\nA sentence with an em dash \u2014 here.",
    ),
  });
  const result = runMetrics(root, "--json", root);
  assertOk(result);
  const report = JSON.parse(result.stdout);
  assert.equal(report.failures.length, 0, JSON.stringify(report.failures));
  assert.equal(report.exceptions.length, 1);
  assert.equal(report.exceptions[0].rule, "em-dash");
  assert.ok(
    report.files[0].warnings.some((warning) =>
      warning.includes('unknown docs-allow rule "nope"'),
    ),
  );
});

// INVENTORY: build.22.9
test("build.22.9", () => {
  const frontmatterWords = Array.from({ length: 50 }, () => "word").join(" ");
  const root = metricsFixture({
    "page.md": `---\ntitle: Metrics fixture\ndescription: ${frontmatterWords}\n---\n\nThree words here.\n`,
  });
  const result = runMetrics(root, "--json", root);
  assertOk(result);
  const report = JSON.parse(result.stdout);
  assert.equal(report.files[0].words, 3);
});

// INVENTORY: build.22.10
test("build.22.10", () => {
  const root = metricsFixture({
    "page.md": fixturePage(
      "This isn't a short sentence and it uses comprehensive robust leverage vocabulary to make a very long sentence that exceeds twenty five words in total length for sure.\n\nWe use not only one clause but another clause here to trigger the warning path while keeping this sentence long enough to exceed the twenty five word limit.\n\nThis third sentence also stays long enough to keep the mean sentence length well above the upper boundary of the expected range for this fixture.\n\nShort one.",
    ),
  });
  const result = runMetrics(root, "--json", root);
  assertOk(result);
  const warnings = JSON.parse(result.stdout).files[0].warnings;
  assert.ok(warnings.some((warning) => warning.includes("isn't")));
  assert.ok(warnings.some((warning) => warning.includes("not only")));
  assert.ok(warnings.some((warning) => warning.includes("vocabulary")));
  assert.ok(warnings.some((warning) => warning.includes("mean sentence length")));
  assert.ok(
    warnings.some((warning) => warning.includes("of sentences are under 8 words")),
  );
});

// INVENTORY: build.22.11
test("build.22.11", () => {
  const hard = metricsFixture({
    "page.md": fixturePage("An em dash \u2014 here."),
  });
  const hardResult = runMetrics(hard, hard);
  assert.equal(hardResult.status, 1, output(hardResult));

  const warning = metricsFixture({
    "page.md": fixturePage(
      "This isn't a long sentence with comprehensive vocabulary that we can use to trigger the vocabulary warning.",
    ),
  });
  const warningResult = runMetrics(warning, warning);
  assertOk(warningResult);
});

// INVENTORY: build.22.12
test("build.22.12", () => {
  const root = metricsFixture({});
  const result = runMetrics(root, root);
  assertOk(result);
  assert.match(result.stdout, /Scanned 0 file\(s\)/);
});

// INVENTORY: build.22.13
test("build.22.13", () => {
  const root = metricsFixture({
    "page.md": fixturePage("you your you"),
  });
  const result = runMetrics(root, "--json", root);
  assertOk(result);
  assert.equal(JSON.parse(result.stdout).files[0].youPerThousand, 1000);
});

// INVENTORY: variants.5.1
test("variants.5.1", () => {
  const { result } = runBuild({
    "src/pages/check/variant-hero-bogus.astro":
      '---\nimport VariantHero from "../../components/VariantHero.astro";\n---\n<VariantHero slug="bogus" />\n',
  });
  const text = output(result);
  assertFailed(result);
  assert.match(text, /Unknown Ojuny variant: bogus/);
});

// INVENTORY: variants.6.3
test("variants.6.3", () => {
  const { result } = runBuild({
    "src/pages/check/variant-notice-bogus.astro":
      '---\nimport VariantNotice from "../../components/VariantNotice.astro";\n---\n<VariantNotice slug="bogus" />\n',
  });
  const text = output(result);
  assertFailed(result);
  assert.match(text, /Unknown Ojuny variant: bogus/);
});

// INVENTORY: variants.8.7
test("variants.8.7", () => {
  const { root, result } = runBuild();
  replaceFile(root, "src/data/variant-content.ts", (source) =>
    source.replace("  pro: {", '  "pro-removed": {'),
  );
  const removed = run("npm", ["run", "build"], { cwd: root });
  const text = output(removed);
  assertFailed(removed);
  assert.match(text, /Missing landing content for Ojuny variant: pro/);
});

// INVENTORY: variants.8.8
test("variants.8.8", () => {
  const { result } = runBuild({
    "src/pages/check/variant-landing-bogus.astro":
      '---\nimport VariantLanding from "../../components/VariantLanding.astro";\n---\n<VariantLanding slug="bogus" />\n',
  });
  const text = output(result);
  assertFailed(result);
  assert.match(text, /Unknown Ojuny variant: bogus/);
});
