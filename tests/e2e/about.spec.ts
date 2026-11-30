import { expect, test } from "./fixtures";

test("ルーレットの下の本文は初めは閉じていて、押すと開閉できる", async ({ page }) => {
  await page.goto("/");
  const toggle = page.locator("summary", { hasText: "このアプリについて" });
  const heading = page.getByRole("heading", { name: "特長" });
  await expect(toggle).toBeVisible();
  await expect(heading).toBeHidden();

  await toggle.click();
  await expect(heading).toBeVisible();
  await toggle.click();
  await expect(heading).toBeHidden();

  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(heading).toBeVisible();
});
