import assert from "node:assert/strict";
import test from "node:test";
import { checkDocs, checkVariants, output } from "./helpers.js";

function assertOk(result) {
  assert.equal(result.status, 0, output(result));
}

function assertNoLine(text, pattern) {
  assert.doesNotMatch(text, pattern);
}

function frontmatter(page) {
  const result = checkDocs();
  assertOk(result);
  const text = output(result);
  assertNoLine(
    text,
    new RegExp(`^src/content/docs/${page.replaceAll(".", "\\.")}:1 frontmatter needs`, "m"),
  );
  assert.match(text, /0 frontmatter problem\(s\)/);
}

function links(page) {
  const result = checkDocs();
  assertOk(result);
  const text = output(result);
  assertNoLine(
    text,
    new RegExp(`^src/content/docs/${page.replaceAll(".", "\\.")}:\\d+ link does not resolve`, "m"),
  );
}

function order(directory) {
  const result = checkDocs();
  assertOk(result);
  const text = output(result);
  assert.match(text, /0 duplicate order\(s\)/);
  assertNoLine(
    text,
    new RegExp(`^src/content/docs/${directory.replaceAll(".", "\\.")} duplicate sidebar order`, "m"),
  );
}

function marker(page) {
  const result = checkVariants();
  assertOk(result);
  const text = output(result);
  assertNoLine(
    text,
    new RegExp(`^src/content/docs/${page.replaceAll(".", "\\.")}: missing unreleased marker`, "m"),
  );
}

function variantFields(page) {
  const result = checkVariants();
  assertOk(result);
  const text = output(result);
  assertNoLine(
    text,
    new RegExp(`^src/content/docs/${page.replaceAll(".", "\\.")}: frontmatter needs`, "m"),
  );
}

