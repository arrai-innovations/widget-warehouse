/**
 * The widget screens show a supplier only to a role that may list suppliers.
 *
 * The server sends the other roles a primary key in place of the expanded supplier. Without
 * the client's own check, those roles would see an empty column and a bare number.
 */
import { apiGet, sessionFor } from "./support.mjs";
import { expect, test } from "@playwright/test";

const WIDGET = "Ball Bearing 6204";
const SUPPLIER = "EuroBearings GmbH";

async function seededWidget(page) {
    const { results } = await apiGet(page, "/routes/catalog/widget/?sku_exact=BRG-6204&e=supplier");
    return results.find((row) => row.name === WIDGET);
}

test.describe("a sales associate", () => {
    test.use({ storageState: sessionFor("associate") });

    test("sees widgets without their supplier", async ({ page }) => {
        const widget = await seededWidget(page);
        expect(typeof widget.supplier).toBe("number");

        await page.goto("/catalog/widget/list/");
        await expect(page.getByText(WIDGET, { exact: true })).toBeVisible();
        await expect(page.getByRole("columnheader", { name: "Category" })).toBeVisible();
        await expect(page.getByRole("columnheader", { name: "Supplier" })).toHaveCount(0);

        await page.goto(`/catalog/widget/read/${widget.id}`);
        await expect(page.getByText("Category", { exact: true })).toBeVisible();
        await expect(page.getByText("Supplier", { exact: true })).toHaveCount(0);
    });
});

test.describe("an inventory clerk", () => {
    test.use({ storageState: sessionFor("clerk") });

    test("sees each widget's supplier by name", async ({ page }) => {
        const widget = await seededWidget(page);
        expect(widget.supplier.formatted_name).toBe(SUPPLIER);

        await page.goto("/catalog/widget/list/");
        await expect(page.getByRole("columnheader", { name: "Supplier" })).toBeVisible();
        await expect(page.getByText(SUPPLIER, { exact: true }).first()).toBeVisible();

        await page.goto(`/catalog/widget/read/${widget.id}`);
        await expect(page.getByText("Supplier", { exact: true })).toBeVisible();
        await expect(page.getByText(SUPPLIER, { exact: true })).toBeVisible();
    });
});
