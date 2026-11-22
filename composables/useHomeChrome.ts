/**
 * Navbar and footer blocks maintained once, on the Home story in Storyblok, and shown on every
 * page (storyblok/Page.vue, the legal pages, Über uns). Editors change them only on Home.
 */
export async function useHomeChrome() {
  const version = useRuntimeConfig().public.storyBlokVersion as 'published' | 'draft' | undefined
  const home = await useAsyncStoryblok('home', { version })

  return {
    navbarBlok: computed(() => home.value?.content?.navBar?.[0]),
    footerBlok: computed(() => home.value?.content?.footer?.[0]),
  }
}
