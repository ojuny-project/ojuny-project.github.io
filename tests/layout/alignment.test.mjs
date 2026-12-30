import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const DIST = path.join(ROOT, "dist");
const PAGES = [
  "/",
  "/pro/",
  "/console/",
  "/fleet/",
  "/minimal/",
  "/home-server/",
  "/infrastructure/",
  "/obunny/",
  "/cluster/",
  "/catalogue/",
  "/patch-creator/",
  "/install/",
];
const VIEWPORTS = [
  { width: 1440, height: 1000 },
  { width: 1024, height: 900 },
  { width: 390, height: 844 },
];

const MIME = {
  ".css": "text/css",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

function chromiumBinary() {
  if (process.env.CHROMIUM_BIN) return process.env.CHROMIUM_BIN;
  for (const candidate of ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable"]) {
    try {
      const found = execFileSync("which", [candidate], { encoding: "utf8" }).trim();
      if (found) return found;
    } catch {
      // Try the next binary name.
    }
  }
  return null;
}

function startStaticServer() {
  const server = createServer((request, response) => {
    const url = new URL(request.url ?? "/", "http://127.0.0.1");
    let relative = decodeURIComponent(url.pathname);
    if (relative.endsWith("/")) relative += "index.html";
    const file = path.join(DIST, relative);
    if (!file.startsWith(DIST) || !existsSync(file)) {
      response.writeHead(404);
      response.end("Not found");
      return;
    }
    try {
      const body = readFileSync(file);
      response.writeHead(200, {
        "content-type": MIME[path.extname(file)] ?? "application/octet-stream",
      });
      response.end(body);
    } catch {
      response.writeHead(500);
      response.end("Error");
    }
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      resolve({ server, port: typeof address === "object" && address ? address.port : 0 });
    });
  });
}

function waitForDevtools(profileDir, timeoutMs = 10000) {
  const portFile = path.join(profileDir, "DevToolsActivePort");
  const started = Date.now();
  return new Promise((resolve, reject) => {
    const timer = setInterval(() => {
      if (existsSync(portFile)) {
        const [port, wsPath] = readFileSync(portFile, "utf8").trim().split("\n");
        if (port && wsPath) {
          clearInterval(timer);
          resolve({ port: Number(port), wsPath });
        }
      } else if (Date.now() - started > timeoutMs) {
        clearInterval(timer);
        reject(new Error("Chromium did not expose a DevTools port"));
      }
    }, 50);
  });
}

function createCdpClient(wsUrl) {
  const socket = new WebSocket(wsUrl);
  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();

  socket.addEventListener("message", (event) => {
    const message = JSON.parse(typeof event.data === "string" ? event.data : event.data.toString());
    if (message.id) {
      const entry = pending.get(message.id);
      if (!entry) return;
      pending.delete(message.id);
      if (message.error) entry.reject(new Error(message.error.message));
      else entry.resolve(message.result);
      return;
    }
    const handlers = listeners.get(message.method) ?? [];
    for (const handler of handlers) handler(message.params);
  });

  return new Promise((resolve, reject) => {
    socket.addEventListener("open", () => {
      resolve({
        send(method, params = {}) {
          const id = nextId;
          nextId += 1;
          return new Promise((sendResolve, sendReject) => {
            pending.set(id, { resolve: sendResolve, reject: sendReject });
            socket.send(JSON.stringify({ id, method, params }));
          });
        },
        on(method, handler) {
          const handlers = listeners.get(method) ?? [];
          handlers.push(handler);
          listeners.set(method, handlers);
        },
        close() {
          socket.close();
        },
      });
    });
    socket.addEventListener("error", () => reject(new Error("DevTools socket error")));
  });
}

const MEASURE_SCRIPT = `(() => {
  const issues = [];
  const visible = (el) => {
    const style = getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  };
  const containers = Array.from(document.querySelectorAll([
    ".ojuny-landing-cards",
    ".ojuny-landing-columns",
    ".ojuny-landing-docs-grid",
    ".ojuny-landing-feature-list",
    ".ojuny-catalogue-grid",
    ".ojuny-catalogue-filters",
    ".ojuny-catalogue-tag-list",
    ".ojuny-catalogue-install-grid",
    ".ojuny-install-grid",
    ".ojuny-card-grid",
    ".ojuny-variant-tabs",
    ".hs-covers",
    ".hs-repos",
    ".pro-facts",
    ".pro-localnav-links",
    ".infra-tablist",
  ].join(","))).filter(visible);

  for (const container of containers) {
    const children = Array.from(container.children).filter(visible);
    if (children.length < 2) continue;
    const items = children.map((child, index) => {
      const rect = child.getBoundingClientRect();
      const style = getComputedStyle(child);
      return {
        index,
        top: Math.round(rect.top * 100) / 100,
        left: Math.round(rect.left * 100) / 100,
        height: Math.round(rect.height * 100) / 100,
        width: Math.round(rect.width * 100) / 100,
        marginTop: Math.round((parseFloat(style.marginTop) || 0) * 100) / 100,
        marginLeft: Math.round((parseFloat(style.marginLeft) || 0) * 100) / 100,
        text: (child.textContent || "").trim().replace(/\\s+/g, " ").slice(0, 48),
      };
    });

    const rows = [];
    for (const item of [...items].sort((a, b) => a.top - b.top || a.left - b.left)) {
      const row = rows[rows.length - 1];
      if (row && Math.abs(item.top - row.top) <= 2) row.items.push(item);
      else rows.push({ top: item.top, items: [item] });
    }

    for (const row of rows) {
      if (row.items.length < 2) continue;
      const rowItems = [...row.items].sort((a, b) => a.left - b.left);
      for (const item of rowItems) {
        if (Math.abs(item.marginTop) > 0.01 || Math.abs(item.marginLeft) > 0.01) {
          issues.push({
            kind: "stray-margin",
            selector: container.className || container.tagName,
            item,
          });
        }
      }
      const heights = rowItems.map((item) => item.height);
      const tops = rowItems.map((item) => item.top);
      const heightSpread = Math.max(...heights) - Math.min(...heights);
      const topSpread = Math.max(...tops) - Math.min(...tops);
      if (heightSpread > 0.75 || topSpread > 0.75) {
        issues.push({
          kind: "row-misalignment",
          selector: container.className || container.tagName,
          heightSpread: Math.round(heightSpread * 100) / 100,
          topSpread: Math.round(topSpread * 100) / 100,
          items: rowItems,
        });
      }
    }
  }

  if (document.body.classList.contains("sl-markdown-content") || document.querySelector(".ojuny-catalogue-page")) {
    const sidebar = document.querySelector(".ojuny-catalogue-sidebar");
    const scroll = document.querySelector(".ojuny-catalogue-scroll");
    if (sidebar && scroll) {
      const sidebarRect = sidebar.getBoundingClientRect();
      const scrollRect = scroll.getBoundingClientRect();
      const topDelta = Math.abs(sidebarRect.top - scrollRect.top);
      const heightDelta = Math.abs(sidebarRect.height - scrollRect.height);
      const sidebarVisible = visible(sidebar);
      const stacked = getComputedStyle(sidebar.parentElement).gridTemplateColumns.split(" ").length < 2;
      if (sidebarVisible && !stacked && (topDelta > 1 || heightDelta > 1)) {
        issues.push({
          kind: "catalogue-alignment",
          selector: ".ojuny-catalogue-sidebar",
          sidebarTop: Math.round(sidebarRect.top * 100) / 100,
          scrollTop: Math.round(scrollRect.top * 100) / 100,
          sidebarHeight: Math.round(sidebarRect.height * 100) / 100,
          scrollHeight: Math.round(scrollRect.height * 100) / 100,
        });
      }
    }
  }

  return issues;
})()`;

