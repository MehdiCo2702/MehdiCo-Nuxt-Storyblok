<template>
  <div>
    <GuiRichTextRenderer :text="richText" />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  blok: any
}>()

const fallbackText = `<p>MehdiCo ist Ihr zuverlässiger Partner in Berlin für Renovierung, Sanierung, Entrümpelung und Hausmeisterservice. Wir stehen für saubere Arbeit, faire Preise und schnelle Umsetzung. Kundenzufriedenheit und Qualität haben bei uns höchste Priorität. Ob Wohnung, Haus oder Gewerbe – wir unterstützen Sie professionell und zuverlässig bei kleinen und großen Projekten. Kontaktieren Sie uns gerne für ein unverbindliches Angebot.</p>`

const richText = computed(() => {
  if (props.blok?.richTextField) {
    return renderRichText(props.blok.richTextField)
  }

  return fallbackText
})
</script>