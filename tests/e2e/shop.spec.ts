import { expect, test } from "@playwright/test";

test("home renders hero and key sections", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("rooted");
  await expect(page.getByRole("heading", { name: /Care, made for/ })).toBeVisible();
  await expect(page.getByTestId("product-card").first()).toBeVisible();
});

test("filters update the URL and results", async ({ page }) => {
  await page.goto("/shop/");
  const total = await page.getByTestId("product-card").count();
  await page.goto("/shop/?audience=kids");
  await expect(page.getByTestId("product-card").first()).toBeVisible();
  expect(await page.getByTestId("product-card").count()).toBeLessThan(total);
});

test("search finds products by ingredient", async ({ page }) => {
  await page.goto("/search/?q=ferulic");
  await expect(page.getByRole("link", { name: "Vitamin C 15 Serum" }).first()).toBeVisible();
});

test("add to bag, apply coupon, and complete checkout", async ({ page }) => {
  await page.goto("/product/vitamin-c-15-serum/");
  await page.getByRole("button", { name: "Add to bag" }).click();
  const bag = page.getByRole("dialog", { name: "Shopping bag" });
  await expect(bag).toBeVisible();
  await bag.getByRole("link", { name: "Checkout" }).click();

  await page.getByLabel("Full name").fill("Test Buyer");
  await page.getByLabel("Email").fill("buyer@example.com");
  await page.getByLabel("Mobile number").fill("01712345678");
  await page.getByRole("button", { name: /Continue to address/ }).click();

  await page.getByLabel("House, road, block").fill("House 1, Road 1");
  await page.getByLabel("Area / thana").fill("Gulshan");
  await page.getByLabel("Postcode").fill("1212");
  await page.getByRole("button", { name: /Continue to delivery/ }).click();
  await page.getByRole("button", { name: /Continue to payment/ }).click();
  await page.getByRole("button", { name: /Continue to review/ }).click();

  await page.getByLabel("Coupon code").fill("SEVE10");
  await page.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByText("Coupon (SEVE10)")).toBeVisible();

  await page.getByLabel(/I agree/).check();
  await page.getByRole("button", { name: /Place order/ }).click();
  await expect(page.getByRole("heading", { name: /Thank you/ })).toBeVisible();
});

test("wishlist persists across reloads", async ({ page }) => {
  await page.goto("/product/moss-barrier-cream/");
  await page.getByRole("button", { name: /Save Moss Barrier Cream to wishlist/ }).first().click();
  await page.goto("/wishlist/");
  await page.reload();
  await expect(page.getByRole("link", { name: "Moss Barrier Cream" }).first()).toBeVisible();
});
