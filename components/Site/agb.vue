<template>
  <div>
    <GuiRichTextRenderer :text="richText" />
  </div>
</template>

<script lang="ts" setup>
const props = defineProps<{
  blok: any;
}>();

const richText = computed(() => renderRichText(props.blok?.richTextField));
</script>
