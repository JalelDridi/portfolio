import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { panels } from "../src/content";

test("the home page says who I am, then shows the work", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /I’m Jalel\. I build the parts of an app that can’t go wrong\./,
  );
  await expect(
    page.getByRole("img", { name: /Mohamed Jalel Dridi/ }),
  ).toBeVisible();
  const work = page.getByRole("region", { name: "Work", exact: true });
  await expect(work.getByRole("heading", { level: 3 })).toHaveText(
    panels.map((panel) => panel.title),
  );
  for (const panel of panels)
    await expect(
      work.getByRole("link", { name: `${panel.action}: ${panel.title}` }),
    ).toHaveAttribute("href", panel.href);
});

test("the panels pile up on a wide screen, not with motion reduced", async ({
  page,
}) => {
  await page.goto("/");
  const slot = page.locator("#work ol > li").first();
  await expect(slot).toHaveCSS("position", "sticky");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(slot).toHaveCSS("position", "static");
});

test("the numbers count to their final value", async ({ page }) => {
  await page.goto("/");
  const number = page.getByText(/^530 to \d+$/);
  await number.scrollIntoViewIfNeeded();
  await expect(number).toHaveText("530 to 2");
});

test("without JavaScript the work, the numbers and the career are there", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByText("530 to 2")).toBeVisible();
  await expect(page.getByText(panels[4].line)).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 3, name: "Offa.com" }),
  ).toBeVisible();
  await context.close();
});

test("the JCI panel lists my three roles and opens the site", async ({
  page,
}) => {
  await page.goto("/");
  const panel = page.locator("#work article", { hasText: "JCI El Alia" });
  await expect(panel.locator("ol li")).toHaveText([
    /2022 Secretary General/,
    /2024 Vice-President/,
    /2026 President/,
  ]);
  await expect(
    panel.getByRole("link", { name: /Visit the site/ }),
  ).toHaveAttribute("href", "https://jci-el-alia.pages.dev");
});

test("with motion reduced a project page stands still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work/potluck");
  for (const part of [".episode-head", ".reveal"])
    for (const item of await page.locator(part).all()) {
      await expect(item).toHaveCSS("animation-name", "none");
      await expect(item).toHaveCSS("transform", "none");
    }
});

test("the shell is white, with four header links", async ({ page }) => {
  await page.goto("/about");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(255, 255, 255)",
  );
  const nav = page.getByRole("navigation", { name: "Site" });
  for (const [name, href] of [
    ["Work", "/#work"],
    ["About", "/about"],
    ["CV", "/Jalel_Dridi_CV.pdf"],
    ["Contact", "#contact"],
  ])
    await expect(nav.getByRole("link", { name, exact: true })).toHaveAttribute(
      "href",
      href,
    );
});

test("the changelog lists version 5.0.0, Plain words, first", async ({
  page,
}) => {
  await page.goto("/changelog");
  await expect(page.getByRole("heading", { level: 2 }).first()).toContainText(
    "Plain words",
  );
});

test("a project opens its case study", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Deal Grader", exact: true }).click();

  await expect(page).toHaveURL(/\/work\/deal-grader$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Deal Grader" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "What I built" }),
  ).toBeVisible();
  // Deal Grader and Offa.com are offline: nothing links out to them.
  await expect(page.locator('a[href*="offa.com"]')).toHaveCount(0);

  await page.getByRole("link", { name: "All work" }).click();
  await expect(page).toHaveURL(/:\d+\/#work$/);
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

test("a project page opens in its own colour, with a way back", async ({
  page,
}) => {
  await page.goto("/work/potluck");
  await expect(
    page.getByRole("heading", { level: 1, name: "Potluck" }),
  ).toBeVisible();
  await expect(page.locator(".episode-head")).toHaveCSS(
    "background-color",
    "rgb(140, 47, 57)",
  );
  // Nothing links out to the old Potluck site.
  await expect(page.locator('a[href*="bigpotluck.com"]')).toHaveCount(0);
  await expect(page.getByRole("link", { name: "All work" })).toHaveAttribute(
    "href",
    "/#work",
  );
  await expect(
    page.getByRole("link", { name: /Next project/ }),
  ).toHaveAttribute("href", "/work/tnpay");
});

test("the last project leads back to the first", async ({ page }) => {
  await page.goto("/work/event-orchestrator");
  await expect(
    page.getByRole("link", { name: /Next project/ }),
  ).toHaveAttribute("href", "/work/solvedblue");
});

test("Payout Ledger shows the demo, the code and the playground", async ({
  page,
}) => {
  await page.goto("/work/payout-ledger");
  await expect(
    page.getByRole("heading", { level: 1, name: "Payout Ledger" }),
  ).toBeVisible();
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
    page.getByRole("link", { name: /Next project/ }),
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

  // The header, the five panels, the other projects and the contact links.
  expect(hrefs.length).toBeGreaterThanOrEqual(15);
  for (const href of hrefs) {
    expect(href).toMatch(/^(https:\/\/|mailto:|\/|#)/);
  }
});

// The site is light only: each path is scanned once.
for (const path of [
  "/",
  "/about",
  "/work/potluck",
  "/work/payout-ledger",
  "/changelog",
  "/writing/webhooks-in-any-order",
]) {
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

test("the about section shows the portrait and the story", async ({ page }) => {
  await page.goto("/about");
  const about = page.locator("#about");

  await expect(
    about.getByRole("img", { name: /Mohamed Jalel Dridi/ }),
  ).toBeVisible();
  await expect(
    about.getByText("I started on the infrastructure side"),
  ).toBeVisible();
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
  ).resolves.toEqual(["about", "experience", "skills", "leadership"]);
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
  await page.goto("/work/kora");
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Changelog" })
    .click();
  await expect(page).toHaveURL(/\/changelog$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Changelog" }),
  ).toBeVisible();
  await expect(page.locator("main ol li").first()).toContainText("5.0.0");
});

test("the home page footer links to GitHub, LinkedIn and email", async ({
  page,
}) => {
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  for (const [name, href] of [
    ["GitHub", "https://github.com/JalelDridi"],
    ["LinkedIn", "https://www.linkedin.com/in/mohamed-jalel-dridi"],
    ["Email", "mailto:med.jalel.dridi@gmail.com"],
  ])
    await expect(
      footer.getByRole("link", { name, exact: true }),
    ).toHaveAttribute("href", href);
});
