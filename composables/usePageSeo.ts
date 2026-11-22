/**
 * SEO tags for pages that are not driven by a Storyblok story's SEO fields
 * (Datenschutz, AGB, Impressum): title, description, canonical, og:url and OG image.
 */
export function usePageSeo({ path, title, description }: { path: string, title: string, description: string }) {
  const canonicalUrl = `${String(useSiteConfig().url || '').replace(/\/+$/, '')}${path}`

  defineOgImage({ component: 'MehdiCo', props: { title, description } })
  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogUrl: canonicalUrl,
  })
  useHead({ link: [{ rel: 'canonical', href: canonicalUrl }] })
}
