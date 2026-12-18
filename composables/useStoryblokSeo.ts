/**
 * Composable to handle SEO metadata from Storyblok stories
 * Integrates with Nuxt SEO modules (sitemap, robots, schema.org, og-image)
 *
 * Features:
 * - Auto-generates OG images using Satori (components/OgImage/MehdiCo.vue)
 * - Sets meta tags for SEO, Open Graph, Twitter Cards
 * - Sets the canonical URL + og:url from the story's public path (utils/storyblokRoutes.ts)
 * - Extends the default schema.org WebPage node
 *
 * Usage in pages:
 * ```ts
 * const story = await useAsyncStoryblok('page-slug', { version })
 * useStoryblokSeo(story.value)
 * ```
 *
 * The page title gets " | MehdiCo" appended by the title template in nuxt.config.ts,
 * so a trailing brand name in the Storyblok seo_title is stripped to avoid duplicates.
 */

interface StoryblokSeoOptions {
  /** Public path of the page. Defaults to getStoryPath(story). */
  path?: string
  /** Title to use when the story has no seo_title. Defaults to story.name. */
  fallbackTitle?: string
}

const BRAND_SUFFIX = /\s*[|–—-]\s*Mehdi-?Co\s*$/i

export function useStoryblokSeo(story: any, options: StoryblokSeoOptions = {}) {
  if (!story) return

  const content = story.content || {}
  const siteUrl = String(useSiteConfig().url || '').replace(/\/+$/, '')
  const canonicalUrl = `${siteUrl}${options.path ?? getStoryPath(story)}`

  const rawTitle: string = content.seo_title || options.fallbackTitle || story.name || ''
  const title = rawTitle.replace(BRAND_SUFFIX, '').replace(/[\s|–—-]+$/, '').trim() || rawTitle
  const description: string | undefined = content.seo_description || (typeof content.description === 'string' ? content.description : undefined)
  const ogTitle: string = content.og_title || title
  const ogDescription: string | undefined = content.og_description || description

  // Dynamic OG image: /__og-image__/image/<path>/og.png (components/OgImage/MehdiCo.vue)
  if (title) {
    defineOgImage({
      component: 'MehdiCo',
      props: {
        title,
        description,
        image: content.og_image?.filename,
        serviceType: content.service_type,
        phone: content.contact_phone,
        email: content.contact_email,
      },
    })
  }

  useSeoMeta({
    title,
    description,
    keywords: content.keywords || undefined,

    // Open Graph (og:image is set by defineOgImage above)
    ogTitle,
    ogDescription,
    ogType: 'website',
    ogUrl: canonicalUrl,

    // Twitter Card (image is set by defineOgImage above)
    twitterCard: 'summary_large_image',
    twitterTitle: content.twitter_title || ogTitle,
    twitterDescription: content.twitter_description || ogDescription,

    // Only override the Nuxt Robots default when the editor set something in Storyblok
    ...(content.robots ? { robots: content.robots } : {}),
  })

  useHead({
    link: [{ rel: 'canonical', href: canonicalUrl }],
  })

  if (options.path?.startsWith('/service/')) {
    const name = story.name || title
    useSchemaOrg([
      {
        '@type': 'Service',
        '@id': canonicalUrl + '#service',
        name, description, url: canonicalUrl,
        provider: { '@id': siteUrl + '/#identity' },
        areaServed: { '@type': 'City', name: 'Berlin' },
      },
      defineBreadcrumb({
        itemListElement: [
          { name: 'Startseite', item: siteUrl + '/' },
          { name, item: canonicalUrl },
        ],
      }),
    ])
  }

  // Extends the WebPage node Nuxt Schema.org already adds (instead of creating a second one)
  useSchemaOrg([
    defineWebPage({
      name: title,
      description,
    }),
  ])
}