// INVENTORY: docs-getting-started.1.2
test("docs-getting-started.1.2", () => frontmatter("getting-started/what-is-ojuny.md"));
// INVENTORY: docs-getting-started.1.3
test("docs-getting-started.1.3", () => links("getting-started/what-is-ojuny.md"));
// INVENTORY: docs-getting-started.1.5
test("docs-getting-started.1.5", () => order("getting-started/"));
// INVENTORY: docs-getting-started.2.2
test("docs-getting-started.2.2", () => frontmatter("getting-started/requirements.md"));
// INVENTORY: docs-getting-started.2.3
test("docs-getting-started.2.3", () => links("getting-started/requirements.md"));
// INVENTORY: docs-getting-started.3.2
test("docs-getting-started.3.2", () => frontmatter("getting-started/installation.md"));
// INVENTORY: docs-getting-started.3.3
test("docs-getting-started.3.3", () => links("getting-started/installation.md"));
// INVENTORY: docs-getting-started.4.2
test("docs-getting-started.4.2", () => frontmatter("getting-started/first-boot.md"));
// INVENTORY: docs-getting-started.4.3
test("docs-getting-started.4.3", () => links("getting-started/first-boot.md"));
// INVENTORY: docs-install.1.2
test("docs-install.1.2", () => frontmatter("install/iso.md"));
// INVENTORY: docs-install.1.3
test("docs-install.1.3", () => links("install/iso.md"));
// INVENTORY: docs-install.1.5
test("docs-install.1.5", () => order("install/"));
// INVENTORY: docs-install.2.2
test("docs-install.2.2", () => frontmatter("install/manual-template.md"));
// INVENTORY: docs-install.2.3
test("docs-install.2.3", () => links("install/manual-template.md"));
// INVENTORY: docs-install.3.2
test("docs-install.3.2", () => frontmatter("install/modules.md"));
// INVENTORY: docs-install.3.3
test("docs-install.3.3", () => links("install/modules.md"));
// INVENTORY: docs-install.4.2
test("docs-install.4.2", () => frontmatter("install/multiboot.md"));
// INVENTORY: docs-install.4.3
test("docs-install.4.3", () => links("install/multiboot.md"));
// INVENTORY: docs-install.5.2
test("docs-install.5.2", () => frontmatter("install/post-install.md"));
// INVENTORY: docs-install.5.3
test("docs-install.5.3", () => links("install/post-install.md"));
// INVENTORY: docs-install.6.2
test("docs-install.6.2", () => frontmatter("install/recovery.md"));
// INVENTORY: docs-install.6.3
test("docs-install.6.3", () => links("install/recovery.md"));
// INVENTORY: docs-install.7.2
test("docs-install.7.2", () => frontmatter("install/unattended-iso.md"));
// INVENTORY: docs-install.7.3
test("docs-install.7.3", () => links("install/unattended-iso.md"));
// INVENTORY: docs-desktop.1.2
test("docs-desktop.1.2", () => frontmatter("desktop/overview.md"));
// INVENTORY: docs-desktop.1.3
test("docs-desktop.1.3", () => links("desktop/overview.md"));
// INVENTORY: docs-desktop.1.5
test("docs-desktop.1.5", () => order("desktop/"));
// INVENTORY: docs-desktop.2.2
test("docs-desktop.2.2", () => frontmatter("desktop/apps.md"));
// INVENTORY: docs-desktop.2.3
test("docs-desktop.2.3", () => links("desktop/apps.md"));
// INVENTORY: docs-desktop.3.2
test("docs-desktop.3.2", () => frontmatter("desktop/mango.md"));
// INVENTORY: docs-desktop.3.3
test("docs-desktop.3.3", () => links("desktop/mango.md"));
// INVENTORY: docs-desktop.4.2
test("docs-desktop.4.2", () => frontmatter("desktop/dux-shell.md"));
// INVENTORY: docs-desktop.4.3
test("docs-desktop.4.3", () => links("desktop/dux-shell.md"));
// INVENTORY: docs-desktop.5.2
test("docs-desktop.5.2", () => frontmatter("desktop/keybinds.md"));
// INVENTORY: docs-desktop.5.3
test("docs-desktop.5.3", () => links("desktop/keybinds.md"));
// INVENTORY: docs-desktop.6.2
test("docs-desktop.6.2", () => frontmatter("desktop/theming.md"));
// INVENTORY: docs-desktop.6.3
test("docs-desktop.6.3", () => links("desktop/theming.md"));
// INVENTORY: docs-configuration.1.2
test("docs-configuration.1.2", () => frontmatter("configuration/options.md"));
// INVENTORY: docs-configuration.1.3
test("docs-configuration.1.3", () => links("configuration/options.md"));
// INVENTORY: docs-configuration.1.5
test("docs-configuration.1.5", () => order("configuration/"));
// INVENTORY: docs-configuration.2.2
test("docs-configuration.2.2", () => frontmatter("configuration/settings-gui.md"));
// INVENTORY: docs-configuration.2.3
test("docs-configuration.2.3", () => links("configuration/settings-gui.md"));
// INVENTORY: docs-configuration.3.2
test("docs-configuration.3.2", () => frontmatter("configuration/template-layout.md"));
// INVENTORY: docs-configuration.3.3
test("docs-configuration.3.3", () => links("configuration/template-layout.md"));
// INVENTORY: docs-configuration.4.2
test("docs-configuration.4.2", () => frontmatter("configuration/updates.md"));
// INVENTORY: docs-configuration.4.3
test("docs-configuration.4.3", () => links("configuration/updates.md"));
// INVENTORY: docs-configuration.5.2
test("docs-configuration.5.2", () => frontmatter("configuration/agentic.md"));
// INVENTORY: docs-configuration.5.3
test("docs-configuration.5.3", () => links("configuration/agentic.md"));
// INVENTORY: docs-cli.1.2
test("docs-cli.1.2", () => frontmatter("cli/ojuny.md"));
// INVENTORY: docs-cli.1.3
test("docs-cli.1.3", () => links("cli/ojuny.md"));
// INVENTORY: docs-cli.1.5
test("docs-cli.1.5", () => order("cli/"));
// INVENTORY: docs-cli.2.2
test("docs-cli.2.2", () => frontmatter("cli/ojuny-patches.md"));
// INVENTORY: docs-cli.2.3
test("docs-cli.2.3", () => links("cli/ojuny-patches.md"));
// INVENTORY: docs-patches.1.2
test("docs-patches.1.2", () => frontmatter("patches/overview.md"));
// INVENTORY: docs-patches.1.3
test("docs-patches.1.3", () => links("patches/overview.md"));
// INVENTORY: docs-patches.1.5
test("docs-patches.1.5", () => order("patches/"));
// INVENTORY: docs-patches.2.2
test("docs-patches.2.2", () => frontmatter("patches/creating.md"));
// INVENTORY: docs-patches.2.3
test("docs-patches.2.3", () => links("patches/creating.md"));
// INVENTORY: docs-patches.3.2
test("docs-patches.3.2", () => frontmatter("patches/security.md"));
// INVENTORY: docs-patches.3.3
test("docs-patches.3.3", () => links("patches/security.md"));
// INVENTORY: docs-tools.1.2
test("docs-tools.1.2", () => frontmatter("tools/index.md"));
// INVENTORY: docs-tools.1.3
test("docs-tools.1.3", () => links("tools/index.md"));
// INVENTORY: docs-tools.1.5
test("docs-tools.1.5", () => order("tools/"));
// INVENTORY: docs-project.1.2
test("docs-project.1.2", () => frontmatter("downloads.md"));
// INVENTORY: docs-project.1.3
test("docs-project.1.3", () => links("downloads.md"));
// INVENTORY: docs-project.2.2
test("docs-project.2.2", () => frontmatter("glossary.md"));
// INVENTORY: docs-project.2.3
test("docs-project.2.3", () => links("glossary.md"));
// INVENTORY: docs-project.2.5
test("docs-project.2.5", () => order("./"));
// INVENTORY: docs-project.3.2
test("docs-project.3.2", () => frontmatter("color-schemes.mdx"));
// INVENTORY: docs-project.3.3
test("docs-project.3.3", () => links("color-schemes.mdx"));
// INVENTORY: docs-project.4.2
test("docs-project.4.2", () => frontmatter("doctrine.md"));
// INVENTORY: docs-project.4.3
test("docs-project.4.3", () => links("doctrine.md"));
// INVENTORY: docs-project.5.2
test("docs-project.5.2", () => frontmatter("status.md"));
// INVENTORY: docs-project.5.3
test("docs-project.5.3", () => links("status.md"));
// INVENTORY: docs-project.6.2
test("docs-project.6.2", () => frontmatter("hardware.md"));
// INVENTORY: docs-project.6.3
test("docs-project.6.3", () => links("hardware.md"));
// INVENTORY: docs-project.7.2
test("docs-project.7.2", () => frontmatter("troubleshooting.md"));
// INVENTORY: docs-project.7.3
test("docs-project.7.3", () => links("troubleshooting.md"));
// INVENTORY: docs-project.8.2
test("docs-project.8.2", () => frontmatter("contributing.md"));
// INVENTORY: docs-project.8.3
test("docs-project.8.3", () => links("contributing.md"));

