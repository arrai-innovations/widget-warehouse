import { useModelConfig } from "@vueda/use/useModelConfig.js";
import { computedAsync } from "@vueuse/core";
import { computed } from "vue";

import { mayList } from "@/mayList.js";

/**
 * The widget fields that a view shows to the signed-in user.
 *
 * The server sends only a supplier's primary key to a user who may not list suppliers, so
 * `supplier` is left out for that user. When the permission check fails, the field stays in.
 *
 * @param {string} view - The view whose model config names the fields, such as `list`.
 * @returns {import('vue').ComputedRef<string[]|null>} The field names. The value is `null` until
 *  the model config and the permission are known.
 */
export function useWidgetFields(view) {
    const modelConfig = useModelConfig("catalog", "widget", view);
    const showSupplier = computedAsync(() => mayList("catalog", "supplier").catch(() => true), null);

    return computed(() => {
        if (modelConfig.loading || showSupplier.value === null) return null;
        return modelConfig.config.displayFields.filter((name) => name !== "supplier" || showSupplier.value);
    });
}
