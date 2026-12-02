import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";

const SITE =
  process.env.SITE_BASE_URL || "https://ilyaminineli.github.io/SPIDER";
const ROUTES = [
  "",
  "character.html",
  "voicebank.html",
  "background.html",
  "media.html",
  "resources.html",
  "download.html",
  "terms.html",
  "contact.html",
  "changelog.html",
  "technical.html",
  "usage.html",
  "ja/",
  "ja/character.html",
  "ja/voicebank.html",
  "ja/background.html",
  "ja/media.html",
  "ja/resources.html",
  "ja/download.html",
  "ja/terms.html",
  "ja/contact.html",
  "ja/changelog.html",
  "ja/technical.html",
  "ja/usage.html",
];
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];
const SCREENSHOT_ROUTES = new Set([
  "",
  "ja/",
  "character.html",
  "voicebank.html",
  "background.html",
  "media.html",
  "resources.html",
  "download.html",
  "terms.html",
]);
const report = {
  site: SITE,
  checkedAt: new Date().toISOString(),
  browser: "Chromium (Playwright)",
  viewports: VIEWPORTS,
  pages: [],
  accessibilityViolations: [],
  consoleErrors: [],
  pageErrors: [],
  requestFailures: [],
  brokenInternalLinks: [],
  failures: [],
};

const browser = await chromium.launch({ headless: true });
const checkedLinks = new Set();

function fail(path, viewport, check, detail) {
  report.failures.push({ path, viewport, check, detail: String(detail) });
}

function safeName(path) {
  return (
    (path || "home").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") ||
    "home"
  );
}