// INVENTORY: docs-pro.1.2
test("docs-pro.1.2", () => frontmatter("pro/docs/overview.md"));
// INVENTORY: docs-pro.1.3
test("docs-pro.1.3", () => links("pro/docs/overview.md"));
// INVENTORY: docs-pro.1.4
test("docs-pro.1.4", () => marker("pro/docs/overview.md"));
// INVENTORY: docs-pro.1.5
test("docs-pro.1.5", () => order("pro/docs/"));
// INVENTORY: docs-pro.1.6
test("docs-pro.1.6", () => variantFields("pro/docs/overview.md"));
// INVENTORY: docs-pro.2.2
test("docs-pro.2.2", () => frontmatter("pro/docs/configuration.md"));
// INVENTORY: docs-pro.2.3
test("docs-pro.2.3", () => links("pro/docs/configuration.md"));
// INVENTORY: docs-pro.2.4
test("docs-pro.2.4", () => marker("pro/docs/configuration.md"));
// INVENTORY: docs-pro.2.6
test("docs-pro.2.6", () => variantFields("pro/docs/configuration.md"));
// INVENTORY: docs-pro.3.2
test("docs-pro.3.2", () => frontmatter("pro/docs/installation.md"));
// INVENTORY: docs-pro.3.3
test("docs-pro.3.3", () => links("pro/docs/installation.md"));
// INVENTORY: docs-pro.3.4
test("docs-pro.3.4", () => marker("pro/docs/installation.md"));
// INVENTORY: docs-pro.3.6
test("docs-pro.3.6", () => variantFields("pro/docs/installation.md"));
// INVENTORY: docs-pro.4.2
test("docs-pro.4.2", () => frontmatter("pro/docs/requirements.md"));
// INVENTORY: docs-pro.4.3
test("docs-pro.4.3", () => links("pro/docs/requirements.md"));
// INVENTORY: docs-pro.4.4
test("docs-pro.4.4", () => marker("pro/docs/requirements.md"));
// INVENTORY: docs-pro.4.6
test("docs-pro.4.6", () => variantFields("pro/docs/requirements.md"));
// INVENTORY: docs-pro.5.2
test("docs-pro.5.2", () => frontmatter("pro/docs/gnome-presets.md"));
// INVENTORY: docs-pro.5.3
test("docs-pro.5.3", () => links("pro/docs/gnome-presets.md"));
// INVENTORY: docs-pro.5.4
test("docs-pro.5.4", () => marker("pro/docs/gnome-presets.md"));
// INVENTORY: docs-pro.5.6
test("docs-pro.5.6", () => variantFields("pro/docs/gnome-presets.md"));
// INVENTORY: docs-pro.6.2
test("docs-pro.6.2", () => frontmatter("pro/docs/security.md"));
// INVENTORY: docs-pro.6.3
test("docs-pro.6.3", () => links("pro/docs/security.md"));
// INVENTORY: docs-pro.6.4
test("docs-pro.6.4", () => marker("pro/docs/security.md"));
// INVENTORY: docs-pro.6.6
test("docs-pro.6.6", () => variantFields("pro/docs/security.md"));
// INVENTORY: docs-pro.7.2
test("docs-pro.7.2", () => frontmatter("pro/docs/tools.md"));
// INVENTORY: docs-pro.7.3
test("docs-pro.7.3", () => links("pro/docs/tools.md"));
// INVENTORY: docs-pro.7.4
test("docs-pro.7.4", () => marker("pro/docs/tools.md"));
// INVENTORY: docs-pro.7.6
test("docs-pro.7.6", () => variantFields("pro/docs/tools.md"));
// INVENTORY: docs-pro.8.2
test("docs-pro.8.2", () => frontmatter("pro/docs/troubleshooting.md"));
// INVENTORY: docs-pro.8.3
test("docs-pro.8.3", () => links("pro/docs/troubleshooting.md"));
// INVENTORY: docs-pro.8.4
test("docs-pro.8.4", () => marker("pro/docs/troubleshooting.md"));
// INVENTORY: docs-pro.8.6
test("docs-pro.8.6", () => variantFields("pro/docs/troubleshooting.md"));

