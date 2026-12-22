<script setup lang="ts">
import { useHelpers } from "@/composables/helpers.ts";
import { useProducts } from "@/composables/products.ts";
import { useField, useForm } from "vee-validate";
import { onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import { toast } from "vue3-toastify";
import FormActions from "../common/FormActions.vue";

interface Props {
  open: boolean;
  id: number;
  currentPublished: boolean;
}

const props = defineProps<Props>();

const emits = defineEmits(["change", "close"]);

const loading = ref(false);
const processing = ref(false);

const { errorMessage } = useHelpers();
const { handleSubmit, resetForm } = useForm({});
const { changeProductPublished } = useProducts();
const { t } = useI18n();

const published = useField<boolean>("published", {});

const submit = handleSubmit(async (event) => {
  processing.value = true;
  try {
    const data = {
      published: event.published,
    };
    await changeProductPublished(props.id, data);

    toast.success(t("product.publishedChangedSuccessfully"));

    emits("change");
    resetForm();
  } catch (error: any) {
    // if (error) {
    toast.error(errorMessage(error));
  } finally {
    processing.value = false;
  }
});

onMounted(() => {
  published.value.value = props.currentPublished;
});
</script>

<template>
  <v-dialog :model-value="open" max-width="400" persistent transition="scale">
    <v-card :loading="loading">
      <v-card-title class="text-center">
        {{ t("products.changePublished") }}
      </v-card-title>

      <v-card-text>
        <v-form>
          <v-switch
            class="mt-2"
            v-model="published.value.value"
            :error-messages="t(published.errorMessage.value || '')"
            :label="`${t('common.published')}`"
          />
        </v-form>

        <FormActions
          :processing="processing"
          @confirm="submit"
          @reject="$emit('close')"
        />
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<style scoped></style>
