import { expect, test } from "./fixtures";

for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
  test(`JS が動く前と後で、本文の位置が変わらない（幅 ${viewport.width}px、#174）`, async ({ page, browser, baseURL }) => {
    // JS を動かさずに開くと、ハイドレーションの前の表示になる
    const context = await browser.newContext({ baseURL, viewport, javaScriptEnabled: false });
    const staticPage = await context.newPage();
    await staticPage.goto("/");
    const before = await staticPage.locator(".v-main > .v-container").boundingBox();
    const appBar = await staticPage.locator(".v-app-bar").boundingBox();
    await context.close();

    await page.setViewportSize(viewport);
    await page.goto("/");
    // ボタンを押して設定が開いたら、ハイドレーションは終わっている
    await page.getByRole("button", { name: "設定", exact: true }).click();
    await expect(page.locator(".settintgs-dialog .v-card")).toBeVisible();
    const after = await page.locator(".v-main > .v-container").boundingBox();

    expect(before!.y).toBe(after!.y);
    // 本文は、アプリバーのすぐ下から始まる
    expect(before!.y).toBe(appBar!.height);
  });
}