// INVENTORY: docs-console.1.2
test("docs-console.1.2", () => frontmatter("console/docs/overview.md"));
// INVENTORY: docs-console.1.3
test("docs-console.1.3", () => links("console/docs/overview.md"));
// INVENTORY: docs-console.1.4
test("docs-console.1.4", () => marker("console/docs/overview.md"));
// INVENTORY: docs-console.1.5
test("docs-console.1.5", () => order("console/docs/"));
// INVENTORY: docs-console.1.6
test("docs-console.1.6", () => variantFields("console/docs/overview.md"));
// INVENTORY: docs-console.2.2
test("docs-console.2.2", () => frontmatter("console/docs/configuration.md"));
// INVENTORY: docs-console.2.3
test("docs-console.2.3", () => links("console/docs/configuration.md"));
// INVENTORY: docs-console.2.4
test("docs-console.2.4", () => marker("console/docs/configuration.md"));
// INVENTORY: docs-console.2.6
test("docs-console.2.6", () => variantFields("console/docs/configuration.md"));
// INVENTORY: docs-console.3.2
test("docs-console.3.2", () => frontmatter("console/docs/installation.md"));
// INVENTORY: docs-console.3.3
test("docs-console.3.3", () => links("console/docs/installation.md"));
// INVENTORY: docs-console.3.4
test("docs-console.3.4", () => marker("console/docs/installation.md"));
// INVENTORY: docs-console.3.6
test("docs-console.3.6", () => variantFields("console/docs/installation.md"));
// INVENTORY: docs-console.4.2
test("docs-console.4.2", () => frontmatter("console/docs/requirements.md"));
// INVENTORY: docs-console.4.3
test("docs-console.4.3", () => links("console/docs/requirements.md"));
// INVENTORY: docs-console.4.4
test("docs-console.4.4", () => marker("console/docs/requirements.md"));
// INVENTORY: docs-console.4.6
test("docs-console.4.6", () => variantFields("console/docs/requirements.md"));
// INVENTORY: docs-console.5.2
test("docs-console.5.2", () => frontmatter("console/docs/controllers.md"));
// INVENTORY: docs-console.5.3
test("docs-console.5.3", () => links("console/docs/controllers.md"));
// INVENTORY: docs-console.5.4
test("docs-console.5.4", () => marker("console/docs/controllers.md"));
// INVENTORY: docs-console.5.6
test("docs-console.5.6", () => variantFields("console/docs/controllers.md"));
// INVENTORY: docs-console.6.2
test("docs-console.6.2", () => frontmatter("console/docs/sessions.md"));
// INVENTORY: docs-console.6.3
test("docs-console.6.3", () => links("console/docs/sessions.md"));
// INVENTORY: docs-console.6.4
test("docs-console.6.4", () => marker("console/docs/sessions.md"));
// INVENTORY: docs-console.6.6
test("docs-console.6.6", () => variantFields("console/docs/sessions.md"));
// INVENTORY: docs-console.7.2
test("docs-console.7.2", () => frontmatter("console/docs/steam.md"));
// INVENTORY: docs-console.7.3
test("docs-console.7.3", () => links("console/docs/steam.md"));
// INVENTORY: docs-console.7.4
test("docs-console.7.4", () => marker("console/docs/steam.md"));
// INVENTORY: docs-console.7.6
test("docs-console.7.6", () => variantFields("console/docs/steam.md"));
// INVENTORY: docs-console.8.2
test("docs-console.8.2", () => frontmatter("console/docs/tools.md"));
// INVENTORY: docs-console.8.3
test("docs-console.8.3", () => links("console/docs/tools.md"));
// INVENTORY: docs-console.8.4
test("docs-console.8.4", () => marker("console/docs/tools.md"));
// INVENTORY: docs-console.8.6
test("docs-console.8.6", () => variantFields("console/docs/tools.md"));
// INVENTORY: docs-console.9.2
test("docs-console.9.2", () => frontmatter("console/docs/troubleshooting.md"));
// INVENTORY: docs-console.9.3
test("docs-console.9.3", () => links("console/docs/troubleshooting.md"));
// INVENTORY: docs-console.9.4
test("docs-console.9.4", () => marker("console/docs/troubleshooting.md"));
// INVENTORY: docs-console.9.6
test("docs-console.9.6", () => variantFields("console/docs/troubleshooting.md"));