try {
  // Wait for the newest stylesheet to be live so the audit does not test a stale Pages deployment.
  const warmup = await browser.newPage({
    viewport: { width: 1280, height: 900 },
  });
  let deployed = false;
  for (let attempt = 0; attempt < 24; attempt++) {
    try {
      await warmup.goto(SITE + "/", {
        waitUntil: "domcontentloaded",
        timeout: 20000,
      });
      const accent = await warmup
        .locator("html")
        .evaluate((el) =>
          getComputedStyle(el).getPropertyValue("--accent").trim(),
        );
      if (accent.toLowerCase() === "#5b48c6") {
        deployed = true;
        break;
      }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 10000));
  }
  await warmup.close();
  if (!deployed)
    throw new Error(
      "The latest contrast stylesheet was not detected at the production URL within four minutes.",
    );

  for (const route of ROUTES) {
    for (const viewport of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        deviceScaleFactor: 1,
      });
      const page = await context.newPage();
      const currentPage = {
        route: route || "/",
        viewport: viewport.name,
        status: null,
        title: "",
        h1Count: 0,
        horizontalOverflow: false,
        brokenImages: [],
        navLinkCount: 0,
        headingLevels: [],
        axeViolationCount: 0,
      };
      report.pages.push(currentPage);

      page.on("console", (message) => {
        if (message.type() === "error")
          report.consoleErrors.push({
            route,
            viewport: viewport.name,
            message: message.text(),
          });
      });
      page.on("pageerror", (error) =>
        report.pageErrors.push({
          route,
          viewport: viewport.name,
          message: error.message,
        }),
      );
      page.on("requestfailed", (request) => {
        const url = request.url();
        if (url.startsWith(SITE))
          report.requestFailures.push({
            route,
            viewport: viewport.name,
            url,
            error: request.failure()?.errorText || "request failed",
          });
      });

      let response;
      try {
        response = await page.goto(`${SITE}/${route}`, {
          waitUntil: "domcontentloaded",
          timeout: 30000,
        });
        await page
          .locator("main")
          .waitFor({ state: "visible", timeout: 10000 });
        await page.evaluate(() => document.fonts?.ready.then(() => true));
        await page.waitForTimeout(150);
      } catch (error) {
        fail(route, viewport.name, "page-load", error.message);
        await context.close();
        continue;
      }

      currentPage.status = response?.status() ?? null;
      if (!response?.ok())
        fail(
          route,
          viewport.name,
          "http-status",
          response?.status() ?? "no response",
        );

      const dom = await page.evaluate(() => {
        const headings = [
          ...document.querySelectorAll("h1,h2,h3,h4,h5,h6"),
        ].map((h) => Number(h.tagName.slice(1)));
        const images = [...document.images].map((img) => ({
          src: img.currentSrc || img.src,
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          altPresent: img.hasAttribute("alt"),
        }));
        const main = document.querySelector("main");
        const nav = document.querySelector("nav");
        const navAnchors = [...(nav?.querySelectorAll("a") || [])].map((a) => {
          const r = a.getBoundingClientRect();
          return {
            text: (a.innerText || a.getAttribute("aria-label") || "").trim(),
            left: r.left,
            right: r.right,
            top: r.top,
            bottom: r.bottom,
            width: r.width,
            height: r.height,
            minHeight: getComputedStyle(a).minHeight,
          };
        });
        const allLinks = [...document.querySelectorAll("a[href]")].map((a) => ({
          href: a.getAttribute("href"),
          text: (
            a.innerText ||
            a.getAttribute("aria-label") ||
            a.querySelector("img")?.alt ||
            ""
          ).trim(),
          target: a.getAttribute("target"),
          rel: a.getAttribute("rel"),
        }));
        return {
          title: document.title,
          lang: document.documentElement.lang,
          h1Count: document.querySelectorAll("h1").length,
          headings,
          mainExists: !!main,
          mainId: main?.id || "",
          mainTabIndex: main?.getAttribute("tabindex"),
          navExists: !!nav,
          navLabel: nav?.getAttribute("aria-label") || "",
          navAnchors,
          images,
          allLinks,
          documentWidth: document.documentElement.scrollWidth,
          bodyWidth: document.body.scrollWidth,
          viewportWidth: window.innerWidth,
          mainRect: main
            ? (() => {
                const r = main.getBoundingClientRect();
                return { left: r.left, right: r.right, width: r.width };
              })()
            : null,
          accent: getComputedStyle(document.documentElement)
            .getPropertyValue("--accent")
            .trim(),
        };
      });

      currentPage.title = dom.title;
      currentPage.h1Count = dom.h1Count;
      currentPage.headingLevels = dom.headings;
      currentPage.navLinkCount = dom.navAnchors.length;
      currentPage.horizontalOverflow =
        dom.documentWidth > dom.viewportWidth + 1 ||
        dom.bodyWidth > dom.viewportWidth + 1;
      currentPage.brokenImages = dom.images
        .filter((image) => !image.complete || image.naturalWidth === 0)
        .map((image) => image.src);

      if (!dom.title)
        fail(route, viewport.name, "document-title", "Missing document title");
      if (dom.h1Count !== 1)
        fail(
          route,
          viewport.name,
          "single-h1",
          `Expected exactly one H1; found ${dom.h1Count}`,
        );
      if (
        !dom.mainExists ||
        dom.mainId !== "main-content" ||
        dom.mainTabIndex !== "-1"
      )
        fail(
          route,
          viewport.name,
          "main-landmark",
          "Expected focusable main#main-content",
        );
      if (!dom.navExists || !dom.navLabel)
        fail(
          route,
          viewport.name,
          "navigation-landmark",
          "Navigation landmark is missing an accessible name",
        );
      if (currentPage.horizontalOverflow)
        fail(
          route,
          viewport.name,
          "horizontal-overflow",
          JSON.stringify({
            documentWidth: dom.documentWidth,
            bodyWidth: dom.bodyWidth,
            viewportWidth: dom.viewportWidth,
          }),
        );
      if (currentPage.brokenImages.length)
        fail(
          route,
          viewport.name,
          "broken-images",
          currentPage.brokenImages.join(", "),
        );
      if (dom.navAnchors.length === 0)
        fail(
          route,
          viewport.name,
          "navigation-links",
          "No navigation links found",
        );
      if (
        dom.navAnchors.some(
          (link) =>
            link.width === 0 ||
            link.height === 0 ||
            link.left < -1 ||
            link.right > viewport.width + 1,
        )
      ) {
        fail(
          route,
          viewport.name,
          "navigation-layout",
          JSON.stringify(dom.navAnchors),
        );
      }
      if (dom.navAnchors.some((link) => parseFloat(link.minHeight) < 42))
        fail(
          route,
          viewport.name,
          "navigation-target-size",
          "A navigation target is shorter than 42 CSS pixels",
        );
      const jumps = dom.headings.filter(
        (level, index) => index > 0 && level > dom.headings[index - 1] + 1,
      );
      if (jumps.length)
        fail(
          route,
          viewport.name,
          "heading-hierarchy",
          JSON.stringify(dom.headings),
        );

      const unnamed = dom.allLinks.filter((link) => !link.text);
      if (unnamed.length)
        fail(route, viewport.name, "link-names", JSON.stringify(unnamed));
      const insecureNewTabs = dom.allLinks.filter(
        (link) =>
          link.target === "_blank" &&
          !String(link.rel || "").includes("noopener"),
      );
      if (insecureNewTabs.length)
        fail(
          route,
          viewport.name,
          "new-tab-rel",
          JSON.stringify(insecureNewTabs),
        );

      // Confirm same-site HTML/document links resolve, once per unique destination.
      for (const link of dom.allLinks) {
        if (
          !link.href ||
          link.href.startsWith("#") ||
          /^(mailto:|tel:|javascript:|data:)/i.test(link.href)
        )
          continue;
        const target = new URL(link.href, page.url());
        if (
          target.origin !== new URL(SITE).origin ||
          !target.pathname.startsWith("/SPIDER/")
        )
          continue;
        if (
          !/\.(html|md|pdf)$/i.test(target.pathname) &&
          !target.pathname.endsWith("/")
        )
          continue;
        const key = target.pathname + target.search;
        if (checkedLinks.has(key)) continue;
        checkedLinks.add(key);
        try {
          const linkResponse = await page.request.get(target.href, {
            timeout: 20000,
          });
          if (!linkResponse.ok())
            report.brokenInternalLinks.push({
              from: route,
              href: link.href,
              status: linkResponse.status(),
            });
        } catch (error) {
          report.brokenInternalLinks.push({
            from: route,
            href: link.href,
            error: error.message,
          });
        }
      }

      // Keyboard-first navigation: the first Tab stop must be the skip link; Enter must focus main.
      if (viewport.name === "desktop") {
        await page.keyboard.press("Tab");
        const firstFocus = await page.evaluate(() => ({
          className: document.activeElement?.className || "",
          y: document.activeElement?.getBoundingClientRect().top ?? -999,
        }));
        if (
          !String(firstFocus.className).includes("skip-link") ||
          firstFocus.y < 0
        ) {
          fail(
            route,
            viewport.name,
            "skip-link-first-focus",
            JSON.stringify(firstFocus),
          );
        } else {
          await page.keyboard.press("Enter");
          const focusedMain = await page.evaluate(
            () => document.activeElement?.id === "main-content",
          );
          if (!focusedMain)
            fail(
              route,
              viewport.name,
              "skip-link-target",
              "Enter did not move focus to main#main-content",
            );
        }
      }

      if (viewport.name !== "tablet") {
        try {
          const axe = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .analyze();
          currentPage.axeViolationCount = axe.violations.length;
          for (const violation of axe.violations) {
            report.accessibilityViolations.push({
              route,
              viewport: viewport.name,
              id: violation.id,
              impact: violation.impact,
              help: violation.help,
              description: violation.description,
              nodes: violation.nodes.map((node) => ({
                target: node.target,
                summary: node.failureSummary,
              })),
            });
          }
        } catch (error) {
          fail(route, viewport.name, "axe-run", error.message);
        }
      }

      if (
        SCREENSHOT_ROUTES.has(route) &&
        (viewport.name === "desktop" || viewport.name === "mobile")
      ) {
        await page.evaluate(() => document.activeElement?.blur());
        await mkdir("artifacts/screenshots", { recursive: true });
        const file = `artifacts/screenshots/${safeName(route)}-${viewport.name}.png`;
        await page.screenshot({
          path: file,
          fullPage: true,
          animations: "disabled",
        });
      }

      await context.close();
    }
  }
} finally {
  await browser.close();
}

