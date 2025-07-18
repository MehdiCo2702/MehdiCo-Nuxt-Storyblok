<template>
  <nav class="tabs space-x-1 overflow-x-auto" aria-label="Tabs" role="tablist" aria-orientation="horizontal">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      :id="tab.buttonId"
      :data-tab="tab.panelId"
      :aria-controls="tab.panelId"
      :aria-selected="activeTab === tab.id"
      class="grow btn btn-text active-tab:bg-primary active-tab:text-white hover:text-primary hover:bg-primary/20"
      :class="{ 'active': activeTab === tab.id }"
      @click="activeTab = tab.id"
      role="tab"
    >
      {{ tab.label }}
    </button>
  </nav>
  <div class="mt-3">
    <div
      v-for="tab in tabs"
      :key="tab.panelId"
      :id="tab.panelId"
      role="tabpanel"
      :aria-labelledby="tab.buttonId"
      v-show="activeTab === tab.id"
    >
      <slot :name="tab.slot" />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  tabs: Array<{ id: string; label: string; buttonId: string; panelId: string; slot: string }>
}>()
const activeTab = ref(props.tabs[0]?.id || '')
</script>

<!-- 
example usage of component:
    <div class="container mx-auto px-4 py-8">
      <Tabs
        :tabs="[
          { id: 'agb', label: 'AGB', buttonId: 'tabs-fill-item-1', panelId: 'tabs-fill-1', slot: 'agb' },
          { id: 'impressum', label: 'Impressum', buttonId: 'tabs-fill-item-2', panelId: 'tabs-fill-2', slot: 'impressum' }
        ]"
      >
        <template #agb>
          content here
        </template>
        <template #impressum>
          content here
        </template>

        or use components
        <template #agb>
          <SiteAgb />
        </template>
        <template #impressum>
          <SiteImpressum />
        </template>
      </Tabs>
    </div>
-->