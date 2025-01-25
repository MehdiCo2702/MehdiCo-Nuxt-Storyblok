<template>
  <div class="min-h-screen w-full bg-base-100 p-6 md:p-12">
    <div class="max-w-3xl mx-auto w-full">
      <h1 class="text-3xl md:text-4xl font-bold text-center text-base-content mb-12">
        {{ blok.title }}
      </h1>
      
      <div class="space-y-12">
        <div 
          v-for="(category, index) in blok.category" 
          :key="index" 
          class="space-y-6"
          v-auto-animate
        >
        <div 
            v-if="index !== 0" 
            class="border-b-2 w-full border-base-200 pt-8"
          ></div>
          <h2 class="text-xl md:text-2xl font-semibold text-primary">
            {{ category.title }}
          </h2>
          
          <div class="space-y-4">
            <div
              v-for="(item, itemIndex) in category.qa"
              :key="itemIndex"
              class="bg-base-100 ring-1 ring-base-300 shadow-lg rounded-lg overflow-hidden"
              v-auto-animate
            >
              <button
                class="w-full p-4 md:p-6 text-left flex justify-between items-center"
                @click="toggleItem(category._uid, itemIndex)"
              >
                <span class="text-base-content font-medium pr-4">{{ item.question }}</span>
                <Icon
                  :name="getExpandedState(category._uid, itemIndex) ? 'heroicons:chevron-up' : 'heroicons:chevron-down'"
                  class="w-5 h-5 text-primary flex-shrink-0"
                />
              </button>
              
              <div
                v-if="getExpandedState(category._uid, itemIndex)"
                class="p-4 md:p-6 bg-base-100"
                v-auto-animate
              >
                <p class="text-base-content/80 leading-relaxed">
                  {{ item.answer }}
                </p>
              </div>
            </div>
          </div>
          <!-- <div 
            v-if="index !== blok.category.length - 1" 
            class="border-t-2 w-full border-base-200 pt-8"
          ></div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ blok: any }>();

const expandedItems = ref<{ [key: string]: boolean[] }>({});

function toggleItem(categoryId: string, itemIndex: number) {
  if (!expandedItems.value[categoryId]) {
    expandedItems.value[categoryId] = [];
  }
  expandedItems.value[categoryId][itemIndex] = !expandedItems.value[categoryId][itemIndex];
}

function getExpandedState(categoryId: string, itemIndex: number): boolean {
  return expandedItems.value[categoryId]?.[itemIndex] || false;
}
</script>