const seriousAxe = report.accessibilityViolations.filter(
  (v) => v.impact === "serious" || v.impact === "critical",
);
if (report.pageErrors.length)
  report.failures.push({
    check: "uncaught-page-errors",
    detail: JSON.stringify(report.pageErrors),
  });
if (report.requestFailures.length)
  report.failures.push({
    check: "same-origin-request-failures",
    detail: JSON.stringify(report.requestFailures),
  });
if (seriousAxe.length)
  report.failures.push({
    check: "axe-serious-critical",
    detail: `${seriousAxe.length} serious/critical WCAG violations`,
  });
if (report.brokenInternalLinks.length)
  report.failures.push({
    check: "broken-internal-links",
    detail: JSON.stringify(report.brokenInternalLinks),
  });

await mkdir("artifacts", { recursive: true });
await writeFile(
  "artifacts/browser-qa-report.json",
  JSON.stringify(report, null, 2),
);
console.log(
  JSON.stringify(
    {
      site: report.site,
      pagesChecked: report.pages.length,
      failures: report.failures.length,
      axeViolations: report.accessibilityViolations.length,
      seriousOrCriticalAxe: seriousAxe.length,
      brokenInternalLinks: report.brokenInternalLinks.length,
      screenshotCount: SCREENSHOT_ROUTES.size * 2,
    },
    null,
    2,
  ),
);

if (report.failures.length) {
  console.error(JSON.stringify(report.failures, null, 2));
  process.exitCode = 1;
}
