import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { ROOT, checkVariants, output } from "./helpers.js";

function assertOk(result) {
  assert.equal(result.status, 0, output(result));
}

function sourcePage(slug) {
  return `src/content/docs/${slug}/index.mdx`;
}

function assertHeroPage(slug) {
  const source = readFileSync(path.join(ROOT, sourcePage(slug)), "utf8");
  assert.match(source, new RegExp(`<VariantHero slug="${slug}" />`));

  const result = checkVariants();
  assertOk(result);
  assert.doesNotMatch(
    output(result),
    new RegExp(`^src/content/docs/${slug}/index\\.mdx: hero`, "m"),
  );
}

function assertVariantChecks(slug) {
  const result = checkVariants();
  assertOk(result);
  assert.doesNotMatch(
    output(result),
    new RegExp(`^src/content/docs/${slug}/index\\.mdx: (?:hero|slug)`, "m"),
  );
}

// INVENTORY: build.1.2
test("build.1.2", () => {
  const flake = readFileSync(path.join(ROOT, "flake.nix"), "utf8");
  assert.match(flake, /"x86_64-linux"/);
  assert.match(flake, /"aarch64-linux"/);
  assert.match(flake, /devShells = nixpkgs\.lib\.mapAttrs/);
  assert.match(flake, /default = pkgs\.mkShell/);
  assert.match(flake, /nix develop -c bash -c/);
});

// INVENTORY: variants.1.3
test("variants.1.3", () => {
  const result = checkVariants();
  assertOk(result);
  assert.doesNotMatch(output(result), /uses missing base16 scheme/);
});

// INVENTORY: variants.15.3
test("variants.15.3", () => assertHeroPage("pro"));

// INVENTORY: variants.16.3
test("variants.16.3", () => assertHeroPage("console"));

// INVENTORY: variants.17.3
test("variants.17.3", () => assertHeroPage("fleet"));

// INVENTORY: variants.18.3
test("variants.18.3", () => assertHeroPage("minimal"));

// INVENTORY: variants.19.3
test("variants.19.3", () => assertHeroPage("home-server"));

// INVENTORY: variants.20.3
test("variants.20.3", () => assertHeroPage("infrastructure"));

// INVENTORY: variants.15.4
test("variants.15.4", () => assertVariantChecks("pro"));

// INVENTORY: variants.16.4
test("variants.16.4", () => assertVariantChecks("console"));

// INVENTORY: variants.17.4
test("variants.17.4", () => assertVariantChecks("fleet"));

// INVENTORY: variants.18.4
test("variants.18.4", () => assertVariantChecks("minimal"));

// INVENTORY: variants.19.4
test("variants.19.4", () => assertVariantChecks("home-server"));

// INVENTORY: variants.20.4
test("variants.20.4", () => assertVariantChecks("infrastructure"));