// INVENTORY: docs-fleet.1.2
test("docs-fleet.1.2", () => frontmatter("fleet/docs/overview.md"));
// INVENTORY: docs-fleet.1.3
test("docs-fleet.1.3", () => links("fleet/docs/overview.md"));
// INVENTORY: docs-fleet.1.4
test("docs-fleet.1.4", () => marker("fleet/docs/overview.md"));
// INVENTORY: docs-fleet.1.5
test("docs-fleet.1.5", () => order("fleet/docs/"));
// INVENTORY: docs-fleet.1.6
test("docs-fleet.1.6", () => variantFields("fleet/docs/overview.md"));
// INVENTORY: docs-fleet.2.2
test("docs-fleet.2.2", () => frontmatter("fleet/docs/configuration.md"));
// INVENTORY: docs-fleet.2.3
test("docs-fleet.2.3", () => links("fleet/docs/configuration.md"));
// INVENTORY: docs-fleet.2.4
test("docs-fleet.2.4", () => marker("fleet/docs/configuration.md"));
// INVENTORY: docs-fleet.2.6
test("docs-fleet.2.6", () => variantFields("fleet/docs/configuration.md"));
// INVENTORY: docs-fleet.3.2
test("docs-fleet.3.2", () => frontmatter("fleet/docs/installation.md"));
// INVENTORY: docs-fleet.3.3
test("docs-fleet.3.3", () => links("fleet/docs/installation.md"));
// INVENTORY: docs-fleet.3.4
test("docs-fleet.3.4", () => marker("fleet/docs/installation.md"));
// INVENTORY: docs-fleet.3.6
test("docs-fleet.3.6", () => variantFields("fleet/docs/installation.md"));
// INVENTORY: docs-fleet.4.2
test("docs-fleet.4.2", () => frontmatter("fleet/docs/requirements.md"));
// INVENTORY: docs-fleet.4.3
test("docs-fleet.4.3", () => links("fleet/docs/requirements.md"));
// INVENTORY: docs-fleet.4.4
test("docs-fleet.4.4", () => marker("fleet/docs/requirements.md"));
// INVENTORY: docs-fleet.4.6
test("docs-fleet.4.6", () => variantFields("fleet/docs/requirements.md"));
// INVENTORY: docs-fleet.5.2
test("docs-fleet.5.2", () => frontmatter("fleet/docs/controller.md"));
// INVENTORY: docs-fleet.5.3
test("docs-fleet.5.3", () => links("fleet/docs/controller.md"));
// INVENTORY: docs-fleet.5.4
test("docs-fleet.5.4", () => marker("fleet/docs/controller.md"));
// INVENTORY: docs-fleet.5.6
test("docs-fleet.5.6", () => variantFields("fleet/docs/controller.md"));
// INVENTORY: docs-fleet.6.2
test("docs-fleet.6.2", () => frontmatter("fleet/docs/manager.md"));
// INVENTORY: docs-fleet.6.3
test("docs-fleet.6.3", () => links("fleet/docs/manager.md"));
// INVENTORY: docs-fleet.6.4
test("docs-fleet.6.4", () => marker("fleet/docs/manager.md"));
// INVENTORY: docs-fleet.6.6
test("docs-fleet.6.6", () => variantFields("fleet/docs/manager.md"));
// INVENTORY: docs-fleet.7.2
test("docs-fleet.7.2", () => frontmatter("fleet/docs/endpoints.md"));
// INVENTORY: docs-fleet.7.3
test("docs-fleet.7.3", () => links("fleet/docs/endpoints.md"));
// INVENTORY: docs-fleet.7.4
test("docs-fleet.7.4", () => marker("fleet/docs/endpoints.md"));
// INVENTORY: docs-fleet.7.6
test("docs-fleet.7.6", () => variantFields("fleet/docs/endpoints.md"));
// INVENTORY: docs-fleet.8.2
test("docs-fleet.8.2", () => frontmatter("fleet/docs/security.md"));
// INVENTORY: docs-fleet.8.3
test("docs-fleet.8.3", () => links("fleet/docs/security.md"));
// INVENTORY: docs-fleet.8.4
test("docs-fleet.8.4", () => marker("fleet/docs/security.md"));
// INVENTORY: docs-fleet.8.6
test("docs-fleet.8.6", () => variantFields("fleet/docs/security.md"));
// INVENTORY: docs-fleet.9.2
test("docs-fleet.9.2", () => frontmatter("fleet/docs/tools.md"));
// INVENTORY: docs-fleet.9.3
test("docs-fleet.9.3", () => links("fleet/docs/tools.md"));
// INVENTORY: docs-fleet.9.4
test("docs-fleet.9.4", () => marker("fleet/docs/tools.md"));
// INVENTORY: docs-fleet.9.6
test("docs-fleet.9.6", () => variantFields("fleet/docs/tools.md"));
// INVENTORY: docs-fleet.10.2
test("docs-fleet.10.2", () => frontmatter("fleet/docs/troubleshooting.md"));
// INVENTORY: docs-fleet.10.3
test("docs-fleet.10.3", () => links("fleet/docs/troubleshooting.md"));
// INVENTORY: docs-fleet.10.4
test("docs-fleet.10.4", () => marker("fleet/docs/troubleshooting.md"));
// INVENTORY: docs-fleet.10.6
test("docs-fleet.10.6", () => variantFields("fleet/docs/troubleshooting.md"));

