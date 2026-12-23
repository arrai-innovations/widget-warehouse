<script setup>
import { useWidgetFields } from "@/use/useWidgetFields.js";
import DefaultViewRead from "@/views/DefaultViewRead.vue";

// Model-specific read view for catalog.widget. It leaves the supplier out for a user
// who may not list suppliers.
defineProps({
    app: { type: String, required: true },
    model: { type: String, required: true },
    pk: { type: [String, Number], required: true },
});
defineOptions({ inheritAttrs: false });

const fields = useWidgetFields("read");
</script>

<template>
    <DefaultViewRead v-if="fields" v-bind="{ ...$props, ...$attrs }" :fields="fields">
        <template v-for="(_, slot) in $slots" #[slot]="slotProps">
            <slot :name="slot" v-bind="slotProps || {}" />
        </template>
    </DefaultViewRead>
</template>
