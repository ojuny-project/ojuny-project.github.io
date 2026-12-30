import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { runNode } from "./helpers.js";

test("docs-metrics rejects banned template wording and development headings", () => {
  const root = mkdtempSync(path.join(tmpdir(), "ojuny-docs-style-"));
  try {
    writeFileSync(
      path.join(root, "bad.md"),
      [
        "# Product",
        "",
        "This product is not a feature; it is a template.",
        "",
        "This draft scope is internal.",
        "",
        "## Open questions",
        "",
        "More text.",
        "",
      ].join("\n"),
    );
    const result = runNode(["scripts/docs-metrics.mjs", "--json", root]);
    assert.equal(result.status, 1, result.stderr);
    const report = JSON.parse(result.stdout);
    const rules = new Set(report.failures.map((failure) => failure.rule));
    assert.ok(rules.has("template-term"));
    assert.ok(rules.has("draft-scope"));
    assert.ok(rules.has("development-heading"));
    assert.ok(rules.has("contrast-pair"));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