// INVENTORY: docs-minimal.1.2
test("docs-minimal.1.2", () => frontmatter("minimal/docs/overview.md"));
// INVENTORY: docs-minimal.1.3
test("docs-minimal.1.3", () => links("minimal/docs/overview.md"));
// INVENTORY: docs-minimal.1.4
test("docs-minimal.1.4", () => marker("minimal/docs/overview.md"));
// INVENTORY: docs-minimal.1.5
test("docs-minimal.1.5", () => order("minimal/docs/"));
// INVENTORY: docs-minimal.1.6
test("docs-minimal.1.6", () => variantFields("minimal/docs/overview.md"));
// INVENTORY: docs-minimal.2.2
test("docs-minimal.2.2", () => frontmatter("minimal/docs/configuration.md"));
// INVENTORY: docs-minimal.2.3
test("docs-minimal.2.3", () => links("minimal/docs/configuration.md"));
// INVENTORY: docs-minimal.2.4
test("docs-minimal.2.4", () => marker("minimal/docs/configuration.md"));
// INVENTORY: docs-minimal.2.6
test("docs-minimal.2.6", () => variantFields("minimal/docs/configuration.md"));
// INVENTORY: docs-minimal.3.2
test("docs-minimal.3.2", () => frontmatter("minimal/docs/installation.md"));
// INVENTORY: docs-minimal.3.3
test("docs-minimal.3.3", () => links("minimal/docs/installation.md"));
// INVENTORY: docs-minimal.3.4
test("docs-minimal.3.4", () => marker("minimal/docs/installation.md"));
// INVENTORY: docs-minimal.3.6
test("docs-minimal.3.6", () => variantFields("minimal/docs/installation.md"));
// INVENTORY: docs-minimal.4.2
test("docs-minimal.4.2", () => frontmatter("minimal/docs/requirements.md"));
// INVENTORY: docs-minimal.4.3
test("docs-minimal.4.3", () => links("minimal/docs/requirements.md"));
// INVENTORY: docs-minimal.4.4
test("docs-minimal.4.4", () => marker("minimal/docs/requirements.md"));
// INVENTORY: docs-minimal.4.6
test("docs-minimal.4.6", () => variantFields("minimal/docs/requirements.md"));
// INVENTORY: docs-minimal.5.2
test("docs-minimal.5.2", () => frontmatter("minimal/docs/installer.md"));
// INVENTORY: docs-minimal.5.3
test("docs-minimal.5.3", () => links("minimal/docs/installer.md"));
// INVENTORY: docs-minimal.5.4
test("docs-minimal.5.4", () => marker("minimal/docs/installer.md"));
// INVENTORY: docs-minimal.5.6
test("docs-minimal.5.6", () => variantFields("minimal/docs/installer.md"));
// INVENTORY: docs-minimal.6.2
test("docs-minimal.6.2", () => frontmatter("minimal/docs/template-shape.md"));
// INVENTORY: docs-minimal.6.3
test("docs-minimal.6.3", () => links("minimal/docs/template-shape.md"));
// INVENTORY: docs-minimal.6.4
test("docs-minimal.6.4", () => marker("minimal/docs/template-shape.md"));
// INVENTORY: docs-minimal.6.6
test("docs-minimal.6.6", () => variantFields("minimal/docs/template-shape.md"));
// INVENTORY: docs-minimal.7.2
test("docs-minimal.7.2", () => frontmatter("minimal/docs/limits.md"));
// INVENTORY: docs-minimal.7.3
test("docs-minimal.7.3", () => links("minimal/docs/limits.md"));
// INVENTORY: docs-minimal.7.4
test("docs-minimal.7.4", () => marker("minimal/docs/limits.md"));
// INVENTORY: docs-minimal.7.6
test("docs-minimal.7.6", () => variantFields("minimal/docs/limits.md"));
// INVENTORY: docs-minimal.8.2
test("docs-minimal.8.2", () => frontmatter("minimal/docs/tools.md"));
// INVENTORY: docs-minimal.8.3
test("docs-minimal.8.3", () => links("minimal/docs/tools.md"));
// INVENTORY: docs-minimal.8.4
test("docs-minimal.8.4", () => marker("minimal/docs/tools.md"));
// INVENTORY: docs-minimal.8.6
test("docs-minimal.8.6", () => variantFields("minimal/docs/tools.md"));
// INVENTORY: docs-minimal.9.2
test("docs-minimal.9.2", () => frontmatter("minimal/docs/troubleshooting.md"));
// INVENTORY: docs-minimal.9.3
test("docs-minimal.9.3", () => links("minimal/docs/troubleshooting.md"));
// INVENTORY: docs-minimal.9.4
test("docs-minimal.9.4", () => marker("minimal/docs/troubleshooting.md"));
// INVENTORY: docs-minimal.9.6
test("docs-minimal.9.6", () => variantFields("minimal/docs/troubleshooting.md"));

