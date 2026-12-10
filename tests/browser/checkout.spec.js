import { expect, test } from "@playwright/test";

for (const variant of ["a", "b"]) {
  test(`Build ${variant.toUpperCase()} validates and reloads the same demo order`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`build.html?v=${variant}`);
    const first = page.locator("#product-flow > :first-child");
    if (variant === "a") {
      await expect(first).toHaveClass("product-visual");
    } else {
      await expect(first).toHaveAttribute("id", "product-context");
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(375);

    const size = page.getByLabel("Size", { exact: true });
    const quantity = page.getByLabel("Quantity (1–5)");
    const email = page.getByLabel("Fake email");
    const submit = page.getByRole("button", {
      name: "Place demo order — no payment",
    });
    const total = page.locator("#order-total");
    const error = page.locator("#checkout-error");
    const history = page.locator("#history-list li");

    await email.fill("demo@example.test");
    await submit.click();
    await expect(error).toHaveText("Choose a size from S, M, L, or XL.");
    await expect(size).toBeFocused();
    await expect(history).toHaveCount(0);

    await size.selectOption("M");
    await quantity.fill("2");
    await expect(page.locator("#order-items")).toContainText(
      "Size M · Quantity 2",
    );
    await expect(total).toHaveText("$56.00");
    await page
      .getByRole("link", { name: "Open the free gift checklist" })
      .click();
    await expect(size).toHaveValue("M");
    await expect(quantity).toHaveValue("2");
    await quantity.fill("1");
    await expect(total).toHaveText("$28.00");

    for (const invalid of ["0", "6", "1.5"]) {
      await quantity.fill(invalid);
      await submit.click();
      await expect(error).toHaveText(
        "Enter a whole-number quantity from 1 to 5.",
      );
      await expect(quantity).toBeFocused();
      await expect(history).toHaveCount(0);
    }

    await quantity.fill("2");
    await email.fill("invalid");
    await submit.click();
    await expect(error).toContainText("Enter an email ending in .test");
    await expect(history).toHaveCount(0);

    await email.fill("demo@example.test");
    await submit.click();
    await expect(error).toHaveText("Enter a sample value for recipient name.");
    await expect(page.getByLabel("Recipient name")).toBeFocused();
    await expect(history).toHaveCount(0);

    await page.getByRole("button", { name: "Use sample address" }).click();
    await expect(page.getByLabel("Street address")).toHaveValue(
      "123 Demo Lane",
    );
    const keychain = page.getByRole("checkbox", {
      name: "Add a free Ita-Tees keychain",
    });
    await expect(keychain).not.toBeChecked();
    await expect(page.locator("#keychain-line")).toBeHidden();
    if (variant === "b") {
      await keychain.check();
      await expect(page.locator("#keychain-line")).toContainText("$0.00");
      await expect(total).toHaveText("$56.00");
    }
    await submit.click();
    const receipt = page.locator("#receipt");
    await expect(receipt).toContainText("Size M · Quantity 2 · $56.00");
    const reference = (await receipt.innerText()).match(
      /ITA-[A-F0-9]{8}-[A-F0-9]{4}/,
    )?.[0];
    expect(reference).toBeTruthy();
    await expect(keychain).not.toBeChecked();
    await expect(page.getByLabel("Street address")).toHaveValue("");
    await expect(history).toHaveCount(1);
    await page.reload();
    await expect(history).toHaveCount(1);
    await expect(history.first()).toContainText(
      `${reference} · White Unit-01 tee · Size M · Quantity 2 · $56.00`,
    );
    await expect(history.first()).not.toContainText("demo@example.test");
    if (variant === "b") {
      await expect(history.first()).toContainText("Free Ita-Tees keychain");
    } else {
      await expect(history.first()).not.toContainText("keychain");
    }
    const stored = await page.evaluate(() =>
      localStorage.getItem("ita-tees.checkout.v1"),
    );
    expect(stored).not.toContain("123 Demo Lane");
    expect(stored).not.toContain("Demo Customer");
    expect(stored).not.toContain("demo@example.test");
    console.log(
      `Build ${variant.toUpperCase()} saved and reloaded ${reference} for $56.00`,
    );
  });
}