test("page grids and catalogue panels stay aligned", { timeout: 180000 }, async () => {
  if (process.env.LAYOUT_SKIP_BUILD !== "1") {
    execFileSync("npm", ["run", "build"], { cwd: ROOT, stdio: "inherit" });
  }

  const chrome = chromiumBinary();
  assert.ok(chrome, "Chromium is required for layout checks (set CHROMIUM_BIN or install chromium)");

  const { server, port } = await startStaticServer();
  const profileDir = mkdtempSync(path.join(tmpdir(), "ojuny-layout-"));
  const browser = spawn(
    chrome,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      `--user-data-dir=${profileDir}`,
      "--remote-debugging-port=0",
      "about:blank",
    ],
    { stdio: ["ignore", "ignore", "pipe"] },
  );

  try {
    const { port: devtoolsPort } = await waitForDevtools(profileDir);
    const targets = await (
      await fetch(`http://127.0.0.1:${devtoolsPort}/json/list`)
    ).json();
    const pageTarget =
      targets.find((target) => target.type === "page") ??
      targets.find((target) => target.type === "other");
    assert.ok(pageTarget?.webSocketDebuggerUrl, "Could not find a page target in Chromium");

    const cdp = await createCdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");

    const failures = [];
    for (const viewport of VIEWPORTS) {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        ...viewport,
        deviceScaleFactor: 1,
        mobile: viewport.width < 600,
      });
      for (const pagePath of PAGES) {
        const loaded = new Promise((resolve) => cdp.on("Page.loadEventFired", resolve));
        await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}${pagePath}` });
        await loaded;
        await cdp.send("Runtime.evaluate", {
          expression:
            "document.fonts && document.fonts.ready ? document.fonts.ready.then(() => true) : true",
          awaitPromise: true,
          returnByValue: true,
        });
        const result = await cdp.send("Runtime.evaluate", {
          expression: MEASURE_SCRIPT,
          returnByValue: true,
        });
        if (result.exceptionDetails) {
          throw new Error(
            `Layout measurement failed on ${pagePath}: ${result.exceptionDetails.text ?? "script error"}`,
          );
        }
        for (const issue of result.result?.value ?? []) {
          failures.push({
            page: pagePath,
            viewport: `${viewport.width}x${viewport.height}`,
            ...issue,
          });
        }
      }
    }
    cdp.close();

    if (failures.length > 0) console.error(JSON.stringify(failures, null, 2));
    assert.deepEqual(
      failures,
      [],
      `${failures.length} layout alignment issue(s) found across ${PAGES.length} pages`,
    );
  } finally {
    browser.kill("SIGKILL");
    server.close();
    rmSync(profileDir, { recursive: true, force: true });
  }
});

test("install walkthrough follows the choose-your-own-adventure flow", { timeout: 120000 }, async () => {
  if (
    process.env.LAYOUT_SKIP_BUILD !== "1" &&
    !existsSync(path.join(DIST, "install", "index.html"))
  ) {
    execFileSync("npm", ["run", "build"], { cwd: ROOT, stdio: "inherit" });
  }

  const chrome = chromiumBinary();
  assert.ok(chrome, "Chromium is required for layout checks (set CHROMIUM_BIN or install chromium)");

  const { server, port } = await startStaticServer();
  const profileDir = mkdtempSync(path.join(tmpdir(), "ojuny-install-walkthrough-"));
  const browser = spawn(
    chrome,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      `--user-data-dir=${profileDir}`,
      "--remote-debugging-port=0",
      "about:blank",
    ],
    { stdio: ["ignore", "ignore", "pipe"] },
  );

  try {
    const { port: devtoolsPort } = await waitForDevtools(profileDir);
    const targets = await (
      await fetch(`http://127.0.0.1:${devtoolsPort}/json/list`)
    ).json();
    const pageTarget =
      targets.find((target) => target.type === "page") ??
      targets.find((target) => target.type === "other");
    assert.ok(pageTarget?.webSocketDebuggerUrl, "Could not find a page target in Chromium");

    const cdp = await createCdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: false,
    });
    const loaded = new Promise((resolve) => cdp.on("Page.loadEventFired", resolve));
    await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}/install/` });
    await loaded;

    const result = await cdp.send("Runtime.evaluate", {
      expression: `(async () => {
        const wait = async (fn, timeout = 5000) => {
          const start = Date.now();
          while (Date.now() - start < timeout) {
            const value = fn();
            if (value) return value;
            await new Promise((resolve) => setTimeout(resolve, 25));
          }
          return null;
        };
        const click = (selector) => {
          const element = document.querySelector(selector);
          if (!element) throw new Error('Missing element: ' + selector);
          element.click();
          return element;
        };
        const text = (selector) => document.querySelector(selector)?.textContent ?? '';
        await wait(() => document.querySelector('.ojuny-iw-welcome'));
        const initialLevel = document.querySelector('[data-iw-level].is-active')?.dataset.iwLevel ?? '';
        const initialHint = text('[data-iw-level-hint]');
        click('[data-action="iw-start"]');
        await wait(() => document.querySelectorAll('[data-action="select-template"]').length === 12);
        const templateCount = document.querySelectorAll('[data-action="select-template"]').length;
        const unfinishedCount = document.querySelectorAll('[data-action="select-template"].is-unfinished').length;
        const consoleUnfinished = document.querySelector('[data-action="select-template"][data-id="console"]')?.classList.contains('is-unfinished') ?? true;
        const proUnfinished = document.querySelector('[data-action="select-template"][data-id="pro"]')?.classList.contains('is-unfinished') ?? false;
        click('[data-action="select-template"][data-id="console"]');
        click('[data-action="continue-template"]');
        await wait(() => document.querySelectorAll('[data-action="select-method"]').length === 4);
        const methodCount = document.querySelectorAll('[data-action="select-method"]').length;
        const liveimgDisabled = document.querySelector('[data-action="select-method"][data-id="liveimg"]')?.disabled ?? false;
        const liveimgText = text('[data-action="select-method"][data-id="liveimg"]');
        click('[data-action="select-method"][data-id="attended"]');
        click('[data-action="continue-method"]');
        await wait(() => document.querySelector('[data-action="continue-iso"]'));
        const isoIntro = text('.ojuny-iw-screen-lead');
        const defaultInstaller = document.querySelector('[data-action="select-installer"].is-selected')?.dataset.id ?? '';
        const plannedNote = text('.ojuny-iw-callout-muted');
        const consoleVariantCount = document.querySelectorAll('[data-action="select-variant"]').length;
        const variantIconCount = document.querySelectorAll('.ojuny-iw-variant-card .ojuny-iw-overlay-svg').length;
        const discoveryVariantText = document.querySelector('[data-action="select-variant"][data-id="discovery"]')?.textContent ?? '';
        const normalVariantText = document.querySelector('[data-action="select-variant"][data-id="normal"]')?.textContent ?? '';
        click('[data-action="select-variant"][data-id="discovery"]');
        const isoOverlayLabel = document.querySelector('.ojuny-iw-iso-aside .ojuny-iw-graphic-overlay')?.getAttribute('aria-label') ?? '';
        click('[data-action="continue-iso"]');
        await wait(() => document.querySelector('[data-step-id="prepare"]'));
        const stepCountText = text('.ojuny-iw-step-page .ojuny-iw-kicker');
        const firstStepTitle = text('[data-step-id="prepare"] h2');
        const firstShotMarker = text('[data-step-id="prepare"] .ojuny-iw-shot-marker');
        const prepOverlayLabel = document.querySelector('[data-step-id="prepare"] .ojuny-iw-graphic-overlay')?.getAttribute('aria-label') ?? '';
        const prepOptionCount = document.querySelectorAll('[data-step-id="prepare"] .ojuny-iw-option').length;
        const prepOptionLink = document.querySelector('[data-step-id="prepare"] .ojuny-iw-option[data-option="appimage"] .ojuny-iw-option-link')?.getAttribute('href') ?? '';
        const prepMediaWarning = text('[data-step-id="prepare"] .ojuny-iw-step-warning');
        const prepMediaCommands = Array.from(document.querySelectorAll('[data-step-id="prepare"] .ojuny-iw-command code')).map((node) => node.textContent);
        const mediaModeText = text('[data-step-id="prepare"] .ojuny-iw-callout-media');
        click('[data-action="mode"][data-mode="direct"]');
        await wait(() => text('[data-step-id="prepare"] .ojuny-iw-callout-direct').length > 0);
        const prepDirectCommands = Array.from(document.querySelectorAll('[data-step-id="prepare"] .ojuny-iw-command code')).map((node) => node.textContent);
        const prepDirectWarning = text('[data-step-id="prepare"] .ojuny-iw-step-warning');
        click('[data-action="mode"][data-mode="media"]');
        await wait(() => text('[data-step-id="prepare"] .ojuny-iw-callout-media').length > 0);
        const prepNeedsText = text('[data-step-id="prepare"] .ojuny-iw-prep-needs');
        click('[data-action="next-step"]');
        await wait(() => document.querySelector('[data-step-id="build"]'));
        const secondStepTitle = text('[data-step-id="build"] h2');
        const directHiddenBeforeToggle = document.querySelector('[data-step-id="build"] .ojuny-iw-commands') === null;
        click('[data-action="mode"][data-mode="direct"]');
        await wait(() => document.querySelector('[data-step-id="build"] .ojuny-iw-command'));
        const directCommand = text('[data-step-id="build"] .ojuny-iw-command code');
        click('[data-iw-level="high"]');
        await wait(() => document.querySelector('[data-iw-level="high"]').classList.contains('is-active'));
        const highHint = text('[data-iw-level-hint]');
        const storedLevel = window.localStorage.getItem('ojuny.install.level.v1');
        const highBody = text('[data-step-id="build"] .ojuny-iw-step-copy');
        click('[data-iw-level="low"]');
        await wait(() => document.querySelector('[data-iw-level="low"]').classList.contains('is-active'));
        const lowBody = text('[data-step-id="build"] .ojuny-iw-step-copy');
        click('[data-action="back-step"]');
        await wait(() => document.querySelector('[data-step-id="prepare"]'));
        click('[data-action="back-step"]');
        await wait(() => document.querySelector('[data-action="continue-iso"]'));
        const backToIso = Boolean(document.querySelector('[data-action="continue-iso"]'));
        click('[data-action="back"]');
        await wait(() => document.querySelector('[data-action="continue-method"]'));
        click('[data-action="back"]');
        await wait(() => document.querySelector('[data-action="select-template"]'));
        click('[data-action="select-template"][data-id="mainline"]');
        click('[data-action="continue-template"]');
        await wait(() => document.querySelector('[data-action="select-method"]'));
        click('[data-action="select-method"][data-id="attended"]');
        click('[data-action="continue-method"]');
        await wait(() => document.querySelector('[data-action="continue-iso"]'));
        const mainlineInstaller = document.querySelector('[data-action="select-installer"].is-selected')?.dataset.id ?? '';
        const mainlineVariants = document.querySelectorAll('[data-action="select-variant"]').length;
        click('[data-action="continue-iso"]');
        await wait(() => document.querySelector('[data-step-id="prepare"]'));
        for (let index = 0; index < 14; index += 1) {
          const next = document.querySelector('[data-action="next-step"]');
          if (!next) break;
          next.click();
          await new Promise((resolve) => setTimeout(resolve, 20));
          if (document.querySelector('[data-post-id="post-login"]')) break;
        }
        await wait(() => document.querySelector('[data-post-id="post-login"]'));
        const firstPostTitle = text('[data-post-id="post-login"] h2');
        const postShot = text('[data-post-id="post-login"] .ojuny-iw-shot-marker');
        click('[data-action="next-post"]');
        await wait(() => document.querySelector('[data-post-id="post-git"]'));
        const gitCommands = text('[data-post-id="post-git"] .ojuny-iw-commands');
        click('[data-iw-guide]');
        await wait(() => document.querySelector('.ojuny-iw-welcome'));
        const resumeLabel = text('[data-action="iw-start"]');
        click('[data-action="iw-start"]');
        await wait(() => document.querySelector('[data-post-id="post-git"]'));
        return {
          initialLevel,
          initialHint,
          stepCountText,
          templateCount,
          unfinishedCount,
          consoleUnfinished,
          proUnfinished,
          methodCount,
          liveimgDisabled,
          liveimgText,
          isoIntro,
          defaultInstaller,
          plannedNote,
          consoleVariantCount,
          variantIconCount,
          discoveryVariantText,
          normalVariantText,
          isoOverlayLabel,
          firstStepTitle,
          firstShotMarker,
          prepOverlayLabel,
          prepOptionCount,
          prepOptionLink,
          prepMediaWarning,
          prepMediaCommands,
          prepDirectCommands,
          prepDirectWarning,
          prepNeedsText,
          secondStepTitle,
          mediaModeText,
          directHiddenBeforeToggle,
          directCommand,
          highHint,
          storedLevel,
          highBody,
          lowBody,
          backToIso,
          mainlineInstaller,
          mainlineVariants,
          firstPostTitle,
          postShot,
          gitCommands,
          resumeLabel,
        };
      })()`,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) {
      throw new Error(
        result.exceptionDetails.exception?.description ??
          result.exceptionDetails.text ??
          "Install walkthrough evaluation failed",
      );
    }
    const value = result.result?.value ?? {};
    assert.equal(value.initialLevel, "low");
    assert.match(String(value.initialHint), /Plain language/);
    assert.match(String(value.stepCountText), /Step 1 of 11/);
    assert.equal(value.templateCount, 12);
    assert.equal(value.unfinishedCount, 4);
    assert.equal(value.consoleUnfinished, false);
    assert.equal(value.proUnfinished, true);
    assert.equal(value.methodCount, 4);
    assert.equal(value.liveimgDisabled, false);
    assert.match(String(value.liveimgText), /live image|liveIMG/i);
    assert.match(String(value.isoIntro), /Minimal terminal installer/);
    assert.equal(value.defaultInstaller, "ojuny-minimal-installer");
    assert.match(String(value.plannedNote), /Console installer is planned/);
    assert.equal(value.consoleVariantCount, 2);
    assert.equal(value.variantIconCount, 2);
    assert.match(String(value.discoveryVariantText), /nix-cache-discovery/);
    assert.match(String(value.discoveryVariantText), /Use it only when/);
    assert.doesNotMatch(String(value.normalVariantText), /smallest/);
    assert.match(String(value.isoOverlayLabel), /Discovery ISO/);
    assert.match(String(value.firstStepTitle), /Prepare your tools/);
    assert.match(String(value.firstShotMarker), /<PLACEHOLDER FOR SCREENSHOT: /);
    assert.match(String(value.prepOverlayLabel), /Discovery ISO/);
    assert.equal(value.prepOptionCount, 2);
    assert.match(String(value.prepOptionLink), /\/downloads\/$/);
    assert.match(String(value.prepMediaWarning), /Choose only one option/);
    assert.doesNotMatch(String(value.prepMediaWarning), /first command/);
    assert.ok((value.prepMediaCommands ?? []).some((item) => item.includes("ojuny-media-creator-*.AppImage")));
    assert.ok((value.prepMediaCommands ?? []).some((item) => item === "nix run github:ojuny-project/ojuny-media-creator"));
    assert.ok((value.prepDirectCommands ?? []).includes("nix --version"));
    assert.ok((value.prepDirectCommands ?? []).some((item) => item.includes("experimental-features = nix-command flakes")));
    assert.match(String(value.prepDirectWarning), /version check fails/);
    assert.match(String(value.prepNeedsText), /What you need/i);
    assert.match(String(value.secondStepTitle), /Build the terminal installer image/);
    assert.match(String(value.mediaModeText), /Media Creator/);
    assert.equal(value.directHiddenBeforeToggle, true);
    assert.match(String(value.directCommand), /ojuny-minimal-installer#packages\.x86_64-linux\.ojuny-minimal-iso-discovery/);
    assert.match(String(value.highHint), /Full sentences/);
    assert.equal(value.storedLevel, "high");
    assert.ok(String(value.lowBody).length > String(value.highBody).length);
    assert.equal(value.backToIso, true);
    assert.equal(value.mainlineInstaller, "ojuny-installer");
    assert.equal(value.mainlineVariants, 3);
    assert.match(String(value.firstPostTitle), /Log in, connect/);
    assert.match(String(value.postShot), /<PLACEHOLDER FOR SCREENSHOT: /);
    assert.match(String(value.gitCommands), /git commit -m/);
    assert.match(String(value.resumeLabel), /Resume where you left off/);
  } finally {
    browser.kill("SIGKILL");
    server.close();
    rmSync(profileDir, { recursive: true, force: true });
  }
});

test("patch creator generates annotated patches and suggests definitions", { timeout: 120000 }, async () => {
  if (
    process.env.LAYOUT_SKIP_BUILD !== "1" &&
    !existsSync(path.join(DIST, "patch-creator", "index.html"))
  ) {
    execFileSync("npm", ["run", "build"], { cwd: ROOT, stdio: "inherit" });
  }

  const chrome = chromiumBinary();
  assert.ok(chrome, "Chromium is required for layout checks (set CHROMIUM_BIN or install chromium)");

  const { server, port } = await startStaticServer();
  const profileDir = mkdtempSync(path.join(tmpdir(), "ojuny-patch-creator-"));
  const browser = spawn(
    chrome,
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--hide-scrollbars",
      `--user-data-dir=${profileDir}`,
      "--remote-debugging-port=0",
      "about:blank",
    ],
    { stdio: ["ignore", "ignore", "pipe"] },
  );

  try {
    const { port: devtoolsPort } = await waitForDevtools(profileDir);
    const targets = await (
      await fetch(`http://127.0.0.1:${devtoolsPort}/json/list`)
    ).json();
    const pageTarget =
      targets.find((target) => target.type === "page") ??
      targets.find((target) => target.type === "other");
    assert.ok(pageTarget?.webSocketDebuggerUrl, "Could not find a page target in Chromium");

    const cdp = await createCdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: false,
    });
    const loaded = new Promise((resolve) => cdp.on("Page.loadEventFired", resolve));
    await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}/patch-creator/` });
    await loaded;

    const result = await cdp.send("Runtime.evaluate", {
      expression: `(async () => {
        const wait = async (fn, timeout = 5000) => {
          const start = Date.now();
          while (Date.now() - start < timeout) {
            const value = fn();
            if (value) return value;
            await new Promise((resolve) => setTimeout(resolve, 25));
          }
          return null;
        };
        const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
        await wait(() => document.querySelector('[data-options-status]')?.dataset.state === 'ok');
        const setField = (selector, value) => {
          const element = document.querySelector(selector);
          element.value = value;
          element.dispatchEvent(new Event('input', { bubbles: true }));
          return element;
        };
        const setEditor = (editor, value, caret = value.length) => {
          editor.focus();
          editor.value = value;
          editor.setSelectionRange(caret, caret);
          editor.dispatchEvent(new Event('input', { bubbles: true }));
          return editor;
        };
        const popupFor = (editor) => editor.closest('.ojuny-pc-editor-wrap').querySelector('.ojuny-pc-suggest');
        const suggestValues = (editor) => Array.from(popupFor(editor).querySelectorAll('.ojuny-pc-suggest-value')).map((element) => element.textContent);
        const suggestDetails = (editor) => Array.from(popupFor(editor).querySelectorAll('.ojuny-pc-suggest-detail')).map((element) => element.textContent);
        const pressKey = (editor, key, options = {}) => {
          editor.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true, ...options }));
        };

        document.querySelector('[data-icon-trigger]').click();
        const iconMenuVisible = !document.querySelector('[data-icon-menu]').hidden;
        const iconOptionCount = document.querySelectorAll('[data-icon-value]').length;
        document.querySelector('[data-icon-value="utilities-terminal-symbolic"]').click();

        setField('[data-field="name"]', 'Zed Clock');
        const slugValue = document.querySelector('[data-field="slug"]').value;
        const nativeFetch = window.fetch.bind(window);
        const flakeSource = [
          '{ outputs = { self }: {',
          '  nixosModules = { default = ./default.nix; sops = ./sops.nix; };',
          '  homeManagerModules.default = ./home.nix;',
          '}; }',
        ].join('\\n');
        window.fetch = async (input, init) => {
          const url = typeof input === 'string' ? input : input instanceof Request ? input.url : String(input);
          if (url.startsWith('https://raw.githubusercontent.com/Mic92/sops-nix/HEAD/flake.nix')) {
            return new Response(flakeSource, { status: 200, headers: { 'content-type': 'text/plain' } });
          }
          if (url.startsWith('https://api.github.com/repos/Mic92/sops-nix/git/trees/HEAD')) {
            return new Response(JSON.stringify({ tree: [] }), { status: 200, headers: { 'content-type': 'application/json' } });
          }
          return nativeFetch(input, init);
        };
        document.querySelector('[data-add-input]').click();
        const inputRow = document.querySelectorAll('.ojuny-pc-input-row')[1];
        const inputName = inputRow.querySelector('[data-input-field="name"]');
        inputName.value = 'sops-nix';
        inputName.dispatchEvent(new Event('input', { bubbles: true }));
        const inputUrl = inputRow.querySelector('[data-input-field="url"]');
        inputUrl.value = 'github:Mic92/sops-nix';
        inputUrl.dispatchEvent(new Event('input', { bubbles: true }));
        await wait(() => document.querySelectorAll('.ojuny-pc-module-toggle').length >= 3);
        const resolvedModuleAttrs = Array.from(document.querySelectorAll('.ojuny-pc-module-toggle')).map((button) => button.dataset.moduleGroup + ':' + button.dataset.moduleAttr);
        const moduleToggle = (group, attr) => Array.from(document.querySelectorAll('.ojuny-pc-module-toggle')).find((button) => button.dataset.moduleGroup === group && button.dataset.moduleAttr === attr);
        moduleToggle('nixosModules', 'default')?.click();
        const moduleWithNixosImport = document.querySelector('[data-preview-code="module"]').textContent;
        const nixosImportCount = (moduleWithNixosImport.match(/inputs\\.sops-nix\\.nixosModules\\.default/g) ?? []).length;
        moduleToggle('nixosModules', 'default')?.click();
        const moduleWithoutNixosImport = document.querySelector('[data-preview-code="module"]').textContent;
        moduleToggle('homeManagerModules', 'default')?.click();
        const moduleWithHomeManagerImport = document.querySelector('[data-preview-code="module"]').textContent;
        const activeModuleToggles = Array.from(document.querySelectorAll('.ojuny-pc-module-toggle.is-active')).map((button) => button.dataset.moduleGroup + ':' + button.dataset.moduleAttr);
        window.fetch = nativeFetch;
        const categoryFieldAbsent = document.querySelector('[data-field="category"]') === null;

        const pageTabs = Array.from(document.querySelectorAll('[data-page-tab]')).map((tab) => tab.dataset.pageTab);
        document.querySelector('[data-page-tab="configure"]').click();
        await sleep(80);
        const configureVisible = !document.getElementById('ojuny-pc-panel-configure').hidden;
        const assignmentsWidth = document.querySelector('[data-assignments]').getBoundingClientRect().width;
        const foldButton = document.querySelector('[data-toggle-assignments]');
        const assignmentsHandle = document.querySelector('[data-assignments-handle]');
        foldButton.click();
        const foldedHidden = document.querySelector('[data-assignments]').hidden;
        const handleShownWhenFolded = !assignmentsHandle.hidden && getComputedStyle(assignmentsHandle).position === 'fixed';
        assignmentsHandle.click();
        const unfoldedVisible = !document.querySelector('[data-assignments]').hidden && assignmentsHandle.hidden;
        const hmEditor = document.querySelector('[data-logic="homeManager"]');
        const nixosEditor = document.querySelector('[data-logic="nixos"]');

        setEditor(hmEditor, 'programs.zsh.en');
        const hmValues = suggestValues(hmEditor);

        setEditor(nixosEditor, 'env');
        const envValues = suggestValues(nixosEditor);
        const envPopup = popupFor(nixosEditor);
        const envPopupRect = envPopup.getBoundingClientRect();
        const autocompleteVisible = !envPopup.hidden && envPopupRect.height > 0 && getComputedStyle(envPopup).display !== 'none';
        const autocompleteInViewport = envPopupRect.top >= 0 && envPopupRect.bottom <= window.innerHeight + 1;
        document.querySelector('[data-toggle-assignments]').focus();
        nixosEditor.dispatchEvent(new FocusEvent('blur'));
        const popupHiddenAfterBlur = popupFor(nixosEditor).hidden;
        nixosEditor.value = 'env';
        nixosEditor.dispatchEvent(new Event('input', { bubbles: true }));
        const popupHiddenWhenUnfocused = popupFor(nixosEditor).hidden;

        setEditor(nixosEditor, 'environment.s');
        const envSystemValues = suggestValues(nixosEditor);
        setEditor(nixosEditor, 'services.jellyfin = {\\n  en');
        const nestedValues = suggestValues(nixosEditor);
        const nestedDetails = suggestDetails(nixosEditor);
        setEditor(nixosEditor, 'services.jellyfin.hardwareAcceleration = {\\n  en');
        const accelerationValues = suggestValues(nixosEditor);

        setEditor(nixosEditor, 'services.nginx.ena');
        const leafValues = suggestValues(nixosEditor);
        pressKey(nixosEditor, 'Enter');
        const afterLeaf = nixosEditor.value;

        setEditor(nixosEditor, 'services.nginx.ena');
        const shiftPopupVisible = !popupFor(nixosEditor).hidden;
        pressKey(nixosEditor, 'Enter', { shiftKey: true });
        const afterShiftEnter = nixosEditor.value;

        setEditor(nixosEditor, 'services.nginx.enable = true;');
        pressKey(nixosEditor, 'Enter');
        const afterSemicolonEnter = nixosEditor.value;

        setEditor(nixosEditor, 'let myValue = 1; in myV');
        const letValues = suggestValues(nixosEditor);

        setEditor(nixosEditor, 'networking.hostName = myhost;');
        pressKey(nixosEditor, 'Enter');
        const afterAutoQuote = nixosEditor.value;

        setEditor(nixosEditor, 'services.nginx = {');
        pressKey(nixosEditor, 'Enter');
        const afterAutoIndent = nixosEditor.value;

        setEditor(nixosEditor, 'services.nginx = ');
        pressKey(nixosEditor, '{');
        const afterBraceBracket = nixosEditor.value;
        setEditor(nixosEditor, 'services.nginx = {');
        pressKey(nixosEditor, '}');
        const afterClosingBracket = nixosEditor.value;

        setEditor(nixosEditor, 'services.nginx = {\\nservices.nginx.enable = false;\\n};');
        document.querySelector('[data-format="nixos"]').click();
        const afterFormat = nixosEditor.value;
        setEditor(nixosEditor, 'services.nginx = {\\nservices.nginx.enable = false;\\nservices.nginx.script = \\'\\'\\n  echo "hello; world"\\n  echo \\'\\'$HOME\\n  echo \\'\\'\\'\\n  if true; then\\n    echo ok\\n  fi\\n\\'\\';\\n};');
        document.querySelector('[data-format="nixos"]').click();
        const afterScriptFormat = nixosEditor.value;

        const originalFetch = window.fetch;
        window.fetch = async (input, init) => {
          const url = typeof input === 'string' ? input : input instanceof Request ? input.url : String(input);
          if (url.includes('search.nixos.org/backend')) {
            return new Response(JSON.stringify({
              hits: {
                hits: [
                  { _source: { package_attr_name: 'firefox', package_pversion: '130.0', package_description: 'Web browser', package_license_set: ['MPL-2.0'], package_homepage: ['https://www.mozilla.org/firefox/'] } },
                  { _source: { package_attr_name: 'firefox-esr', package_pversion: '128.0', package_description: 'Web browser ESR', package_license_set: ['MPL-2.0'], package_homepage: ['https://www.mozilla.org/firefox/'] } },
                ],
              },
            }), { status: 200, headers: { 'content-type': 'application/json' } });
          }
          return originalFetch(input, init);
        };
        setEditor(nixosEditor, 'environment.systemPackages = ');
        pressKey(nixosEditor, '[');
        const afterBracket = nixosEditor.value;
        const afterBracketCaret = nixosEditor.selectionStart;
        const bracketValues = suggestValues(nixosEditor);
        setEditor(nixosEditor, 'environment.systemPackages = [ fir ];', 'environment.systemPackages = [ fir'.length);
        await wait(() => !popupFor(nixosEditor).hidden && suggestValues(nixosEditor).includes('firefox'));
        const packageListValues = suggestValues(nixosEditor);
        pressKey(nixosEditor, 'Enter');
        const afterPackageInsert = nixosEditor.value;

        setEditor(nixosEditor, '', 0);
        document.querySelector('[data-option-search="nixos"]').click();
        const searchOverlay = document.querySelector('[data-search-overlay]');
        const searchInput = document.querySelector('[data-search-input]');
        const searchOpened = !searchOverlay.hidden;
        document.querySelector('[data-search-kind="packages"]').click();
        searchInput.value = 'firefox';
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
        await wait(() => Array.from(document.querySelectorAll('.ojuny-pc-search-result code')).some((code) => code.textContent === 'pkgs.firefox'));
        const packageSearchResults = Array.from(document.querySelectorAll('.ojuny-pc-search-result code')).map((code) => code.textContent);
        const firefoxResult = Array.from(document.querySelectorAll('.ojuny-pc-search-result')).find((button) => button.querySelector('code')?.textContent === 'pkgs.firefox');
        firefoxResult?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
        const afterPackageSearchInsert = nixosEditor.value;
        const searchClosedAfterPackage = searchOverlay.hidden;

        const packageListValue = 'environment.systemPackages = with pkgs; [\\n  \\n];';
        const packageListCaret = 'environment.systemPackages = with pkgs; [\\n  '.length;
        setEditor(nixosEditor, packageListValue, packageListCaret);
        document.querySelector('[data-option-search="nixos"]').click();
        const autoPackageKind = document.querySelector('[data-search-kind].is-active')?.dataset.searchKind ?? '';
        const autoPackageContext = document.querySelector('[data-search-context]').textContent;
        searchInput.value = 'firefox';
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
        await wait(() => Array.from(document.querySelectorAll('.ojuny-pc-search-result code')).some((code) => code.textContent === 'firefox'));
        const autoPackageResultCodes = Array.from(document.querySelectorAll('.ojuny-pc-search-result code')).map((code) => code.textContent);
        const listFirefoxResult = Array.from(document.querySelectorAll('.ojuny-pc-search-result')).find((button) => button.querySelector('code')?.textContent === 'firefox');
        listFirefoxResult?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
        const afterAutoPackageSearchInsert = nixosEditor.value;

        setEditor(nixosEditor, '', 0);
        document.querySelector('[data-option-search="nixos"]').click();
        searchInput.value = 'services.nginx.enable';
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
        const nginxResult = Array.from(document.querySelectorAll('.ojuny-pc-search-result')).find((button) => button.querySelector('code')?.textContent === 'services.nginx.enable');
        const optionResultFound = Boolean(nginxResult);
        nginxResult?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
        const afterOptionSearchInsert = nixosEditor.value;

        setEditor(nixosEditor, 'programs.firefox.enable = true;');
        document.querySelector('[data-option-search="nixos"]').click();
        searchInput.value = 'environment.systemPackages';
        searchInput.dispatchEvent(new Event('input', { bubbles: true }));
        const envPackagesResult = Array.from(document.querySelectorAll('.ojuny-pc-search-result')).find((button) => button.querySelector('code')?.textContent === 'environment.systemPackages');
        envPackagesResult?.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
        const afterOptionSearchAfterStatement = nixosEditor.value;
        window.fetch = originalFetch;

        document.querySelector('[data-add-custom-option="nixos"]').click();
        const customOptionCard = document.querySelector('[data-custom-option-list="nixos"] .ojuny-pc-custom-option');
        const customKeyInput = customOptionCard.querySelector('[data-custom-option-field="key"]');
        customKeyInput.value = 'greeting';
        customKeyInput.dispatchEvent(new Event('input', { bubbles: true }));
        const customTypeSelect = customOptionCard.querySelector('[data-custom-option-field="type"]');
        customTypeSelect.value = 'lib.types.str';
        customTypeSelect.dispatchEvent(new Event('change', { bubbles: true }));
        const customDefaultInput = customOptionCard.querySelector('[data-custom-option-field="defaultValue"]');
        customDefaultInput.value = '"hello"';
        customDefaultInput.dispatchEvent(new Event('input', { bubbles: true }));
        const customDescInput = customOptionCard.querySelector('[data-custom-option-field="description"]');
        customDescInput.value = 'Custom greeting.';
        customDescInput.dispatchEvent(new Event('input', { bubbles: true }));
        const customExtrasHidden = Array.from(customOptionCard.querySelectorAll('.ojuny-pc-field')).filter((field) => ['Choices', 'Custom type expression'].includes(field.querySelector('span')?.textContent ?? '')).every((field) => field.hidden);
        setEditor(nixosEditor, 'services.nginx.enable = lib.mkIf config.ojuny.patch.zedClock.gr');
        const customCompletionValues = suggestValues(nixosEditor);
        const customCompletionDetails = suggestDetails(nixosEditor);
        const moduleAfterCustomOption = document.querySelector('[data-preview-code="module"]').textContent;

        document.querySelector('[data-add-global-let]').click();
        const globalLetRow = document.querySelector('[data-global-let-list] .ojuny-pc-global-let-row');
        const globalLetName = globalLetRow.querySelector('[data-global-let-field="name"]');
        globalLetName.value = 'sharedName';
        globalLetName.dispatchEvent(new Event('input', { bubbles: true }));
        const globalLetValue = globalLetRow.querySelector('[data-global-let-field="value"]');
        globalLetValue.value = '"shared-value"';
        globalLetValue.dispatchEvent(new Event('input', { bubbles: true }));
        setEditor(nixosEditor, 'services.nginx.enable = sharedN');
        const globalLetValues = suggestValues(nixosEditor);
        const globalLetDetails = suggestDetails(nixosEditor);
        const moduleAfterGlobalLet = document.querySelector('[data-preview-code="module"]').textContent;

        setEditor(nixosEditor, 'services.nginx.enable = "yes";\\nservices.jellyfin.hardwareAcceleration.type = "bogus";');
        const validationWarningsText = document.querySelector('[data-warnings]').textContent;
        const validationWarningsVisible = !document.querySelector('[data-warnings]').hidden;

        const longEditorValue = Array.from({ length: 40 }, (_, index) => 'services.test.option' + index + ' = ' + index + ';').join('\\n');
        setEditor(nixosEditor, longEditorValue);
        await sleep(80);
        const tallEditorHeight = nixosEditor.getBoundingClientRect().height;
        const editorNoVerticalScroll = nixosEditor.scrollHeight <= nixosEditor.clientHeight + 2;
        const editorOverflowY = getComputedStyle(nixosEditor).overflowY;
        const editorResize = getComputedStyle(nixosEditor).resize;

        const openLineMenu = (editor, lineIndex = 0) => {
          const rect = editor.getBoundingClientRect();
          const styles = getComputedStyle(editor);
          const paddingTop = parseFloat(styles.paddingTop) || 0;
          const fontSize = parseFloat(styles.fontSize) || 12;
          const lineHeight = parseFloat(styles.lineHeight) || fontSize * 1.6;
          const x = rect.left + 60;
          const y = rect.top + paddingTop + lineIndex * lineHeight + lineHeight / 2;
          editor.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: x, clientY: y }));
        };
        const contextSubmenu = document.querySelector('[data-context-submenu]');
        const menuButton = (label) => Array.from(document.querySelectorAll('[data-context-menu] .ojuny-pc-context-item')).find((button) => button.textContent === label);

        setEditor(nixosEditor, 'services.nginx.enable = true;');
        openLineMenu(nixosEditor);
        const contextMenuItems = Array.from(document.querySelectorAll('[data-context-menu] .ojuny-pc-context-item')).map((button) => button.textContent);
        menuButton('Condition (lib.mkIf)...')?.click();
        const conditionSubmenuOpen = !contextSubmenu.hidden;
        const conditionCandidates = Array.from(contextSubmenu.querySelectorAll('.ojuny-pc-context-check code')).map((code) => code.textContent);
        const conditionDefaultPreview = contextSubmenu.querySelector('.ojuny-pc-context-preview code')?.textContent;
        Array.from(contextSubmenu.querySelectorAll('button')).find((button) => button.textContent === 'Apply')?.click();
        const afterConditionApply = nixosEditor.value;

        setEditor(nixosEditor, 'services.nginx.enable = true;');
        openLineMenu(nixosEditor);
        menuButton('With scope...')?.click();
        const withSelect = contextSubmenu.querySelector('select');
        const withCustomField = Array.from(contextSubmenu.querySelectorAll('.ojuny-pc-field')).find((field) => field.querySelector('span')?.textContent === 'Custom scope');
        const withDefaultPreview = contextSubmenu.querySelector('.ojuny-pc-context-preview code')?.textContent;
        withSelect.value = '__custom__';
        withSelect.dispatchEvent(new Event('change', { bubbles: true }));
        const withCustomVisible = !withCustomField.hidden && getComputedStyle(withCustomField).display !== 'none';
        const withCustomInput = withCustomField.querySelector('input');
        withCustomInput.value = 'pkgs';
        withCustomInput.dispatchEvent(new Event('input', { bubbles: true }));
        const withPreview = contextSubmenu.querySelector('.ojuny-pc-context-preview code')?.textContent;
        Array.from(contextSubmenu.querySelectorAll('button')).find((button) => button.textContent === 'Apply')?.click();
        const afterWithApply = nixosEditor.value;

        setEditor(nixosEditor, 'services.nginx.enable = true;');
        openLineMenu(nixosEditor);
        menuButton('Let ... in bindings...')?.click();
        const letApplyButton = Array.from(contextSubmenu.querySelectorAll('button')).find((button) => button.textContent === 'Apply');
        const letApplyInitiallyDisabled = letApplyButton.disabled;
        const bindingRow = contextSubmenu.querySelector('.ojuny-pc-context-binding-row');
        const bindingInputs = bindingRow.querySelectorAll('input');
        bindingInputs[0].value = 'choice';
        bindingInputs[0].dispatchEvent(new Event('input', { bubbles: true }));
        bindingInputs[1].value = '"yes"';
        bindingInputs[1].dispatchEvent(new Event('input', { bubbles: true }));
        const letPreview = contextSubmenu.querySelector('.ojuny-pc-context-preview code')?.textContent;
        letApplyButton.click();
        const afterLetApply = nixosEditor.value;

        setEditor(nixosEditor, 'services.nginx.enable = true;');
        openLineMenu(nixosEditor);
        menuButton('Priority...')?.click();
        const priorityRadios = Array.from(contextSubmenu.querySelectorAll('input[type="radio"]'));
        const priorityDefaultPreview = contextSubmenu.querySelector('.ojuny-pc-context-preview code')?.textContent;
        const levelField = Array.from(contextSubmenu.querySelectorAll('.ojuny-pc-field')).find((field) => field.querySelector('span')?.textContent === 'Override level');
        const levelHiddenByDefault = levelField.hidden;
        const forceRadio = priorityRadios.find((radio) => radio.value === 'force');
        forceRadio.checked = true;
        forceRadio.dispatchEvent(new Event('change', { bubbles: true }));
        const priorityForcePreview = contextSubmenu.querySelector('.ojuny-pc-context-preview code')?.textContent;
        const overrideRadio = priorityRadios.find((radio) => radio.value === 'override');
        overrideRadio.checked = true;
        overrideRadio.dispatchEvent(new Event('change', { bubbles: true }));
        const levelInput = levelField.querySelector('input');
        const levelVisibleForOverride = !levelField.hidden && getComputedStyle(levelField).display !== 'none';
        levelInput.value = '200';
        levelInput.dispatchEvent(new Event('input', { bubbles: true }));
        const priorityOverridePreview = contextSubmenu.querySelector('.ojuny-pc-context-preview code')?.textContent;
        Array.from(contextSubmenu.querySelectorAll('button')).find((button) => button.textContent === 'Apply')?.click();
        const afterPriorityApply = nixosEditor.value;
        nixosEditor.dispatchEvent(new KeyboardEvent('keydown', { key: 'z', ctrlKey: true, bubbles: true, cancelable: true }));
        const afterUndoPriority = nixosEditor.value;
        nixosEditor.dispatchEvent(new KeyboardEvent('keydown', { key: 'y', ctrlKey: true, bubbles: true, cancelable: true }));
        const afterRedoPriority = nixosEditor.value;

        setEditor(nixosEditor, 'services.nginx.enable = lib.mkIf (config.ojuny.patch.zedClock.enable) (lib.mkDefault (true));');
        openLineMenu(nixosEditor);
        menuButton('Priority...')?.click();
        const existingPriorityRadio = Array.from(contextSubmenu.querySelectorAll('input[type="radio"]')).find((radio) => radio.checked);
        const existingPriorityMode = existingPriorityRadio ? existingPriorityRadio.value : '';
        Array.from(contextSubmenu.querySelectorAll('button')).find((button) => button.textContent === 'Cancel')?.click();

        setEditor(nixosEditor, 'services.jellyfin.hardwareAcceleration.type = "none";');
        document.querySelector('[data-code="nixos"] .ojuny-pc-plus[data-plus-path="services.jellyfin.hardwareAcceleration.type"]')?.click();
        const enumCard = document.querySelector('.ojuny-pc-assignment');
        const enumWidgetSelect = enumCard.querySelector('[data-annotation-field="widget"]');
        const enumWidgetOptions = Array.from(enumWidgetSelect.options).map((option) => option.value);
        const enumChoicesInput = enumCard.querySelector('[data-annotation-field="choices"]');
        const enumChoicesValue = enumChoicesInput.value;
        const enumChoicesField = enumCard.querySelector('[data-show-for="choices"]');
        const enumChoicesVisible = !enumChoicesField.hidden && getComputedStyle(enumChoicesField).display !== 'none';
        const enumAnnotationPreview = enumCard.querySelector('[data-annotation-preview]').textContent;
        Array.from(enumCard.querySelectorAll('button')).find((button) => button.textContent === 'Remove')?.click();
        const enumCardRemoved = document.querySelectorAll('.ojuny-pc-assignment').length === 0;

        setEditor(nixosEditor, 'services.nginx.enable = true;');
        document.querySelector('[data-code="nixos"] .ojuny-pc-plus[data-plus-path="services.nginx.enable"]')?.click();
        const assignmentCount = document.querySelector('[data-assignment-count]').textContent;
        const card = document.querySelector('.ojuny-pc-assignment');
        const widgetSelect = card.querySelector('[data-annotation-field="widget"]');
        const widgetOptions = Array.from(widgetSelect.options).map((option) => option.value);
        const conditionalFields = Array.from(card.querySelectorAll('[data-show-for]'));
        const extraFieldsHiddenForSwitch = conditionalFields.every((field) => field.hidden && getComputedStyle(field).display === 'none');
        const labelInput = card.querySelector('[data-annotation-field="label"]');
        labelInput.value = 'Enable Nginx';
        labelInput.dispatchEvent(new Event('input', { bubbles: true }));
        const groupInput = card.querySelector('[data-annotation-field="group"]');
        groupInput.value = 'Web';
        groupInput.dispatchEvent(new Event('input', { bubbles: true }));
        const descriptionInput = card.querySelector('[data-annotation-field="description"]');
        descriptionInput.value = 'Enable Nginx.';
        descriptionInput.dispatchEvent(new Event('input', { bubbles: true }));
        const annotationPreview = card.querySelector('[data-annotation-preview]').textContent;
        const editorWithAnnotation = nixosEditor.value;
        const cardFoldButton = card.querySelector('[data-annotation-fold]');
        cardFoldButton.click();
        const foldedLabel = card.querySelector('.ojuny-pc-assignment-backend')?.textContent ?? '';
        const foldedGridHidden = card.classList.contains('is-folded') && getComputedStyle(card.querySelector('.ojuny-pc-assignment-grid')).display === 'none';
        cardFoldButton.click();
        const unfoldedBackendLabel = card.querySelector('.ojuny-pc-assignment-backend')?.textContent ?? '';
        await sleep(80);
        await wait(() => {
          const panel = document.querySelector('[data-assignments]');
          const editors = document.querySelector('.ojuny-pc-editors');
          if (!panel || !editors) return false;
          return Math.abs(panel.getBoundingClientRect().height - editors.getBoundingClientRect().height) <= 2;
        }, 1000);
        const assignmentsPanel = document.querySelector('[data-assignments]');
        const editorsColumn = document.querySelector('.ojuny-pc-editors');
        const assignmentsHeight = assignmentsPanel.getBoundingClientRect().height;
        const editorsHeight = editorsColumn.getBoundingClientRect().height;
        const assignmentsHeightMatchesEditors = Math.abs(assignmentsHeight - editorsHeight) <= 2;
        const assignmentsStatic = getComputedStyle(assignmentsPanel).position === 'relative' && ['hidden', 'auto'].includes(getComputedStyle(document.querySelector('[data-assignments-body]')).overflowY);
        document.querySelector('[data-code="nixos"] .ojuny-pc-plus[data-plus-path="services.nginx.enable"]')?.click();
        const hiddenByPlus = card.hidden && getComputedStyle(card).display === 'none';
        const countAfterHide = document.querySelector('[data-assignment-count]').textContent;
        const commentKeptWhileHidden = nixosEditor.value.includes('# @option');
        document.querySelector('[data-code="nixos"] .ojuny-pc-plus[data-plus-path="services.nginx.enable"]')?.click();
        const shownByPlus = !card.hidden && getComputedStyle(card).display !== 'none';

        document.querySelector('[data-page-tab="preview"]').click();
        const previewVisible = !document.getElementById('ojuny-pc-panel-preview').hidden;
        const moduleText = document.querySelector('[data-preview-code="module"]').textContent;
        const previewTokens = document.querySelectorAll('[data-preview-code="module"] [class*="ojuny-pc-tok-"]').length;
        document.querySelector('[data-page-tab="metadata"]').click();
        const metadataText = document.querySelector('[data-preview-code="metadata"]').textContent;
        const metadataVisible = !document.getElementById('ojuny-pc-panel-metadata').hidden;
        document.querySelector('[data-page-tab="install"]').click();
        const installVisible = !document.getElementById('ojuny-pc-panel-install').hidden;
        const installCopy = document.querySelectorAll('[data-install-steps] [data-copy-text]').length;
        const installText = document.querySelector('[data-install-steps]').textContent;
        const installRoutes = Array.from(document.querySelectorAll('[data-install-steps] [data-install-route]')).map((route) => ({
          title: route.querySelector('h3')?.textContent ?? '',
          text: route.textContent ?? '',
        }));
        const installOrderedLists = Array.from(document.querySelectorAll('[data-install-steps] ol')).map((list) => ({
          start: list.start,
          items: list.children.length,
        }));

        const capturedDownloads = [];
        let lastBlob = null;
        const originalCreateObjectURL = URL.createObjectURL;
        const originalRevokeObjectURL = URL.revokeObjectURL;
        const originalAnchorClick = HTMLAnchorElement.prototype.click;
        URL.createObjectURL = (blob) => { lastBlob = blob; return 'blob:test-download'; };
        URL.revokeObjectURL = () => {};
        HTMLAnchorElement.prototype.click = function () { capturedDownloads.push({ filename: this.download, blob: lastBlob }); };
        document.querySelector('[data-download-nix]').click();
        const nixDownload = capturedDownloads[0];
        const nixDownloadText = nixDownload ? await nixDownload.blob.text() : '';
        document.querySelector('[data-download-bundle]').click();
        await wait(() => capturedDownloads.length >= 2);
        const bundleDownload = capturedDownloads[1];
        let bundleTarText = '';
        if (bundleDownload) {
          const bytes = new Uint8Array(await bundleDownload.blob.arrayBuffer());
          if (bundleDownload.filename.endsWith('.gz')) {
            const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
            const tarBytes = new Uint8Array(await new Response(stream).arrayBuffer());
            bundleTarText = new TextDecoder().decode(tarBytes);
          } else {
            bundleTarText = new TextDecoder().decode(bytes);
          }
        }
        URL.createObjectURL = originalCreateObjectURL;
        URL.revokeObjectURL = originalRevokeObjectURL;
        HTMLAnchorElement.prototype.click = originalAnchorClick;

        const removeButton = Array.from(card.querySelectorAll('button')).find((button) => button.textContent === 'Remove');
        removeButton?.click();
        const countAfterRemove = document.querySelector('[data-assignment-count]').textContent;
        const commentRemovedAfterRemove = !document.querySelector('[data-logic="nixos"]').value.includes('# @option');

        return {
          status: document.querySelector('[data-options-status]').textContent,
          iconMenuVisible,
          iconOptionCount,
          slugValue,
          categoryFieldAbsent,
          resolvedModuleAttrs,
          moduleWithNixosImport,
          nixosImportCount,
          moduleWithoutNixosImport,
          moduleWithHomeManagerImport,
          activeModuleToggles,
          pageTabs,
          configureVisible,
          assignmentsWidth,
          foldedHidden,
          handleShownWhenFolded,
          unfoldedVisible,
          hmValues,
          envValues,
          envSystemValues,
          nestedValues,
          nestedDetails,
          accelerationValues,
          autocompleteVisible,
          autocompleteInViewport,
          popupHiddenAfterBlur,
          popupHiddenWhenUnfocused,
          leafValues,
          afterLeaf,
          shiftPopupVisible,
          afterShiftEnter,
          afterSemicolonEnter,
          letValues,
          afterAutoQuote,
          afterAutoIndent,
          afterBraceBracket,
          afterClosingBracket,
          afterFormat,
          afterScriptFormat,
          afterBracket,
          afterBracketCaret,
          bracketValues,
          packageListValues,
          afterPackageInsert,
          searchOpened,
          packageSearchResults,
          afterPackageSearchInsert,
          searchClosedAfterPackage,
          autoPackageKind,
          autoPackageContext,
          autoPackageResultCodes,
          afterAutoPackageSearchInsert,
          optionResultFound,
          afterOptionSearchInsert,
          afterOptionSearchAfterStatement,
          customExtrasHidden,
          customCompletionValues,
          customCompletionDetails,
          moduleAfterCustomOption,
          globalLetValues,
          globalLetDetails,
          moduleAfterGlobalLet,
          validationWarningsText,
          validationWarningsVisible,
          tallEditorHeight,
          editorNoVerticalScroll,
          editorOverflowY,
          editorResize,
          contextMenuItems,
          conditionSubmenuOpen,
          conditionCandidates,
          conditionDefaultPreview,
          afterConditionApply,
          withDefaultPreview,
          withCustomVisible,
          withPreview,
          afterWithApply,
          letApplyInitiallyDisabled,
          letPreview,
          afterLetApply,
          priorityDefaultPreview,
          levelHiddenByDefault,
          priorityForcePreview,
          levelVisibleForOverride,
          priorityOverridePreview,
          afterPriorityApply,
          afterUndoPriority,
          afterRedoPriority,
          existingPriorityMode,
          enumWidgetOptions,
          enumChoicesValue,
          enumChoicesVisible,
          enumAnnotationPreview,
          enumCardRemoved,
          assignmentCount,
          widgetOptions,
          extraFieldsHiddenForSwitch,
          annotationPreview,
          editorWithAnnotation,
          foldedLabel,
          foldedGridHidden,
          unfoldedBackendLabel,
          assignmentsHeight,
          editorsHeight,
          assignmentsHeightMatchesEditors,
          assignmentsStatic,
          hiddenByPlus,
          countAfterHide,
          commentKeptWhileHidden,
          shownByPlus,
          previewVisible,
          moduleText,
          previewTokens,
          metadataText,
          metadataVisible,
          installVisible,
          installCopy,
          installText,
          installRoutes,
          installOrderedLists,
          nixDownloadFilename: nixDownload?.filename ?? '',
          nixDownloadText,
          bundleFilename: bundleDownload?.filename ?? '',
          bundleTarText,
          countAfterRemove,
          commentRemovedAfterRemove,
        };
      })()`,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) {
      throw new Error(
        result.exceptionDetails.exception?.description ??
          result.exceptionDetails.text ??
          "Patch creator evaluation failed",
      );
    }
    const value = result.result?.value ?? {};
    assert.match(String(value.status), /NixOS options/);
    assert.equal(value.iconMenuVisible, true);
    assert.ok(value.iconOptionCount >= 10);
    assert.equal(value.slugValue, "zed-clock");
    assert.equal(value.categoryFieldAbsent, true);
    assert.deepEqual(value.resolvedModuleAttrs, [
      "nixosModules:default",
      "nixosModules:sops",
      "homeManagerModules:default",
    ]);
    assert.equal(value.nixosImportCount, 1);
    assert.match(
      String(value.moduleWithNixosImport),
      /flake\.modules\.nixos\.zed-clock-backend =[\s\S]*\{\s*imports = \[\s*inputs\.sops-nix\.nixosModules\.default\s*\];\s*options = \{/,
    );
    assert.doesNotMatch(String(value.moduleWithoutNixosImport), /inputs\.sops-nix\.nixosModules\.default/);
    assert.match(
      String(value.moduleWithHomeManagerImport),
      /flake\.modules\.homeManager\.zed-clock-backend =[\s\S]*\{\s*imports = \[\s*inputs\.sops-nix\.homeManagerModules\.default\s*\];\s*options = \{/,
    );
    assert.deepEqual(value.activeModuleToggles, ["homeManagerModules:default"]);
    assert.deepEqual(value.pageTabs, ["details", "configure", "preview", "metadata", "install"]);
    assert.equal(value.configureVisible, true);
    assert.ok(value.assignmentsWidth > 400, `GUI assignments panel should be wide (${value.assignmentsWidth}px)`);
    assert.equal(value.foldedHidden, true);
    assert.equal(value.handleShownWhenFolded, true);
    assert.equal(value.unfoldedVisible, true);
    assert.ok(
      (value.hmValues ?? []).some((name) => name.startsWith("programs.zsh")),
      "Home Manager completion should suggest programs.zsh",
    );
    const envValues = value.envValues ?? [];
    assert.ok(envValues.includes("environment."), "Typing env should complete the top-level environment namespace");
    assert.ok(
      envValues.every((name) => !name.startsWith("environment.") || name === "environment."),
      "Typing env should not list deep environment paths",
    );
    assert.equal(value.autocompleteVisible, true);
    assert.equal(value.autocompleteInViewport, true, "Autocomplete popup should stay inside the viewport");
    assert.equal(value.popupHiddenAfterBlur, true, "Autocomplete popup should hide when the editor loses focus");
    assert.equal(
      value.popupHiddenWhenUnfocused,
      true,
      "Autocomplete popup should not open when its editor is not focused",
    );
    assert.ok(
      (value.envSystemValues ?? []).some((name) => name.startsWith("environment.systemPackages")),
      "Typing environment.s should suggest environment.systemPackages",
    );
    assert.ok(
      (value.nestedValues ?? []).includes("enable"),
      "Nested attrset completion should suggest relative attributes below the current attrset",
    );
    assert.ok(
      !(value.nestedValues ?? []).includes("environment"),
      "Nested attrset completion should not append unrelated local names",
    );
    assert.ok(
      (value.nestedDetails ?? []).some((detail) => detail.includes("services.jellyfin.enable")),
      "Nested attrset completion details should name the full option path",
    );
    assert.deepEqual(
      value.accelerationValues,
      ["enable"],
      "Attrset completion should be limited to children of the current option path",
    );
    assert.ok((value.leafValues ?? []).includes("services.nginx.enable"));
    assert.match(String(value.afterLeaf), /^services\.nginx\.enable = .*;\n$/);
    assert.equal(value.shiftPopupVisible, true);
    assert.match(String(value.afterShiftEnter), /^services\.nginx\.ena\n/);
    assert.equal(value.afterSemicolonEnter, "services.nginx.enable = true;\n");
    assert.ok((value.letValues ?? []).includes("myValue"), "Autocomplete should understand let bindings");
    assert.match(String(value.afterAutoQuote), /^networking\.hostName = "myhost";\n/);
    assert.equal(value.afterAutoIndent, "services.nginx = {\n  ");
    assert.equal(value.afterBraceBracket, "services.nginx = {\n  \n};");
    assert.equal(value.afterClosingBracket, "services.nginx = {};");
    assert.equal(value.afterFormat, "services.nginx = {\n  services.nginx.enable = false;\n};");
    assert.equal(
      value.afterScriptFormat,
      "services.nginx = {\n  services.nginx.enable = false;\n  services.nginx.script = ''\n  echo \"hello; world\"\n  echo ''$HOME\n  echo '''\n  if true; then\n    echo ok\n  fi\n'';\n};",
    );
    assert.equal(value.afterBracket, "environment.systemPackages = with pkgs; [\n  \n];");
    assert.ok(String(value.afterBracket).slice(0, value.afterBracketCaret).endsWith("with pkgs; [\n  "));
    assert.ok((value.bracketValues ?? []).includes("firefox"));
    assert.ok(
      (value.packageListValues ?? []).includes("firefox"),
      "Package list completion should show searched packages",
    );
    assert.equal(value.afterPackageInsert, "environment.systemPackages = with pkgs; [ firefox ];");
    assert.equal(value.searchOpened, true);
    assert.ok((value.packageSearchResults ?? []).includes("pkgs.firefox"));
    assert.equal(value.afterPackageSearchInsert, "pkgs.firefox");
    assert.equal(value.searchClosedAfterPackage, true);
    assert.equal(value.autoPackageKind, "packages");
    assert.match(String(value.autoPackageContext), /inside a package list/);
    assert.ok((value.autoPackageResultCodes ?? []).includes("firefox"));
    assert.equal(
      value.afterAutoPackageSearchInsert,
      "environment.systemPackages = with pkgs; [\n  firefox\n];",
    );
    assert.equal(value.optionResultFound, true);
    assert.match(String(value.afterOptionSearchInsert), /^services\.nginx\.enable = .*;\n$/);
    assert.equal(
      value.afterOptionSearchAfterStatement,
      "programs.firefox.enable = true;\nenvironment.systemPackages = with pkgs; [ ];\n",
    );
    assert.equal(value.customExtrasHidden, true);
    assert.ok(
      (value.customCompletionValues ?? []).includes("config.ojuny.patch.zedClock.greeting"),
      "Configured custom options should appear in autocomplete inside lib.mkIf",
    );
    assert.ok(
      (value.customCompletionDetails ?? []).some((detail) => detail.includes("Custom greeting.")),
      "Custom option autocomplete should include the configured description",
    );
    assert.match(
      String(value.moduleAfterCustomOption),
      /options = \{[\s\S]*ojuny\.patch\.zedClock\.greeting = lib\.mkOption/,
    );
    assert.match(String(value.moduleAfterCustomOption), /type = lib\.types\.str;/);
    assert.match(String(value.moduleAfterCustomOption), /default = "hello";/);
    assert.match(String(value.moduleAfterCustomOption), /description = "Custom greeting\.";/);
    assert.match(
      String(value.moduleAfterCustomOption),
      /config = \{[\s\S]*services\.nginx\.enable = lib\.mkIf config\.ojuny\.patch\.zedClock\.gr/,
    );
    assert.ok(
      (value.globalLetValues ?? []).includes("sharedName"),
      "Global let bindings should be suggested by autocomplete",
    );
    assert.ok(
      (value.globalLetDetails ?? []).some((detail) => detail.includes("global let binding")),
      "Global let completion should describe the binding",
    );
    assert.match(
      String(value.moduleAfterGlobalLet),
      /let\n  sharedName = "shared-value";\nin\n\n\{/,
    );
    assert.equal(value.validationWarningsVisible, true);
    assert.match(String(value.validationWarningsText), /expects a boolean \(true or false\); got "yes"\./);
    assert.match(String(value.validationWarningsText), /expects one of .*got "bogus"\./);
    assert.ok(value.tallEditorHeight > 600);
    assert.equal(value.editorNoVerticalScroll, true);
    assert.equal(value.editorOverflowY, "hidden");
    assert.equal(value.editorResize, "none");
    assert.deepEqual(value.contextMenuItems, [
      "Condition (lib.mkIf)...",
      "With scope...",
      "Let ... in bindings...",
      "Priority...",
    ]);
    assert.equal(value.conditionSubmenuOpen, true);
    assert.ok((value.conditionCandidates ?? []).includes("config.ojuny.patch.zedClock.enable"));
    assert.equal(
      value.conditionDefaultPreview,
      "lib.mkIf (config.ojuny.patch.zedClock.enable) (true)",
    );
    assert.equal(
      value.afterConditionApply,
      "services.nginx.enable = lib.mkIf (config.ojuny.patch.zedClock.enable) (true);",
    );
    assert.equal(value.withDefaultPreview, "with pkgs; (true)");
    assert.equal(value.withCustomVisible, true);
    assert.equal(value.withPreview, "with pkgs; (true)");
    assert.equal(value.afterWithApply, "services.nginx.enable = with pkgs; (true);");
    assert.equal(value.letApplyInitiallyDisabled, true);
    assert.equal(value.letPreview, 'let\n  choice = "yes";\nin (true)');
    assert.equal(value.afterLetApply, 'services.nginx.enable = let\n  choice = "yes";\nin (true);');
    assert.equal(value.priorityDefaultPreview, "lib.mkDefault (true)");
    assert.equal(value.levelHiddenByDefault, true);
    assert.equal(value.priorityForcePreview, "lib.mkForce (true)");
    assert.equal(value.levelVisibleForOverride, true);
    assert.equal(value.priorityOverridePreview, "lib.mkOverride 200 (true)");
    assert.equal(value.afterPriorityApply, "services.nginx.enable = lib.mkOverride 200 (true);");
    assert.equal(value.afterUndoPriority, "services.nginx.enable = true;");
    assert.equal(value.afterRedoPriority, "services.nginx.enable = lib.mkOverride 200 (true);");
    assert.equal(value.existingPriorityMode, "default");
    assert.ok((value.enumWidgetOptions ?? []).includes("dropdown"));
    assert.ok((value.enumWidgetOptions ?? []).includes("radio"));
    assert.match(String(value.enumChoicesValue), /none, amf/);
    assert.match(String(value.enumChoicesValue), /rkmpp/);
    assert.equal(value.enumChoicesVisible, true);
    assert.match(
      String(value.enumAnnotationPreview),
      /choices = \[ "none" "amf" "qsv" "nvenc" "v4l2m2m" "vaapi" "rkmpp" \]/,
    );
    assert.equal(value.enumCardRemoved, true);
    assert.equal(value.assignmentCount, "1");
    assert.deepEqual(value.widgetOptions, ["switch", "secureboot"]);
    assert.equal(
      value.extraFieldsHiddenForSwitch,
      true,
      "Switch widgets should not show choices, numeric, placeholder, or rows fields",
    );
    assert.equal(
      value.annotationPreview,
      '# @option widget = "switch"; label = "Enable Nginx"; group = "Web"; visibleWhen.path = "ojuny.patch.zedClock.enable"; visibleWhen.equals = true; description = "Enable Nginx.";',
    );
    assert.ok(String(value.editorWithAnnotation).includes(String(value.annotationPreview)));
    assert.equal(value.foldedLabel, "Enable Nginx");
    assert.equal(value.foldedGridHidden, true);
    assert.equal(value.unfoldedBackendLabel, "NixOS");
    assert.equal(
      value.assignmentsHeightMatchesEditors,
      true,
      `assignments ${value.assignmentsHeight}px vs editors ${value.editorsHeight}px`,
    );
    assert.equal(value.assignmentsStatic, true);
    assert.equal(value.hiddenByPlus, true);
    assert.equal(value.countAfterHide, "1");
    assert.equal(value.commentKeptWhileHidden, true);
    assert.equal(value.shownByPlus, true);
    const moduleText = String(value.moduleText);
    assert.match(moduleText, /options = \{[\s\S]*ojuny\.patch\.zedClock\.greeting = lib\.mkOption/);
    assert.match(moduleText, /config = \{[\s\S]*services\.nginx\.enable = true;/);
    assert.match(moduleText, /let\n  sharedName = "shared-value";\nin\n\n\{/);
    assert.match(moduleText, /icon = "utilities-terminal-symbolic";/);
    assert.match(moduleText, /category = "Patches";/);
    assert.match(moduleText, /flake\.modules\.nixos\.patch-zed-clock/);
    assert.match(moduleText, /flake\.modules\.nixos\.zed-clock-backend/);
    assert.match(moduleText, /flake\.modules\.homeManager\.zed-clock-backend/);
    assert.match(moduleText, /# @inputs name = "sops-nix"; url = "github:Mic92\/sops-nix";/);
    assert.match(moduleText, /\(self\.modules\.nixos\.zed-clock-backend args\)/);
    assert.match(moduleText, /self\.modules\.homeManager\.zed-clock-backend/);
    assert.match(moduleText, /ojuny\.patch\.zedClock\.enable = false;/);
    assert.match(
      moduleText,
      /flake\.modules\.homeManager\.zed-clock-backend =[\s\S]*\{\s*imports = \[\s*inputs\.sops-nix\.homeManagerModules\.default\s*\];\s*options = \{/,
    );
    assert.match(moduleText, /# @option widget = "switch"; label = "Enable Nginx"/);
    assert.match(moduleText, /services\.nginx\.enable = true;/);
    assert.match(moduleText, /config\.ojuny\.patches or true/);
    assert.equal(value.previewVisible, true);
    assert.ok(value.previewTokens > 0);
    assert.equal(value.metadataVisible, true);
    assert.match(String(value.metadataText), /id: patch-zed-clock/);
    assert.match(String(value.metadataText), /inputs: sops-nix/);
    assert.match(String(value.metadataText), /services\.nginx\.enable/);
    assert.equal(value.installVisible, true);
    assert.ok(value.installCopy >= 6);
    assert.match(String(value.installText), /Option 1: Copy the \.nix file directly/);
    assert.match(String(value.installText), /loses redistributability/);
    assert.match(String(value.installText), /Option 2: Use a patch repository/);
    assert.match(String(value.installText), /Create a patch repository/);
    assert.match(String(value.installText), /modules\/patches\/patch-zed-clock\.nix/);
    assert.equal(value.installRoutes.length, 2);
    assert.equal(value.installRoutes[0].title, "Option 1: Copy the .nix file directly");
    assert.equal(value.installRoutes[1].title, "Option 2: Use a patch repository");
    assert.match(String(value.installRoutes[0].text), /git add modules\/patches\/patch-zed-clock\.nix/);
    assert.doesNotMatch(String(value.installRoutes[0].text), /ojuny-patches repo add/);
    assert.match(String(value.installRoutes[1].text), /Create a patch repository/);
    assert.match(String(value.installRoutes[1].text), /ojuny-patches repo add <repository-url>/);
    assert.match(String(value.installRoutes[1].text), /ojuny-patches install patch-zed-clock/);
    assert.doesNotMatch(String(value.installRoutes[1].text), /git add modules\/patches\/patch-zed-clock\.nix/);
    assert.ok(value.installRoutes.every((route) => String(route.text).includes("Enable and rebuild")));
    assert.equal(value.installOrderedLists.length, 2);
    assert.ok(value.installOrderedLists.every((list) => list.start === 1 && list.items >= 2));
    assert.equal(value.nixDownloadFilename, "patch-zed-clock.nix");
    assert.equal(value.nixDownloadText, moduleText);
    assert.match(String(value.bundleFilename), /^patch-zed-clock\.tar(\.gz)?$/);
    assert.match(String(value.bundleTarText), /modules\/patches\/patch-zed-clock\.nix/);
    assert.match(String(value.bundleTarText), /patch-zed-clock\/metadata\.md/);
    assert.match(String(value.bundleTarText), /flake\.modules\.nixos\.patch-zed-clock/);
    assert.match(String(value.bundleTarText), /id: patch-zed-clock/);
    assert.equal(value.countAfterRemove, "0");
    assert.equal(value.commentRemovedAfterRemove, true);

    const reloadAndWait = async () => {
      const loaded = new Promise((resolve) => cdp.on("Page.loadEventFired", resolve));
      await cdp.send("Page.reload", { ignoreCache: true });
      await loaded;
    };
    const evaluateOnPage = async (expression) => {
      const evaluated = await cdp.send("Runtime.evaluate", {
        expression,
        awaitPromise: true,
        returnByValue: true,
      });
      if (evaluated.exceptionDetails) {
        throw new Error(evaluated.exceptionDetails.text ?? "Patch creator evaluation failed");
      }
      return evaluated.result?.value ?? {};
    };

    await new Promise((resolve) => setTimeout(resolve, 250));
    await reloadAndWait();
    const restored = await evaluateOnPage(`(async () => {
      const wait = async (fn, timeout = 5000) => {
        const start = Date.now();
        while (Date.now() - start < timeout) {
          const value = fn();
          if (value) return value;
          await new Promise((resolve) => setTimeout(resolve, 25));
        }
        return null;
      };
      const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      await wait(() => document.querySelector('[data-options-status]')?.dataset.state === 'ok');
      const inputRows = Array.from(document.querySelectorAll('.ojuny-pc-input-row'));
      const sopsRow = inputRows.find((row) => row.querySelector('[data-input-field="name"]')?.value === 'sops-nix');
      const restoredCustomCard = document.querySelector('[data-custom-option-list="nixos"] .ojuny-pc-custom-option');
      const restoredGlobalLet = document.querySelector('[data-global-let-list] .ojuny-pc-global-let-row');
      const restoredSnapshot = {
        name: document.querySelector('[data-field="name"]').value,
        slug: document.querySelector('[data-field="slug"]').value,
        inputName: sopsRow?.querySelector('[data-input-field="name"]')?.value ?? '',
        inputUrl: sopsRow?.querySelector('[data-input-field="url"]')?.value ?? '',
        selectedModuleToggles: Array.from(document.querySelectorAll('.ojuny-pc-module-toggle.is-active')).map((button) => button.dataset.moduleGroup + ':' + button.dataset.moduleAttr),
        modulePreview: document.querySelector('[data-preview-code="module"]').textContent,
        nixos: document.querySelector('[data-logic="nixos"]').value,
        assignmentCount: document.querySelector('[data-assignment-count]').textContent,
        activeTab: document.querySelector('[data-page-tab].is-active')?.dataset.pageTab ?? '',
        installVisible: !document.getElementById('ojuny-pc-panel-install').hidden,
        customOptionKey: restoredCustomCard?.querySelector('[data-custom-option-field="key"]')?.value ?? '',
        customOptionType: restoredCustomCard?.querySelector('[data-custom-option-field="type"]')?.value ?? '',
        globalLetName: restoredGlobalLet?.querySelector('[data-global-let-field="name"]')?.value ?? '',
        globalLetValue: restoredGlobalLet?.querySelector('[data-global-let-field="value"]')?.value ?? '',
      };

      const fixtureModule = [
        '/*',
        '  @menu',
        '  displayname = "Demo Tools";',
        '  icon = "web-browser-symbolic";',
        '  order = 77;',
        '  description = "Demo tools menu description";',
        '  category = "Patches";',
        '  systems = [ "all" ];',
        '*/',
        '',
        '# @inputs name = "demo-input"; url = "github:example/demo";',
        '',
        '{ self, inputs, ... }:',
        '',
        'let',
        '  sharedDemoUrl = "https://demo.example";',
        '  demoAlias = inputs.demo-input.homeManagerModules.default;',
        'in',
        '',
        '{',
        '  flake.modules.nixos.patch-demo-tools =',
        '    { config, lib, ... }:',
        '    {',
        '      options.ojuny.patch.demo-tools.enable = lib.mkEnableOption "demo tools";',
        '      # @option widget = "switch"; label = "Demo Tools patch"; group = "Patches"; description = "Enable demo tools.";',
        '      config.ojuny.patch.demo-tools.enable = false;',
        '      imports = [ self.modules.nixos.demo-tools-backend ];',
        '    };',
        '',
        '  flake.modules.nixos.demo-tools-backend =',
        '    { config, lib, pkgs, ... }:',
        '    let',
        '      cfg = config.ojuny.patch.demo-tools;',
        '    in',
        '    {',
        '      imports = [',
        '        inputs.demo-input.nixosModules.default',
        '        demoAlias',
        '      ];',
        '      options.ojuny.patch.demo-tools = {',
        '        importedFlag = lib.mkOption {',
        '          type = lib.types.bool;',
        '          default = true;',
        '          description = "Imported option.";',
        '        };',
        '      };',
        '      config = lib.mkIf cfg.enable {',
        '        # @option widget = "switch"; label = "Demo service"; group = "Demo"; description = "Enable demo service.";',
        '        services.demo.enable = true;',
        '        # @option widget = "table-attrset"; label = "Rows"; group = "Demo"; description = "Rows.";',
        '        services.demo.rows = { };',
        '        # @option widget = "future-widget"; label = "Legacy"; group = "Demo"; description = "Legacy widget.";',
        '        services.demo.legacy = false;',
        "        services.demo.script = ''",
        '          echo "hello; world"',
        "          echo ''$HOME",
        "          if true; then",
        '            echo ok',
        "          fi",
        "        '';",
        '      };',
        '    };',
        '',
        '  flake.modules.homeManager.demo-tools-backend =',
        '    { config, lib, pkgs, osConfig ? { }, ... }:',
        '    {',
        '      programs.demo.enable = true;',
        '    };',
        '}',
      ].join('\\n');
      const fixtureMetadata = [
        'name: Demo Tools',
        'id: patch-demo-tools',
        'tags: demo, tools',
        'description: A demo patch imported from a repository for testing.',
        'dependencies: patch-base-input',
        'inputs: demo-input',
        'version: 3',
        '',
        '# Demo Tools',
        '',
        'Imported fixture body.',
      ].join('\\n');
      const originalFetch = window.fetch;
      const requestedUrls = [];
      window.fetch = async (input, init) => {
        const url = typeof input === 'string' ? input : input instanceof Request ? input.url : String(input);
        if (url.includes('raw.githubusercontent.com/example/demo-tools')) {
          requestedUrls.push(url);
          const body = url.endsWith('patch-demo-tools.nix')
            ? fixtureModule
            : url.endsWith('metadata.md')
              ? fixtureMetadata
              : '';
          if (!body) return new Response('Not found', { status: 404 });
          return new Response(body, { status: 200, headers: { 'content-type': 'text/plain' } });
        }
        return originalFetch(input, init);
      };
      document.querySelector('[data-page-tab="details"]').click();
      await sleep(40);
      const importUrl = document.querySelector('[data-import-url]');
      importUrl.value = 'https://github.com/example/demo-tools';
      importUrl.dispatchEvent(new Event('input', { bubbles: true }));
      const importId = document.querySelector('[data-import-id]');
      importId.value = 'patch-demo-tools';
      importId.dispatchEvent(new Event('input', { bubbles: true }));
      document.querySelector('[data-import-run]').click();
      await wait(() => {
        const state = document.querySelector('[data-import-status]').dataset.state;
        return state === 'ok' || state === 'error';
      });
      await sleep(20);
      const importStatus = document.querySelector('[data-import-status]').textContent;
      const importState = document.querySelector('[data-import-status]').dataset.state;
      window.fetch = originalFetch;
      const importedOptionsCard = document.querySelector('[data-custom-option-list="nixos"] .ojuny-pc-custom-option');
      const importedNixosCode = document.querySelector('[data-logic="nixos"]').value;
      const importPreludePanel = document.querySelector('[data-prelude-panel="nixos"]');
      const assignmentCards = Array.from(document.querySelectorAll('.ojuny-pc-assignment'));
      const importedSnapshot = {
        name: document.querySelector('[data-field="name"]').value,
        slug: document.querySelector('[data-field="slug"]').value,
        description: document.querySelector('[data-field="description"]').value,
        tags: document.querySelector('[data-field="tags"]').value,
        version: document.querySelector('[data-field="version"]').value,
        dependencies: document.querySelector('[data-field="dependencies"]').value,
        icon: document.querySelector('[data-field="icon"]').value,
        iconLabel: document.querySelector('[data-icon-name]').textContent,
        menuOrder: document.querySelector('[data-field="menuOrder"]').value,
        enableLabel: document.querySelector('[data-field="enableLabel"]').value,
        enableGroup: document.querySelector('[data-field="enableGroup"]').value,
        enableDescription: document.querySelector('[data-field="enableDescription"]').value,
        inputRows: Array.from(document.querySelectorAll('.ojuny-pc-input-row')).map((row) => ({
          name: row.querySelector('[data-input-field="name"]')?.value ?? '',
          url: row.querySelector('[data-input-field="url"]')?.value ?? '',
        })),
        nixos: importedNixosCode,
        homeManager: document.querySelector('[data-logic="homeManager"]').value,
        preludeFieldVisible: Boolean(importPreludePanel) && !importPreludePanel.hidden,
        preludeValue: document.querySelector('[data-prelude-editor="nixos"]').value,
        preludeSeparate: Boolean(document.querySelector('[data-prelude-panel="homeManager"]')),
        preludeGutterLines: document.querySelectorAll('[data-prelude-gutter="nixos"] .ojuny-pc-gutter-line').length,
        preludeHighlighted: /ojuny-pc-tok-/.test(document.querySelector('[data-prelude-highlight="nixos"]').innerHTML),
        importedOption: {
          count: document.querySelectorAll('[data-custom-option-list="nixos"] .ojuny-pc-custom-option').length,
          key: importedOptionsCard?.querySelector('[data-custom-option-field="key"]')?.value ?? '',
          type: importedOptionsCard?.querySelector('[data-custom-option-field="type"]')?.value ?? '',
          defaultValue: importedOptionsCard?.querySelector('[data-custom-option-field="defaultValue"]')?.value ?? '',
          description: importedOptionsCard?.querySelector('[data-custom-option-field="description"]')?.value ?? '',
        },
        optionPanelSeparate: Boolean(document.querySelector('[data-options-panel="nixos"]')) && Boolean(document.querySelector('[data-module-editor="nixos"]')),
        globalLetRows: Array.from(document.querySelectorAll('[data-global-let-list] .ojuny-pc-global-let-row')).map((row) => ({
          name: row.querySelector('[data-global-let-field="name"]')?.value ?? '',
          value: row.querySelector('[data-global-let-field="value"]')?.value ?? '',
        })),
        selectedModuleToggles: Array.from(document.querySelectorAll('.ojuny-pc-module-toggle.is-active')).map((button) => button.dataset.moduleGroup + ':' + button.dataset.moduleAttr),
        assignmentCount: document.querySelector('[data-assignment-count]').textContent,
        assignmentPaths: Array.from(document.querySelectorAll('.ojuny-pc-assignment-head code')).map((code) => code.textContent),
        allFolded: assignmentCards.every((card) => card.classList.contains('is-folded')),
        foldedLabels: assignmentCards.map((card) => card.querySelector('.ojuny-pc-assignment-backend')?.textContent ?? ''),
        unknownWarning: assignmentCards.map((card) => card.querySelector('[data-annotation-warning]')).find((warning) => warning && !warning.hidden)?.textContent ?? '',
        annotationPath: document.querySelector('.ojuny-pc-assignment-head code')?.textContent ?? '',
        annotationPreview: document.querySelector('[data-annotation-preview]')?.textContent ?? '',
        moduleText: document.querySelector('[data-preview-code="module"]').textContent,
        metadataText: document.querySelector('[data-preview-code="metadata"]').textContent,
        importFields: {
          url: document.querySelector('[data-import-url]').value,
          id: document.querySelector('[data-import-id]').value,
        },
        requestedUrls,
      };

      document.querySelector('[data-page-tab="configure"]').click();
      await sleep(60);
      const nixosEditor = document.querySelector('[data-logic="nixos"]');
      nixosEditor.focus();
      nixosEditor.value = 'services.demo.extra = lib.mkIf config.ojuny.patch.demoTools.import';
      nixosEditor.setSelectionRange(nixosEditor.value.length, nixosEditor.value.length);
      nixosEditor.dispatchEvent(new Event('input', { bubbles: true }));
      const importedCompletionValues = Array.from(document.querySelectorAll('[data-suggest="nixos"] .ojuny-pc-suggest-value')).map((node) => node.textContent);
      nixosEditor.value = 'services.demo.extra = sharedDem';
      nixosEditor.setSelectionRange(nixosEditor.value.length, nixosEditor.value.length);
      nixosEditor.dispatchEvent(new Event('input', { bubbles: true }));
      const importedGlobalCompletionValues = Array.from(document.querySelectorAll('[data-suggest="nixos"] .ojuny-pc-suggest-value')).map((node) => node.textContent);
      nixosEditor.value = 'services.demo.extra = cf';
      nixosEditor.setSelectionRange(nixosEditor.value.length, nixosEditor.value.length);
      nixosEditor.dispatchEvent(new Event('input', { bubbles: true }));
      const importedPreludeCompletionValues = Array.from(document.querySelectorAll('[data-suggest="nixos"] .ojuny-pc-suggest-value')).map((node) => node.textContent);
      nixosEditor.value = importedNixosCode;
      nixosEditor.dispatchEvent(new Event('input', { bubbles: true }));

      const preludeEditor = document.querySelector('[data-prelude-editor="nixos"]');
      const preludePopup = document.querySelector('[data-prelude-suggest="nixos"]');
      const originalPreludeValue = preludeEditor.value;
      preludeEditor.focus();
      preludeEditor.value = 'cfg = config.ojuny.patch.demoTools.imported';
      preludeEditor.setSelectionRange(preludeEditor.value.length, preludeEditor.value.length);
      preludeEditor.dispatchEvent(new Event('input', { bubbles: true }));
      const preludeSuggestions = Array.from(preludePopup.querySelectorAll('.ojuny-pc-suggest-value')).map((node) => node.textContent);
      preludeEditor.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
      const preludeAfterApply = preludeEditor.value;
      preludeEditor.value = 'bar';
      preludeEditor.setSelectionRange(3, 3);
      preludeEditor.dispatchEvent(new Event('input', { bubbles: true }));
      const preludeLhsPopupHidden = preludePopup.hidden;
      preludeEditor.value = 'cfg = config.ojuny.patch.demoTools.importedFlag;';
      preludeEditor.setSelectionRange(preludeEditor.value.length, preludeEditor.value.length);
      preludeEditor.dispatchEvent(new Event('input', { bubbles: true }));
      preludeEditor.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
      const preludeAfterSemicolonEnter = preludeEditor.value;
      preludeEditor.value = 'foo = ';
      preludeEditor.setSelectionRange(preludeEditor.value.length, preludeEditor.value.length);
      preludeEditor.dispatchEvent(new Event('input', { bubbles: true }));
      preludeEditor.dispatchEvent(new KeyboardEvent('keydown', { key: '{', bubbles: true, cancelable: true }));
      const preludeAfterBracket = preludeEditor.value;
      preludeEditor.value = originalPreludeValue;
      preludeEditor.dispatchEvent(new Event('input', { bubbles: true }));
      const firstCard = assignmentCards[0];
      const firstFoldButton = firstCard.querySelector('[data-annotation-fold]');
      firstFoldButton.click();
      await sleep(80);
      const visualOrderAfterExpand = Array.from(document.querySelectorAll('.ojuny-pc-assignment'))
        .slice()
        .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)
        .map((card) => card.querySelector('.ojuny-pc-assignment-head code')?.textContent ?? '');
      firstFoldButton.click();
      const customHomeManagerCard = (() => {
        document.querySelector('[data-add-custom-option="homeManager"]').click();
        return document.querySelector('[data-custom-option-list="homeManager"] .ojuny-pc-custom-option');
      })();
      const hmKeyInput = customHomeManagerCard.querySelector('[data-custom-option-field="key"]');
      hmKeyInput.value = 'hmFlag';
      hmKeyInput.dispatchEvent(new Event('input', { bubbles: true }));
      const hmDescInput = customHomeManagerCard.querySelector('[data-custom-option-field="description"]');
      hmDescInput.value = 'Home Manager flag.';
      hmDescInput.dispatchEvent(new Event('input', { bubbles: true }));
      const moduleAfterConfiglessOption = document.querySelector('[data-preview-code="module"]').textContent;
      await sleep(250);
      return {
        restoredSnapshot,
        importStatus,
        importState,
        importedSnapshot,
        importedCompletionValues,
        importedGlobalCompletionValues,
        importedPreludeCompletionValues,
        preludeSuggestions,
        preludeAfterApply,
        preludeLhsPopupHidden,
        preludeAfterSemicolonEnter,
        preludeAfterBracket,
        visualOrderAfterExpand,
        moduleAfterConfiglessOption,
      };
    })()`);

    assert.equal(restored.restoredSnapshot.name, "Zed Clock");
    assert.equal(restored.restoredSnapshot.slug, "zed-clock");
    assert.equal(restored.restoredSnapshot.inputName, "sops-nix");
    assert.equal(restored.restoredSnapshot.inputUrl, "github:Mic92/sops-nix");
    assert.deepEqual(restored.restoredSnapshot.selectedModuleToggles, ["homeManagerModules:default"]);
    assert.match(
      String(restored.restoredSnapshot.modulePreview),
      /flake\.modules\.homeManager\.zed-clock-backend =[\s\S]*inputs\.sops-nix\.homeManagerModules\.default/,
    );
    assert.match(restored.restoredSnapshot.nixos, /services\.nginx\.enable = true;/);
    assert.equal(restored.restoredSnapshot.assignmentCount, "0");
    assert.equal(restored.restoredSnapshot.activeTab, "install");
    assert.equal(restored.restoredSnapshot.installVisible, true);
    assert.equal(restored.restoredSnapshot.customOptionKey, "greeting");
    assert.equal(restored.restoredSnapshot.customOptionType, "lib.types.str");
    assert.equal(restored.restoredSnapshot.globalLetName, "sharedName");
    assert.equal(restored.restoredSnapshot.globalLetValue, '"shared-value"');

    assert.equal(restored.importState, "ok", String(restored.importStatus));
    assert.match(restored.importStatus, /Imported patch-demo-tools as a base/);
    assert.match(restored.importStatus, /Unknown widget type "future-widget"/);
    const imported = restored.importedSnapshot;
    assert.equal(imported.name, "Demo Tools");
    assert.equal(imported.slug, "demo-tools");
    assert.equal(imported.description, "A demo patch imported from a repository for testing.");
    assert.equal(imported.tags, "demo, tools");
    assert.equal(imported.version, "3");
    assert.equal(imported.dependencies, "patch-base-input");
    assert.equal(imported.icon, "web-browser-symbolic");
    assert.equal(imported.iconLabel, "web-browser-symbolic");
    assert.equal(imported.menuOrder, "77");
    assert.equal(imported.enableLabel, "Demo Tools patch");
    assert.equal(imported.enableGroup, "Patches");
    assert.equal(imported.enableDescription, "Enable demo tools.");
    assert.deepEqual(
      imported.inputRows.map((row) => ({ name: row.name, url: row.url })),
      [{ name: "demo-input", url: "github:example/demo" }],
    );
    assert.match(imported.nixos, /^lib\.mkIf cfg\.enable \{/);
    assert.doesNotMatch(imported.nixos, /ojuny\.patch\.demo-tools/);
    assert.match(imported.nixos, /services\.demo\.enable = true;/);
    assert.match(imported.nixos, /services\.demo\.rows = \{ \};/);
    assert.match(imported.nixos, /services\.demo\.legacy = false;/);
    assert.match(imported.nixos, /services\.demo\.script = ''/);
    assert.match(imported.nixos, /echo "hello; world"/);
    assert.match(imported.nixos, /echo ''\$HOME/);
    assert.match(imported.nixos, /if true; then/);
    assert.match(imported.homeManager, /programs\.demo\.enable = true;/);
    assert.equal(imported.preludeFieldVisible, true);
    assert.equal(imported.preludeSeparate, true);
    assert.match(imported.preludeValue, /cfg = config\.ojuny\.patch\.demoTools;/);
    assert.ok(imported.preludeGutterLines >= 1);
    assert.equal(imported.preludeHighlighted, true);
    assert.equal(imported.importedOption.count, 1);
    assert.equal(imported.importedOption.key, "importedFlag");
    assert.equal(imported.importedOption.type, "lib.types.bool");
    assert.equal(imported.importedOption.defaultValue, "true");
    assert.equal(imported.importedOption.description, "Imported option.");
    assert.equal(imported.optionPanelSeparate, true);
    assert.deepEqual(imported.globalLetRows, [
      { name: "sharedDemoUrl", value: '"https://demo.example"' },
      { name: "demoAlias", value: "inputs.demo-input.homeManagerModules.default" },
    ]);
    assert.deepEqual(imported.selectedModuleToggles, ["nixosModules:default"]);
    assert.match(
      imported.moduleText,
      /flake\.modules\.nixos\.demo-tools-backend =[\s\S]*\{\s*imports = \[\s*demoAlias\s+inputs\.demo-input\.nixosModules\.default\s*\];\s*options = \{/,
    );
    assert.equal(imported.assignmentCount, "3");
    assert.deepEqual(imported.assignmentPaths, [
      "services.demo.enable",
      "services.demo.rows",
      "services.demo.legacy",
    ]);
    assert.equal(imported.allFolded, true);
    assert.deepEqual(imported.foldedLabels, ["Demo service", "Rows", "Legacy"]);
    assert.match(imported.unknownWarning, /Warning: unknown widget type "future-widget"\./);
    assert.equal(imported.annotationPath, "services.demo.enable");
    assert.match(imported.annotationPreview, /widget = "switch"; label = "Demo service"/);
    assert.match(imported.moduleText, /flake\.modules\.nixos\.demo-tools-backend =/);
    assert.match(imported.moduleText, /flake\.modules\.homeManager\.demo-tools-backend =/);
    assert.match(imported.moduleText, /ojuny\.patch\.demoTools\.enable = false;/);
    assert.match(imported.moduleText, /# @inputs name = "demo-input"; url = "github:example\/demo";/);
    assert.match(imported.moduleText, /services\.demo\.enable = true;/);
    assert.match(imported.moduleText, /# @option widget = "switch"; label = "Demo service"/);
    assert.match(imported.moduleText, /# @option widget = "table-attrset"/);
    assert.match(imported.moduleText, /# @option widget = "future-widget"/);
    assert.match(imported.moduleText, /services\.demo\.script = ''/);
    assert.match(imported.moduleText, /echo ''\$HOME/);
    assert.match(imported.moduleText, /if true; then/);
    assert.match(imported.moduleText, /let\s+sharedDemoUrl = "https:\/\/demo\.example";/);
    assert.match(imported.moduleText, /let\s+cfg = config\.ojuny\.patch\.demoTools;/);
    assert.match(imported.moduleText, /options = \{[\s\S]*ojuny\.patch\.demoTools\.importedFlag = lib\.mkOption/);
    assert.match(imported.moduleText, /config = lib\.mkIf cfg\.enable \{/);
    assert.match(imported.metadataText, /name: Demo Tools/);
    assert.match(imported.metadataText, /id: patch-demo-tools/);
    assert.match(imported.metadataText, /inputs: demo-input/);
    assert.match(imported.metadataText, /version: 3/);
    assert.ok(
      (restored.importedCompletionValues ?? []).includes("config.ojuny.patch.demoTools.importedFlag"),
      "Imported custom options should be known to autocomplete",
    );
    assert.ok(
      (restored.importedGlobalCompletionValues ?? []).includes("sharedDemoUrl"),
      "Imported global let bindings should be known to autocomplete",
    );
    assert.ok(
      (restored.importedPreludeCompletionValues ?? []).includes("cfg"),
      "Backend shared let bindings should be known to autocomplete",
    );
    assert.ok(
      (restored.preludeSuggestions ?? []).includes("config.ojuny.patch.demoTools.importedFlag"),
      "Autocomplete should work in shared let binding values after =",
    );
    assert.equal(
      restored.preludeAfterApply,
      "cfg = config.ojuny.patch.demoTools.importedFlag",
    );
    assert.equal(restored.preludeLhsPopupHidden, true);
    assert.equal(
      restored.preludeAfterSemicolonEnter,
      "cfg = config.ojuny.patch.demoTools.importedFlag;\n",
    );
    assert.equal(restored.preludeAfterBracket, "foo = {\n  \n};");
    assert.deepEqual(restored.visualOrderAfterExpand, [
      "services.demo.enable",
      "services.demo.rows",
      "services.demo.legacy",
    ]);
    assert.match(
      restored.moduleAfterConfiglessOption,
      /flake\.modules\.homeManager\.demo-tools-backend =[\s\S]*options = \{[\s\S]*ojuny\.patch\.demoTools\.hmFlag = lib\.mkOption/,
    );
    assert.match(
      restored.moduleAfterConfiglessOption,
      /flake\.modules\.homeManager\.demo-tools-backend =[\s\S]*config = \{[\s\S]*programs\.demo\.enable = true;/,
    );
    assert.ok(
      imported.requestedUrls.some((url) =>
        url.includes("raw.githubusercontent.com/example/demo-tools/HEAD/modules/patches/patch-demo-tools.nix"),
      ),
    );
    assert.ok(
      imported.requestedUrls.some((url) =>
        url.includes("raw.githubusercontent.com/example/demo-tools/HEAD/patch-demo-tools/metadata.md"),
      ),
    );

    await reloadAndWait();
    const afterImport = await evaluateOnPage(`(async () => {
      const wait = async (fn, timeout = 5000) => {
        const start = Date.now();
        while (Date.now() - start < timeout) {
          const value = fn();
          if (value) return value;
          await new Promise((resolve) => setTimeout(resolve, 25));
        }
        return null;
      };
      const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
      await wait(() => document.querySelector('[data-options-status]')?.dataset.state === 'ok');
      const persistedSnapshot = {
        name: document.querySelector('[data-field="name"]').value,
        slug: document.querySelector('[data-field="slug"]').value,
        icon: document.querySelector('[data-field="icon"]').value,
        inputRows: Array.from(document.querySelectorAll('.ojuny-pc-input-row')).map((row) => ({
          name: row.querySelector('[data-input-field="name"]')?.value ?? '',
          url: row.querySelector('[data-input-field="url"]')?.value ?? '',
        })),
        selectedModuleToggles: Array.from(document.querySelectorAll('.ojuny-pc-module-toggle.is-active')).map((button) => button.dataset.moduleGroup + ':' + button.dataset.moduleAttr),
        nixos: document.querySelector('[data-logic="nixos"]').value,
        homeManager: document.querySelector('[data-logic="homeManager"]').value,
        assignmentCount: document.querySelector('[data-assignment-count]').textContent,
        annotationPath: document.querySelector('.ojuny-pc-assignment-head code')?.textContent ?? '',
        annotationPreview: document.querySelector('[data-annotation-preview]')?.textContent ?? '',
        moduleText: document.querySelector('[data-preview-code="module"]').textContent,
        activeTab: document.querySelector('[data-page-tab].is-active')?.dataset.pageTab ?? '',
        customOptionCounts: {
          nixos: document.querySelectorAll('[data-custom-option-list="nixos"] .ojuny-pc-custom-option').length,
          homeManager: document.querySelectorAll('[data-custom-option-list="homeManager"] .ojuny-pc-custom-option').length,
        },
        preludeValue: document.querySelector('[data-prelude-editor="nixos"]').value,
      };
      window.confirm = () => true;
      document.querySelector('[data-clear]').click();
      await sleep(30);
      const clearedSnapshot = {
        name: document.querySelector('[data-field="name"]').value,
        slug: document.querySelector('[data-field="slug"]').value,
        description: document.querySelector('[data-field="description"]').value,
        tags: document.querySelector('[data-field="tags"]').value,
        version: document.querySelector('[data-field="version"]').value,
        dependencies: document.querySelector('[data-field="dependencies"]').value,
        icon: document.querySelector('[data-field="icon"]').value,
        menuOrder: document.querySelector('[data-field="menuOrder"]').value,
        enableLabel: document.querySelector('[data-field="enableLabel"]').value,
        enableGroup: document.querySelector('[data-field="enableGroup"]').value,
        enableDescription: document.querySelector('[data-field="enableDescription"]').value,
        inputRows: Array.from(document.querySelectorAll('.ojuny-pc-input-row')).map((row) => ({
          name: row.querySelector('[data-input-field="name"]')?.value ?? '',
          url: row.querySelector('[data-input-field="url"]')?.value ?? '',
        })),
        nixos: document.querySelector('[data-logic="nixos"]').value,
        homeManager: document.querySelector('[data-logic="homeManager"]').value,
        assignmentCount: document.querySelector('[data-assignment-count]').textContent,
        annotationCount: document.querySelectorAll('.ojuny-pc-assignment').length,
        activeTab: document.querySelector('[data-page-tab].is-active')?.dataset.pageTab ?? '',
        importUrl: document.querySelector('[data-import-url]').value,
        importId: document.querySelector('[data-import-id]').value,
        importStatus: document.querySelector('[data-import-status]').textContent,
        stored: window.localStorage.getItem('ojuny.patch-creator.state.v1'),
        customOptionCounts: {
          nixos: document.querySelectorAll('[data-custom-option-list="nixos"] .ojuny-pc-custom-option').length,
          homeManager: document.querySelectorAll('[data-custom-option-list="homeManager"] .ojuny-pc-custom-option').length,
        },
        globalLetCount: document.querySelectorAll('[data-global-let-list] .ojuny-pc-global-let-row').length,
        preludeValuesEmpty: Array.from(document.querySelectorAll('[data-prelude-editor]')).every((editor) => editor.value === ''),
      };
      return { persistedSnapshot, clearedSnapshot };
    })()`);

    assert.equal(afterImport.persistedSnapshot.name, "Demo Tools");
    assert.equal(afterImport.persistedSnapshot.slug, "demo-tools");
    assert.equal(afterImport.persistedSnapshot.icon, "web-browser-symbolic");
    assert.deepEqual(afterImport.persistedSnapshot.inputRows, [
      { name: "demo-input", url: "github:example/demo" },
    ]);
    assert.deepEqual(afterImport.persistedSnapshot.selectedModuleToggles, ["nixosModules:default"]);
    assert.match(
      afterImport.persistedSnapshot.moduleText,
      /flake\.modules\.nixos\.demo-tools-backend =[\s\S]*\{\s*imports = \[\s*demoAlias\s+inputs\.demo-input\.nixosModules\.default\s*\];\s*options = \{/,
    );
    assert.match(afterImport.persistedSnapshot.nixos, /lib\.mkIf cfg\.enable/);
    assert.match(afterImport.persistedSnapshot.homeManager, /programs\.demo\.enable = true;/);
    assert.equal(afterImport.persistedSnapshot.assignmentCount, "3");
    assert.equal(afterImport.persistedSnapshot.annotationPath, "services.demo.enable");
    assert.match(afterImport.persistedSnapshot.annotationPreview, /label = "Demo service"/);
    assert.match(afterImport.persistedSnapshot.moduleText, /flake\.modules\.nixos\.demo-tools-backend =/);
    assert.equal(afterImport.persistedSnapshot.activeTab, "configure");
    assert.deepEqual(afterImport.persistedSnapshot.customOptionCounts, { nixos: 1, homeManager: 1 });
    assert.match(afterImport.persistedSnapshot.preludeValue, /cfg = config\.ojuny\.patch\.demoTools;/);

    const cleared = afterImport.clearedSnapshot;
    assert.equal(cleared.name, "My patch");
    assert.equal(cleared.slug, "my-patch");
    assert.equal(cleared.description, "Adds a small custom feature to the host.");
    assert.equal(cleared.tags, "custom");
    assert.equal(cleared.version, "1");
    assert.equal(cleared.dependencies, "");
    assert.equal(cleared.icon, "application-x-executable-symbolic");
    assert.equal(cleared.menuOrder, "100");
    assert.equal(cleared.enableLabel, "My patch");
    assert.equal(cleared.enableGroup, "Patches");
    assert.equal(cleared.enableDescription, "Enable the My patch patch.");
    assert.deepEqual(cleared.inputRows, [{ name: "", url: "" }]);
    assert.equal(cleared.nixos, "");
    assert.equal(cleared.homeManager, "");
    assert.equal(cleared.assignmentCount, "0");
    assert.equal(cleared.annotationCount, 0);
    assert.equal(cleared.activeTab, "details");
    assert.equal(cleared.importUrl, "");
    assert.equal(cleared.importId, "");
    assert.equal(cleared.importStatus, "");
    assert.equal(cleared.stored, null);
    assert.deepEqual(cleared.customOptionCounts, { nixos: 0, homeManager: 0 });
    assert.equal(cleared.globalLetCount, 0);
    assert.equal(cleared.preludeValuesEmpty, true);

    await reloadAndWait();
    const afterClearReload = await evaluateOnPage(`(async () => {
      const wait = async (fn, timeout = 5000) => {
        const start = Date.now();
        while (Date.now() - start < timeout) {
          const value = fn();
          if (value) return value;
          await new Promise((resolve) => setTimeout(resolve, 25));
        }
        return null;
      };
      await wait(() => document.querySelector('[data-options-status]')?.dataset.state === 'ok');
      return {
        name: document.querySelector('[data-field="name"]').value,
        slug: document.querySelector('[data-field="slug"]').value,
        inputRows: Array.from(document.querySelectorAll('.ojuny-pc-input-row')).map((row) => ({
          name: row.querySelector('[data-input-field="name"]')?.value ?? '',
          url: row.querySelector('[data-input-field="url"]')?.value ?? '',
        })),
        nixos: document.querySelector('[data-logic="nixos"]').value,
        homeManager: document.querySelector('[data-logic="homeManager"]').value,
        assignmentCount: document.querySelector('[data-assignment-count]').textContent,
        activeTab: document.querySelector('[data-page-tab].is-active')?.dataset.pageTab ?? '',
        stored: window.localStorage.getItem('ojuny.patch-creator.state.v1') ?? '',
      };
    })()`);
    assert.equal(afterClearReload.name, "My patch");
    assert.equal(afterClearReload.slug, "my-patch");
    assert.deepEqual(afterClearReload.inputRows, [{ name: "", url: "" }]);
    assert.equal(afterClearReload.nixos, "");
    assert.equal(afterClearReload.homeManager, "");
    assert.equal(afterClearReload.assignmentCount, "0");
    assert.equal(afterClearReload.activeTab, "details");
    assert.doesNotMatch(afterClearReload.stored, /Demo Tools/);
    cdp.close();
  } finally {
    browser.kill("SIGKILL");
    server.close();
    rmSync(profileDir, { recursive: true, force: true });
  }
});
