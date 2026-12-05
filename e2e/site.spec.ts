import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { episodes } from "../src/content";

/** Opens the home page once the reel is hydrated and listening for input. */
async function openReel(page: Page) {
  await page.goto("/");
  await expect(page.locator(".reel[data-ready]")).toHaveCount(1);
}

test("the home page is one episode at a time, starting with Solvedblue", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: "Mohamed Jalel Dridi" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Solvedblue" }),
  ).toBeVisible();
  const list = page.getByRole("navigation", { name: "Episodes" });
  await expect(list.getByRole("link")).toHaveCount(6);
  await expect(
    list.getByRole("link", { name: /eps1\.1_payoutledger\.ts/ }),
  ).toHaveAttribute("href", "/work/payout-ledger");
});

test("pointing at or focusing an episode selects it", async ({ page }) => {
  await openReel(page);
  const list = page.getByRole("navigation", { name: "Episodes" });
  await list.getByRole("link", { name: /potluck/ }).hover();
  await expect(
    page.getByRole("heading", { level: 2, name: "Potluck" }),
  ).toBeVisible();
  await list.getByRole("link", { name: /kora/ }).focus();
  await expect(
    page.getByRole("heading", { level: 2, name: "Kora" }),
  ).toBeVisible();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("heading", { level: 2, name: "Deal Grader" }),
  ).toBeVisible();
});

test("without JavaScript the six episodes are still links", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(
    page.getByRole("navigation", { name: "Episodes" }).getByRole("link"),
  ).toHaveCount(6);
  await expect(
    page.getByRole("heading", { level: 2, name: "Solvedblue" }),
  ).toBeVisible();
  await expect(page.getByText(episodes[0].line)).toBeVisible();
  await context.close();
});

test("with motion reduced the reel does not advance on its own", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openReel(page);
  await page.waitForTimeout(7000);
  await expect(
    page.getByRole("heading", { level: 2, name: "Solvedblue" }),
  ).toBeVisible();
});

test("arrow keys outside the episode list do not change the episode", async ({
  page,
}) => {
  await openReel(page);
  await page.getByRole("link", { name: "Play episode" }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("heading", { level: 2, name: "Solvedblue" }),
  ).toBeVisible();
  // With nothing focused, the keys go to the page, not to the list.
  await page.evaluate(() => (document.activeElement as HTMLElement).blur());
  await expect(page.locator("body")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(
    page.getByRole("heading", { level: 2, name: "Solvedblue" }),
  ).toBeVisible();
});

test("arrow keys with a modifier held do not move the selection", async ({
  page,
}) => {
  await openReel(page);
  const list = page.getByRole("navigation", { name: "Episodes" });
  await list.getByRole("link", { name: /kora/ }).focus();
  for (const key of [
    "Alt+ArrowDown",
    "Control+ArrowDown",
    "Meta+ArrowUp",
    "Shift+ArrowDown",
  ])
    await page.keyboard.press(key);
  await expect(
    page.getByRole("heading", { level: 2, name: "Kora" }),
  ).toBeVisible();
  await expect(list.getByRole("link", { name: /kora/ })).toBeFocused();
});

test("the first episode is not cut on first paint, only on a change", async ({
  page,
}) => {
  await openReel(page);
  const card = page.locator(".reel-episode[data-on] .reel-card");
  await expect(card).toHaveCSS("animation-name", "none");
  await page
    .getByRole("navigation", { name: "Episodes" })
    .getByRole("link", { name: /potluck/ })
    .hover();
  await expect(card).toHaveCSS("animation-name", "reel-cut");
});

test("with motion reduced nothing is cut, zoomed or wiped", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await openReel(page);
  await page
    .getByRole("navigation", { name: "Episodes" })
    .getByRole("link", { name: /potluck/ })
    .hover();
  await expect(
    page.getByRole("heading", { level: 2, name: "Potluck" }),
  ).toBeVisible();
  const on = page.locator(".reel-episode[data-on]");
  await expect(on.locator(".reel-card")).toHaveCSS("animation-name", "none");
  await expect(on.locator(".reel-still")).toHaveCSS("animation-name", "none");
  await page.goto("/work/potluck");
  await expect(page.locator(".episode-head")).toHaveCSS(
    "animation-name",
    "none",
  );
});

