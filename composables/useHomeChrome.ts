/**
 * Navbar and footer blocks maintained on the home story in Storyblok, for pages that have no
 * story of their own (Datenschutz) or whose story has no navbar/footer (AGB, Impressum).
 * Await it in the page's <script setup> and pass the blocks to SiteLegalPage.
 */
export async function useHomeChrome() {
  const version = import.meta.dev && useRuntimeConfig().public.storyBlokVersion === 'draft' ? 'draft' : 'published'
  const home = await useAsyncStoryblok('home', { version })

  return {
    navbarBlok: computed(() => home.value?.content?.navBar?.[0]),
    footerBlok: computed(() => home.value?.content?.footer?.[0]),
  }
}