// INVENTORY: docs-home-server.1.2
test("docs-home-server.1.2", () => frontmatter("home-server/docs/overview.md"));
// INVENTORY: docs-home-server.1.3
test("docs-home-server.1.3", () => links("home-server/docs/overview.md"));
// INVENTORY: docs-home-server.1.4
test("docs-home-server.1.4", () => marker("home-server/docs/overview.md"));
// INVENTORY: docs-home-server.1.5
test("docs-home-server.1.5", () => order("home-server/docs/"));
// INVENTORY: docs-home-server.1.6
test("docs-home-server.1.6", () => variantFields("home-server/docs/overview.md"));
// INVENTORY: docs-home-server.2.2
test("docs-home-server.2.2", () => frontmatter("home-server/docs/configuration.md"));
// INVENTORY: docs-home-server.2.3
test("docs-home-server.2.3", () => links("home-server/docs/configuration.md"));
// INVENTORY: docs-home-server.2.4
test("docs-home-server.2.4", () => marker("home-server/docs/configuration.md"));
// INVENTORY: docs-home-server.2.6
test("docs-home-server.2.6", () => variantFields("home-server/docs/configuration.md"));
// INVENTORY: docs-home-server.3.2
test("docs-home-server.3.2", () => frontmatter("home-server/docs/installation.md"));
// INVENTORY: docs-home-server.3.3
test("docs-home-server.3.3", () => links("home-server/docs/installation.md"));
// INVENTORY: docs-home-server.3.4
test("docs-home-server.3.4", () => marker("home-server/docs/installation.md"));
// INVENTORY: docs-home-server.3.6
test("docs-home-server.3.6", () => variantFields("home-server/docs/installation.md"));
// INVENTORY: docs-home-server.4.2
test("docs-home-server.4.2", () => frontmatter("home-server/docs/requirements.md"));
// INVENTORY: docs-home-server.4.3
test("docs-home-server.4.3", () => links("home-server/docs/requirements.md"));
// INVENTORY: docs-home-server.4.4
test("docs-home-server.4.4", () => marker("home-server/docs/requirements.md"));
// INVENTORY: docs-home-server.4.6
test("docs-home-server.4.6", () => variantFields("home-server/docs/requirements.md"));
// INVENTORY: docs-home-server.5.2
test("docs-home-server.5.2", () => frontmatter("home-server/docs/storage.md"));
// INVENTORY: docs-home-server.5.3
test("docs-home-server.5.3", () => links("home-server/docs/storage.md"));
// INVENTORY: docs-home-server.5.4
test("docs-home-server.5.4", () => marker("home-server/docs/storage.md"));
// INVENTORY: docs-home-server.5.6
test("docs-home-server.5.6", () => variantFields("home-server/docs/storage.md"));
// INVENTORY: docs-home-server.6.2
test("docs-home-server.6.2", () => frontmatter("home-server/docs/services.md"));
// INVENTORY: docs-home-server.6.3
test("docs-home-server.6.3", () => links("home-server/docs/services.md"));
// INVENTORY: docs-home-server.6.4
test("docs-home-server.6.4", () => marker("home-server/docs/services.md"));
// INVENTORY: docs-home-server.6.6
test("docs-home-server.6.6", () => variantFields("home-server/docs/services.md"));
// INVENTORY: docs-home-server.7.2
test("docs-home-server.7.2", () => frontmatter("home-server/docs/recovery.md"));
// INVENTORY: docs-home-server.7.3
test("docs-home-server.7.3", () => links("home-server/docs/recovery.md"));
// INVENTORY: docs-home-server.7.4
test("docs-home-server.7.4", () => marker("home-server/docs/recovery.md"));
// INVENTORY: docs-home-server.7.6
test("docs-home-server.7.6", () => variantFields("home-server/docs/recovery.md"));
// INVENTORY: docs-home-server.8.2
test("docs-home-server.8.2", () => frontmatter("home-server/docs/tools.md"));
// INVENTORY: docs-home-server.8.3
test("docs-home-server.8.3", () => links("home-server/docs/tools.md"));
// INVENTORY: docs-home-server.8.4
test("docs-home-server.8.4", () => marker("home-server/docs/tools.md"));
// INVENTORY: docs-home-server.8.6
test("docs-home-server.8.6", () => variantFields("home-server/docs/tools.md"));
// INVENTORY: docs-home-server.9.2
test("docs-home-server.9.2", () => frontmatter("home-server/docs/troubleshooting.md"));
// INVENTORY: docs-home-server.9.3
test("docs-home-server.9.3", () => links("home-server/docs/troubleshooting.md"));
// INVENTORY: docs-home-server.9.4
test("docs-home-server.9.4", () => marker("home-server/docs/troubleshooting.md"));
// INVENTORY: docs-home-server.9.6
test("docs-home-server.9.6", () => variantFields("home-server/docs/troubleshooting.md"));

