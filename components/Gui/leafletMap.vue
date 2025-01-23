<template>
  <div class="aspect-[4/3] w-[85%] place-self-center z-10">
    <LMap :zoom="zoom" :center="center" :use-global-leaflet="false" style="height: 100%; width: 100%;">
      <LTileLayer :url="tileUrl" :attribution="tileAttribution" layer-type="base" name="OpenStreetMap" />
      <LGeoJson :geojson="geojson" :options="regionStyle" @add="fitBounds" />
    </LMap>
  </div>
</template>

<script lang="ts" setup>
import getGeoJson from '../../utils/leafletRegions'

// Map settings
const zoom = ref(6)
const center = ref<[number, number]>([52.5200, 13.4050]) // Centered on Berlin

const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
const tileAttribution =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

// Define the styles for the regions
const regionStyle = {
  color: '#0000ff',
  weight: 1,
  opacity: 0.65,
  fillOpacity: 0.1,
}

const geojson = ref<any>(getGeoJson())

// Function to fit the map bounds to the added regions
const fitBounds = (e: any) => {
  const map = e.target._map
  map.fitBounds(e.target.getBounds())
}
</script>

<style>
/* Custom styles for the map */
.leaflet-container {
  border-radius: 0.5rem;
}
</style>