test("a mouse wheel on the page stops the reel", async ({ page }) => {
  await openReel(page);
  await page.mouse.move(400, 300);
  await page.mouse.wheel(0, 200);
  await page.waitForTimeout(7000);
  await expect(
    page.getByRole("heading", { level: 2, name: "Solvedblue" }),
  ).toBeVisible();
});

test("left alone, the reel moves to the next episode", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 2, name: "Payout Ledger" }),
  ).toBeVisible({ timeout: 9000 });
});

test("on a phone every episode is a card with its own link", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Play episode" })).toHaveCount(6);
  await page
    .getByRole("heading", { level: 2, name: "Kora" })
    .scrollIntoViewIfNeeded();
  await expect(
    page.getByRole("heading", { level: 2, name: "Kora" }),
  ).toBeVisible();
  // Each "Play episode" is described by its own title.
  await expect(
    page.getByRole("link", { name: "Play episode" }).nth(4),
  ).toHaveAccessibleDescription("Kora");
  await context.close();
});

test("on a phone the header scrolls away instead of covering the cards", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto("/");
  const header = page.getByRole("banner");
  await expect(header).toHaveCSS("position", "relative");
  await page.evaluate(() => window.scrollTo(0, 1500));
  await expect(header).not.toBeInViewport();
  await context.close();
});

test("on a wide screen only the shown still and the next one load", async ({
  page,
}) => {
  await openReel(page);
  await page.waitForLoadState("networkidle");
  const loaded = await page
    .locator(".reel-still img")
    .evaluateAll(
      (images) =>
        images.filter(
          (image) =>
            (image as HTMLImageElement).complete &&
            (image as HTMLImageElement).naturalWidth > 0,
        ).length,
    );
  expect(loaded).toBe(2);
});

test("the shell is dark, with four header links", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(7, 7, 7)",
  );
  const nav = page.getByRole("navigation", { name: "Site" });
  for (const [name, href] of [
    ["work", "/"],
    ["about", "/about"],
    ["cv", "/Jalel_Dridi_CV.pdf"],
    ["contact", "/about#contact"],
  ])
    await expect(nav.getByRole("link", { name, exact: true })).toHaveAttribute(
      "href",
      href,
    );
});

test("the changelog lists version 4.0.0, Episodes, first", async ({ page }) => {
  await page.goto("/changelog");
  await expect(page.getByRole("heading", { level: 2 }).first()).toContainText(
    "Episodes",
  );
});

test("an episode opens its case study", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Episodes" })
    .getByRole("link", { name: /dealgrader/ })
    .click();

  await expect(page).toHaveURL(/\/work\/deal-grader$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Deal Grader" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "What I built" }),
  ).toBeVisible();
  // Deal Grader and Offa.com are offline: nothing links out to them.
  await expect(page.locator('a[href*="offa.com"]')).toHaveCount(0);

  await page.getByRole("link", { name: "All episodes" }).click();
  await expect(page).toHaveURL(/:\d+\/$/);
});

test("no link points to an offa.com host", async ({ page }) => {
  for (const path of ["/", "/about", "/work/deal-grader", "/work/spyder"]) {
    await page.goto(path);
    const hosts = await page
      .locator("a[href]")
      .evaluateAll((links) =>
        links.map((link) => new URL((link as HTMLAnchorElement).href).hostname),
      );
    expect(
      hosts.filter((host) => host === "offa.com" || host.endsWith(".offa.com")),
    ).toEqual([]);
  }
});

test("an episode page opens with its file name, title and a way back", async ({
  page,
}) => {
  await page.goto("/work/potluck");
  await expect(
    page.getByRole("heading", { level: 1, name: "Potluck" }),
  ).toBeVisible();
  await expect(page.getByText("eps1.2_potluck.ts")).toBeVisible();
  // Nothing links out to the old Potluck site.
  await expect(page.locator('a[href*="bigpotluck.com"]')).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "All episodes" }),
  ).toHaveAttribute("href", "/");
  await expect(
    page.getByRole("link", { name: /Next episode/ }),
  ).toHaveAttribute("href", "/work/tnpay");
});

