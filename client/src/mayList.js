import { ModelInfoError, storeModelInfo } from "@vueda/stores/storeModelInfo.js";

/**
 * Whether the signed-in user may list a model, as the server's model info answers it.
 *
 * Model info lists only the actions the user is permitted. For a model on which the user may
 * perform no action at all, the server refuses model info with a `403`, which also means the
 * user cannot list it. Any other failure rejects.
 *
 * @param {string} app - The app label.
 * @param {string} model - The model name.
 * @returns {Promise<boolean>} Resolves to `true` when model info includes the list action.
 */
export async function mayList(app, model) {
    try {
        const info = await storeModelInfo().fetchModelInfo({ app, model });
        return Boolean(info.actions?.some((action) => action.name === "list"));
    } catch (error) {
        if (error instanceof ModelInfoError && error.response?.status === 403) return false;
        throw error;
    }
}
