import { useWidgetFields } from "./useWidgetFields.js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { effectScope, reactive } from "vue";

const mocks = vi.hoisted(() => ({ mayList: vi.fn(), modelConfig: null }));
vi.mock("@/mayList.js", () => ({ mayList: mocks.mayList }));
vi.mock("@vueda/use/useModelConfig.js", () => ({ useModelConfig: () => mocks.modelConfig }));

describe("useWidgetFields", () => {
    let scope;
    const start = () => scope.run(() => useWidgetFields("list"));

    beforeEach(() => {
        mocks.mayList.mockReset();
        mocks.modelConfig = reactive({
            loading: false,
            config: { displayFields: ["name", "supplier", "unit_price"] },
        });
        scope = effectScope();
    });

    afterEach(() => scope.stop());

    it("keeps supplier for a user who may list suppliers", async () => {
        mocks.mayList.mockResolvedValue(true);
        const fields = start();
        await vi.waitFor(() => expect(fields.value).toEqual(["name", "supplier", "unit_price"]));
        expect(mocks.mayList).toHaveBeenCalledWith("catalog", "supplier");
    });

    it("leaves supplier out for a user who may not list suppliers", async () => {
        mocks.mayList.mockResolvedValue(false);
        const fields = start();
        await vi.waitFor(() => expect(fields.value).toEqual(["name", "unit_price"]));
    });

    it("keeps supplier when the permission check fails", async () => {
        mocks.mayList.mockRejectedValue(new Error("status 500"));
        const fields = start();
        await vi.waitFor(() => expect(fields.value).toContain("supplier"));
    });

    it("is null until the model config and the permission are known", async () => {
        let answer;
        mocks.mayList.mockReturnValue(new Promise((resolve) => (answer = resolve)));
        mocks.modelConfig.loading = true;
        const fields = start();
        expect(fields.value).toBeNull();

        mocks.modelConfig.loading = false;
        expect(fields.value).toBeNull();

        answer(false);
        await vi.waitFor(() => expect(fields.value).toEqual(["name", "unit_price"]));
    });
});