test("every episode page shows its file name, and the last leads back to the first", async ({
  page,
}) => {
  for (const [path, file] of [
    ["/work/spyder", "eps0.0_spyder.ts"],
    ["/work/inspection-platform", "eps0.1_inspectionplatform.ts"],
    ["/work/event-orchestrator", "eps0.2_eventorchestrator.ts"],
  ]) {
    await page.goto(path);
    await expect(page.getByText(file)).toBeVisible();
  }
  await expect(
    page.getByRole("link", { name: /Next episode/ }),
  ).toHaveAttribute("href", "/work/solvedblue");
  await page.goto("/work/solvedblue");
  await expect(
    page.getByRole("link", { name: /Next episode/ }),
  ).toHaveAttribute("href", "/work/payout-ledger");
});

test("Payout Ledger is an episode with the demo, the code and the playground", async ({
  page,
}) => {
  await page.goto("/work/payout-ledger");
  await expect(
    page.getByRole("heading", { level: 1, name: "Payout Ledger" }),
  ).toBeVisible();
  await expect(page.getByText("eps1.1_payoutledger.ts")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Try the live demo" }),
  ).toHaveAttribute("href", "https://payout-ledger-gamma.vercel.app");
  await expect(
    page.getByRole("link", { name: "Read the code" }),
  ).toHaveAttribute("href", "https://github.com/JalelDridi/payout-ledger");
  await expect(
    page.getByRole("button", { name: "Send it twice" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Next episode/ }),
  ).toHaveAttribute("href", "/work/potluck");
});

test("long titles wrap on the narrowest phone", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 320, height: 640 },
  });
  const page = await context.newPage();
  for (const path of [
    "/work/inspection-platform",
    "/work/event-orchestrator",
    "/work/payout-ledger",
    "/work/spyder",
    "/changelog",
    "/no-such-page",
    "/writing/twenty-five-payouts-a-balance-for-ten",
  ]) {
    await page.goto(path);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
      path,
    ).toBe(true);
    // No word of the title is split across lines. A hyphen is a fair place
    // to break, so "Field-" and "inspection" count as two words.
    const split = await page.locator("h1").evaluate((title) => {
      const text = title.firstChild;
      if (!text || text.nodeType !== Node.TEXT_NODE) return ["no text"];
      const broken: string[] = [];
      for (const match of (text.textContent ?? "").matchAll(/[^\s-]+-?/g)) {
        const range = document.createRange();
        range.setStart(text, match.index);
        range.setEnd(text, match.index + match[0].length);
        const tops = new Set(
          [...range.getClientRects()].map((rect) => Math.round(rect.top)),
        );
        if (tops.size > 1) broken.push(match[0]);
      }
      return broken;
    });
    expect(split, path).toEqual([]);
  }
  await context.close();
});

