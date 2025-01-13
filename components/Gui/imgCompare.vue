<template>
  <div class="diff aspect-video max-w-[32rem]">
    <div class="diff-item-1">
      <img :alt="props.beforeName" :src="props.before" />
    </div>
    <div class="diff-item-2">
      <img :alt="props.afterName" :src="props.after" />
    </div>
    <div class="diff-resizer"></div>
  </div>
</template>

<script lang="ts" setup>

const props = defineProps<{
  before: string
  beforeName: string
  after: string
  afterName: string
}>()

</script>

<style></style>