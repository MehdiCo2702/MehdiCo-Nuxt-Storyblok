<script setup lang="ts">
const props = defineProps<{
  title?: string
  description?: string
  image?: string
  serviceType?: string
  phone?: string
  email?: string
}>()

// Provide fallback for title if not passed
const displayTitle = props.title || 'MehdiCo'
const displayPhone = props.phone || '+49 172 667 8684'
const displayEmail = props.email || 'info@mehdi-co.com'
</script>

<template>
  <div style="display:flex;width:1200px;height:630px;background-color:#102337;color:#fff;position:relative;overflow:hidden;">
    <div style="position:absolute;top:0;left:0;width:1200px;height:12px;background-color:#e1b458;"></div>
    <div style="position:absolute;left:64px;top:65px;font-size:42px;font-weight:800;">MehdiCo</div>
    <div style="position:absolute;left:65px;top:134px;font-size:26px;color:#edca85;">Berlin &amp; Brandenburg</div>
    <img src="https://a.storyblok.com/f/313619/1600x1600/2891dd80e3/mehdico-logo.png" width="230" height="230" alt="MehdiCo" style="position:absolute;right:60px;top:52px;background-color:white;border-radius:20px;" />
    <div :style="{position:'absolute',left:'64px',top:'214px',width:'820px',height:'260px',overflow:'hidden',fontWeight:800,fontSize:displayTitle.length > 57 ? '48px' : '60px',lineHeight:1.13}">{{ displayTitle }}</div>
    <div style="position:absolute;top:498px;left:64px;width:1072px;height:2px;background-color:#496073;"></div>
    <div style="position:absolute;top:535px;left:64px;font-size:34px;font-weight:700;color:#edca85;">{{ displayPhone }}</div>
    <div style="position:absolute;top:538px;right:64px;font-size:30px;">{{ displayEmail }}</div>
  </div>
</template>