test("old Potluck case-study links redirect to the merged one", async ({
  page,
  request,
}) => {
  const response = await request.get("/work/payments", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  for (const old of [
    "/work/payments",
    "/work/potluck-live",
    "/work/realtime-messaging",
    "/work/release-pipeline",
  ]) {
    await page.goto(old);
    await expect(page).toHaveURL(/\/work\/potluck$/);
  }
  await expect(
    page.getByRole("heading", { level: 1, name: "Potluck" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Payments on Stripe Connect" }),
  ).toBeVisible();
});

test("Kora has a case study with its live link", async ({ page }) => {
  await page.goto("/work/kora");
  await expect(
    page.getByRole("heading", { level: 1, name: "Kora" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Play Kora" })).toHaveAttribute(
    "href",
    "https://kora-tn.vercel.app",
  );
  await expect(
    page.getByText(/in Derja \(Arabic script and Arabizi\) and French/).first(),
  ).toBeVisible();
});

test("Solvedblue is the current job and has a case study", async ({ page }) => {
  await page.goto("/about");
  const first = page.locator("#experience li").first();
  await expect(first).toContainText("Solvedblue");
  await expect(first).toContainText("Oct 2026 – present");
  await expect(first).toContainText("US business messaging platform");
  await expect(page.locator("#experience li").nth(1)).toContainText(
    "Jun 2026 – Oct 2026",
  );
  await page.goto("/work/solvedblue");
  await expect(
    page.getByRole("heading", { level: 1, name: "Solvedblue" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Solvedblue", exact: true }).first(),
  ).toHaveAttribute("href", "https://solvedblue.com");
});

test.describe("the pipeline playground", () => {
  test.beforeEach(async ({ page }) => {
    // Steps are instant with motion reduced, which keeps these tests fast.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/work/payout-ledger");
  });

  const counters = (page: import("@playwright/test").Page) =>
    page.locator("dl").filter({ hasText: "Owed to seller" });

  test("a webhook sent twice is stored and applied once", async ({ page }) => {
    await page.getByRole("button", { name: "Send it twice" }).click();

    await expect(page.getByRole("status")).toContainText(
      "already stored: skipped",
    );
    await expect(counters(page)).toContainText("Stored1");
    await expect(counters(page)).toContainText("Applied1");
    await expect(counters(page)).toContainText("$25.00");
  });

  test("an out-of-order payout waits, then ends at the same balance", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Send out of order" }).click();

    await expect(page.getByRole("status")).toContainText("Retried");
    await expect(counters(page)).toContainText("Stored2");
    await expect(counters(page)).toContainText("Applied2");
    await expect(counters(page)).toContainText("$0.00");
  });

  test("each step posts an entry in the ledger book", async ({ page }) => {
    await page.getByRole("button", { name: "Send it twice" }).click();
    const rows = page
      .getByRole("table", { name: "Ledger entries" })
      .locator("tbody tr");
    await expect(rows).toHaveCount(5);
    await expect(rows.last()).toContainText("evt_001");
    await expect(rows.last()).toContainText("skipped");
    await expect(rows.last().locator("td").last()).toHaveText("skipped");
    await expect(rows.nth(2)).toContainText("$25.00");
  });

  test("balances add up across several runs", async ({ page }) => {
    const send = page.getByRole("button", { name: "Send a webhook" });
    await send.click();
    await expect(counters(page)).toContainText("Applied1");
    await send.click();

    await expect(counters(page)).toContainText("Applied2");
    await expect(counters(page)).toContainText("$50.00");
  });
});

test("shows the local time in Bizerte and the gap to the visitor", async ({
  browser,
}) => {
  const context = await browser.newContext({ timezoneId: "America/New_York" });
  const page = await context.newPage();
  await page.goto("/about");

  await expect(
    page.getByText(/\d{2}:\d{2} here now, [56] hours ahead of you/),
  ).toBeVisible();
  await context.close();
});

test("an unknown case study is a 404", async ({ page }) => {
  const response = await page.goto("/work/does-not-exist");

  expect(response?.status()).toBe(404);
});

test("every link has a destination", async ({ page }) => {
  await page.goto("/");

  const hrefs = await page
    .getByRole("link")
    .evaluateAll((links) => links.map((a) => a.getAttribute("href")));

  // The header, the six episodes, the play link and the earlier episodes.
  expect(hrefs.length).toBeGreaterThanOrEqual(15);
  for (const href of hrefs) {
    expect(href).toMatch(/^(https:\/\/|mailto:|\/|#)/);
  }
});

// The site is dark only: each path is scanned once.
for (const path of ["/", "/about", "/work/potluck", "/work/payout-ledger"]) {
  test(`no detectable accessibility violations on ${path}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    // Bring every scroll-revealed section into view before scanning.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
    });
    // Let the last fade-in finish so colours are measured at full opacity.
    await page.waitForTimeout(1200);

    const results = await new AxeBuilder({ page }).analyze();

    expect(results.violations).toEqual([]);
  });
}

test("fits a phone screen without horizontal scrolling", async ({ page }) => {
  // Narrower than most phones, to leave a margin for font differences.
  await page.setViewportSize({ width: 340, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const path of [
    "/",
    "/work/spyder",
    "/work/potluck",
    "/writing/twenty-five-payouts-a-balance-for-ten",
    "/changelog",
    "/about",
  ]) {
    await page.goto(path);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );

    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("an unknown address shows a way back to the home page", async ({
  page,
}) => {
  await page.goto("/no-such-page");

  await expect(
    page.getByRole("heading", { level: 1, name: "This page does not exist" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Back to the home page" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("a shared case study describes itself, not the home page", async ({
  page,
}) => {
  await page.goto("/work/spyder");

  const meta = (property: string) =>
    page.locator(`meta[property="${property}"]`).getAttribute("content");
  expect(await meta("og:title")).toBe("Spyder");
  expect(await meta("og:url")).toMatch(/\/work\/spyder$/);
  expect(await meta("og:image")).toContain("/work/spyder/opengraph-image");
});

test("the home page describes its subject to search engines", async ({
  page,
}) => {
  await page.goto("/");

  const raw = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  const data = JSON.parse(raw ?? "{}");

  expect(data["@type"]).toBe("ProfilePage");
  expect(data.mainEntity.name).toBe("Mohamed Jalel Dridi");
  expect(data.mainEntity.sameAs).toContain("https://github.com/JalelDridi");
  expect(data.mainEntity.worksFor.name).toBe("Solvedblue");
});

test("recordings wait until they are near the screen", async ({ browser }) => {
  // In the server HTML a recording loads nothing, not even its poster.
  const still = await browser.newContext({ javaScriptEnabled: false });
  const before = await still.newPage();
  await before.goto("/work/payout-ledger");
  const idle = before.locator("video").first();
  await expect(idle).toHaveAttribute("preload", "none");
  await expect(idle).not.toHaveAttribute("poster");
  await still.close();

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("/work/payout-ledger");
  const video = page.locator("video").first();
  await video.scrollIntoViewIfNeeded();
  await expect(video).toHaveAttribute("poster", /payout-ledger-poster/);
  await context.close();
});

test("the about section shows the portrait, the story and live clocks", async ({
  page,
}) => {
  await page.goto("/about");
  const about = page.locator("#about");

  await expect(
    about.getByRole("img", { name: /Mohamed Jalel Dridi/ }),
  ).toBeVisible();
  await expect(
    about.getByText("I started on the infrastructure side"),
  ).toBeVisible();
  // Each clock shows a real time once the browser has one.
  await expect(about.getByText(/^\d{2}:\d{2}$/)).toHaveCount(4);
});

test("the about page gathers everything that is not work, in order", async ({
  page,
}) => {
  const response = await page.goto("/about");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/^About · /);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/about$/,
  );
  await expect(
    page
      .locator("main section")
      .evaluateAll((sections) => sections.map((section) => section.id)),
  ).resolves.toEqual([
    "about",
    "experience",
    "skills",
    "leadership",
    "writing",
    "contact",
  ]);
  // Section titles are off-white: red is for episode titles.
  for (const title of await page.locator("main section h2").all())
    await expect(title).toHaveCSS("color", "rgb(236, 232, 225)");
  // No Bab leftovers: no Arabic words.
  await expect(page.locator('main [lang="ar"]')).toHaveCount(0);
  await expect(
    page.getByRole("link", {
      name: "Twenty-five payouts, a balance that covers ten",
    }),
  ).toHaveAttribute("href", "/writing/twenty-five-payouts-a-balance-for-ten");
});

test("the leadership section lists the three JCI roles in order", async ({
  page,
}) => {
  await page.goto("/about");

  const roles = page.locator("#leadership ol li");
  await expect(roles).toHaveText([
    /2022.*Secretary General/,
    /2024.*Vice-President/,
    /2026.*President/,
  ]);
});

test("the copy button puts the email on the clipboard", async ({ browser }) => {
  const context = await browser.newContext({
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  await page.goto("/about#contact");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("button", { name: "Copied" })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "med.jalel.dridi@gmail.com",
  );
  await context.close();
});

test("an article opens from Payout Ledger and links to its sources", async ({
  page,
}) => {
  await page.goto("/work/payout-ledger");
  await page
    .getByRole("link", {
      name: "Twenty-five payouts, a balance that covers ten",
    })
    .click();

  await expect(page).toHaveURL(/\/writing\/twenty-five-payouts/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Twenty-five payouts, a balance that covers ten",
  );
  await expect(
    page.getByRole("link", { name: "The design record" }),
  ).toHaveAttribute("href", /0003-concurrency/);

  await page.getByRole("link", { name: "All writing" }).click();
  await expect(page).toHaveURL(/\/work\/payout-ledger#writing$/);
});

test("the changelog lists the current version first and is linked from the footer", async ({
  page,
}) => {
  // The home page's footer holds the contact links; any other page's, the changelog.
  await page.goto("/work/kora");
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "changelog" })
    .click();
  await expect(page).toHaveURL(/\/changelog$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Changelog" }),
  ).toBeVisible();
  await expect(page.locator("main ol li").first()).toContainText("4.0.0");
});

test("the home page footer links to GitHub, LinkedIn and email", async ({
  page,
}) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  for (const [name, href] of [
    ["github", "https://github.com/JalelDridi"],
    ["linkedin", "https://www.linkedin.com/in/mohamed-jalel-dridi"],
    ["email", "mailto:med.jalel.dridi@gmail.com"],
  ])
    await expect(
      footer.getByRole("link", { name, exact: true }),
    ).toHaveAttribute("href", href);
});
