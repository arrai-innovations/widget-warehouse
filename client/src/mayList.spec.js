import { mayList } from "./mayList.js";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => {
    class ModelInfoError extends Error {
        constructor(status) {
            super(`status ${status}`);
            this.response = { status };
        }
    }
    return { ModelInfoError, fetchModelInfo: vi.fn() };
});
vi.mock("@vueda/stores/storeModelInfo.js", () => ({
    ModelInfoError: mocks.ModelInfoError,
    storeModelInfo: () => ({ fetchModelInfo: mocks.fetchModelInfo }),
}));

describe("mayList", () => {
    beforeEach(() => {
        mocks.fetchModelInfo.mockReset();
    });

    it("is true when model info includes the list action", async () => {
        mocks.fetchModelInfo.mockResolvedValue({ actions: [{ name: "retrieve" }, { name: "list" }] });
        await expect(mayList("catalog", "widget")).resolves.toBe(true);
        expect(mocks.fetchModelInfo).toHaveBeenCalledWith({ app: "catalog", model: "widget" });
    });

    it("is false when model info leaves out the list action", async () => {
        mocks.fetchModelInfo.mockResolvedValue({ actions: [{ name: "retrieve" }] });
        await expect(mayList("catalog", "widget")).resolves.toBe(false);
    });

    it("is false when the server refuses model info with a 403", async () => {
        mocks.fetchModelInfo.mockImplementation(async () => {
            throw new mocks.ModelInfoError(403);
        });
        await expect(mayList("catalog", "purchaseorder")).resolves.toBe(false);
    });

    it("rejects on any other failure", async () => {
        mocks.fetchModelInfo.mockImplementation(async () => {
            throw new mocks.ModelInfoError(500);
        });
        await expect(mayList("catalog", "purchaseorder")).rejects.toThrow("status 500");
    });
});
