<template>
  <div>
    
  </div>
</template>

<script lang="ts" setup>
import { useRouter, useRoute } from 'vue-router'
import { onMounted } from 'vue'

const router = useRouter()
const route = useRoute()

onMounted(() => {
  const params = route.params
  if (Object.keys(params).length === 1 || (Object.keys(params).length === 2 && !params.id)) {
    router.push('/')
  }
})
</script>

<style>

</style>