// INVENTORY: docs-infrastructure.1.2
test("docs-infrastructure.1.2", () => frontmatter("infrastructure/docs/overview.md"));
// INVENTORY: docs-infrastructure.1.3
test("docs-infrastructure.1.3", () => links("infrastructure/docs/overview.md"));
// INVENTORY: docs-infrastructure.1.4
test("docs-infrastructure.1.4", () => marker("infrastructure/docs/overview.md"));
// INVENTORY: docs-infrastructure.1.5
test("docs-infrastructure.1.5", () => order("infrastructure/docs/"));
// INVENTORY: docs-infrastructure.1.6
test("docs-infrastructure.1.6", () => variantFields("infrastructure/docs/overview.md"));
// INVENTORY: docs-infrastructure.2.2
test("docs-infrastructure.2.2", () => frontmatter("infrastructure/docs/configuration.md"));
// INVENTORY: docs-infrastructure.2.3
test("docs-infrastructure.2.3", () => links("infrastructure/docs/configuration.md"));
// INVENTORY: docs-infrastructure.2.4
test("docs-infrastructure.2.4", () => marker("infrastructure/docs/configuration.md"));
// INVENTORY: docs-infrastructure.2.6
test("docs-infrastructure.2.6", () => variantFields("infrastructure/docs/configuration.md"));
// INVENTORY: docs-infrastructure.3.2
test("docs-infrastructure.3.2", () => frontmatter("infrastructure/docs/installation.md"));
// INVENTORY: docs-infrastructure.3.3
test("docs-infrastructure.3.3", () => links("infrastructure/docs/installation.md"));
// INVENTORY: docs-infrastructure.3.4
test("docs-infrastructure.3.4", () => marker("infrastructure/docs/installation.md"));
// INVENTORY: docs-infrastructure.3.6
test("docs-infrastructure.3.6", () => variantFields("infrastructure/docs/installation.md"));
// INVENTORY: docs-infrastructure.4.2
test("docs-infrastructure.4.2", () => frontmatter("infrastructure/docs/requirements.md"));
// INVENTORY: docs-infrastructure.4.3
test("docs-infrastructure.4.3", () => links("infrastructure/docs/requirements.md"));
// INVENTORY: docs-infrastructure.4.4
test("docs-infrastructure.4.4", () => marker("infrastructure/docs/requirements.md"));
// INVENTORY: docs-infrastructure.4.6
test("docs-infrastructure.4.6", () => variantFields("infrastructure/docs/requirements.md"));
// INVENTORY: docs-infrastructure.5.2
test("docs-infrastructure.5.2", () => frontmatter("infrastructure/docs/ci-server.md"));
// INVENTORY: docs-infrastructure.5.3
test("docs-infrastructure.5.3", () => links("infrastructure/docs/ci-server.md"));
// INVENTORY: docs-infrastructure.5.4
test("docs-infrastructure.5.4", () => marker("infrastructure/docs/ci-server.md"));
// INVENTORY: docs-infrastructure.5.6
test("docs-infrastructure.5.6", () => variantFields("infrastructure/docs/ci-server.md"));
// INVENTORY: docs-infrastructure.6.2
test("docs-infrastructure.6.2", () => frontmatter("infrastructure/docs/ci-workflows.md"));
// INVENTORY: docs-infrastructure.6.3
test("docs-infrastructure.6.3", () => links("infrastructure/docs/ci-workflows.md"));
// INVENTORY: docs-infrastructure.6.4
test("docs-infrastructure.6.4", () => marker("infrastructure/docs/ci-workflows.md"));
// INVENTORY: docs-infrastructure.6.6
test("docs-infrastructure.6.6", () => variantFields("infrastructure/docs/ci-workflows.md"));
// INVENTORY: docs-infrastructure.7.2
test("docs-infrastructure.7.2", () => frontmatter("infrastructure/docs/pentest-server.md"));
// INVENTORY: docs-infrastructure.7.3
test("docs-infrastructure.7.3", () => links("infrastructure/docs/pentest-server.md"));
// INVENTORY: docs-infrastructure.7.4
test("docs-infrastructure.7.4", () => marker("infrastructure/docs/pentest-server.md"));
// INVENTORY: docs-infrastructure.7.6
test("docs-infrastructure.7.6", () => variantFields("infrastructure/docs/pentest-server.md"));
// INVENTORY: docs-infrastructure.8.2
test("docs-infrastructure.8.2", () => frontmatter("infrastructure/docs/security.md"));
// INVENTORY: docs-infrastructure.8.3
test("docs-infrastructure.8.3", () => links("infrastructure/docs/security.md"));
// INVENTORY: docs-infrastructure.8.4
test("docs-infrastructure.8.4", () => marker("infrastructure/docs/security.md"));
// INVENTORY: docs-infrastructure.8.6
test("docs-infrastructure.8.6", () => variantFields("infrastructure/docs/security.md"));
// INVENTORY: docs-infrastructure.9.2
test("docs-infrastructure.9.2", () => frontmatter("infrastructure/docs/tools.md"));
// INVENTORY: docs-infrastructure.9.3
test("docs-infrastructure.9.3", () => links("infrastructure/docs/tools.md"));
// INVENTORY: docs-infrastructure.9.4
test("docs-infrastructure.9.4", () => marker("infrastructure/docs/tools.md"));
// INVENTORY: docs-infrastructure.9.6
test("docs-infrastructure.9.6", () => variantFields("infrastructure/docs/tools.md"));
// INVENTORY: docs-infrastructure.10.2
test("docs-infrastructure.10.2", () => frontmatter("infrastructure/docs/troubleshooting.md"));
// INVENTORY: docs-infrastructure.10.3
test("docs-infrastructure.10.3", () => links("infrastructure/docs/troubleshooting.md"));
// INVENTORY: docs-infrastructure.10.4
test("docs-infrastructure.10.4", () => marker("infrastructure/docs/troubleshooting.md"));
// INVENTORY: docs-infrastructure.10.6
test("docs-infrastructure.10.6", () => variantFields("infrastructure/docs/troubleshooting.md"));
