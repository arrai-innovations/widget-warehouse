<script setup>
import LinkModelView from "@vueda/navigation/link-model-view/LinkModelView.vue";

import { useWidgetFields } from "@/use/useWidgetFields.js";
import DefaultViewList from "@/views/DefaultViewList.vue";

// Model-specific list for catalog.widget. Wraps the app-wide DefaultViewList so
// it inherits the reusable per-row links, then adds a model-specific touch:
// the existing "name" column links to the widget's read view. This keeps the
// "link an existing column" alternative alongside the synthetic "update"
// column that DefaultViewList adds for update-capable models. It also leaves the
// supplier column out for a user who may not list suppliers.
defineProps({
    app: { type: String, required: true },
    model: { type: String, required: true },
});
defineOptions({ inheritAttrs: false });

const displayFields = useWidgetFields("list");
</script>

<template>
    <DefaultViewList v-if="displayFields" v-bind="{ ...$props, ...$attrs }" :display-fields="displayFields">
        <template #[`field(name)`]="{ lookupValue, formatted }">
            <LinkModelView :app="app" :model="model" :pk="lookupValue" view="read">
                {{ formatted }}
            </LinkModelView>
        </template>
        <template v-for="(_, slot) in $slots" #[slot]="slotProps">
            <slot :name="slot" v-bind="slotProps || {}" />
        </template>
    </DefaultViewList>
</template>
