/**
 * Composable to handle SEO metadata from Storyblok stories
 * Integrates with Nuxt SEO modules (sitemap, robots, schema.org, og-image)
 * 
 * Features:
 * - Auto-generates OG images using Satori (components/OgImage/MehdiCo.vue)
 * - Sets meta tags for SEO, Open Graph, Twitter Cards
 * - Configures robots directives
 * - Sets canonical URLs
 * 
 * Usage in pages:
 * ```ts
 * const story = await useAsyncStoryblok('page-slug', { version })
 * useStoryblokSeo(story.value)
 * ```
 * 
 * @param story - Storyblok story object
 */

interface StoryblokSeoData {
  title?: string
  description?: string
  og_image?: string
  og_title?: string
  og_description?: string
  twitter_image?: string
  twitter_title?: string
  twitter_description?: string
  keywords?: string
  robots?: string // e.g., "index, follow" or "noindex, nofollow"
}

export function useStoryblokSeo(story: any) {
  if (!story) return

  // Build canonical URL once (DRY principle)
  const canonicalUrl = `https://www.mehdi-co.com${story.full_slug === 'home' ? '' : `/${story.full_slug}`}`

  // Extract SEO data from story
  // You can customize these paths based on your Storyblok structure
  const seoData: StoryblokSeoData = {
    title: story.content?.seo_title || story.name,
    description: story.content?.seo_description || story.content?.description,
    og_image: story.content?.og_image?.filename,
    og_title: story.content?.og_title,
    og_description: story.content?.og_description,
    twitter_image: story.content?.twitter_image?.filename,
    twitter_title: story.content?.twitter_title,
    twitter_description: story.content?.twitter_description,
    keywords: story.content?.keywords,
    robots: story.content?.robots,
  }

  // Set page title
  const title = seoData.title || story.name
  
  // Define custom OG Image using Satori template
  // This generates a dynamic image at /__og-image__/image/{path}/og.png
  // Only define if we have a title (required prop)
  if (title) {
    defineOgImage({
      component: 'MehdiCo', // Uses components/OgImage/MehdiCo.vue
      props: {
        title,
        description: seoData.description,
        image: seoData.og_image,
        serviceType: story.content?.service_type, // Optional: add this field to Storyblok
        phone: story.content?.contact_phone,
        email: story.content?.contact_email,
      },
    })
  }
  
  // Set SEO meta tags using useSeoMeta (Nuxt SEO Utils)
  useSeoMeta({
    title,
    description: seoData.description,
    keywords: seoData.keywords,
    
    // Open Graph (OG Image is auto-set by defineOgImage above)
    ogTitle: seoData.og_title || title,
    ogDescription: seoData.og_description || seoData.description,
    ogType: 'website',
    
    // Twitter Card (image is auto-set from OG image)
    twitterCard: 'summary_large_image',
    twitterTitle: seoData.twitter_title || seoData.og_title || title,
    twitterDescription: seoData.twitter_description || seoData.og_description || seoData.description,
    
    // Robots
    robots: seoData.robots || 'index, follow',
  })

  // Set canonical URL based on story slug
  useHead({
    link: [
      {
        rel: 'canonical',
        href: canonicalUrl,
      },
    ],
  })

  // Add Schema.org structured data for rich search results
  // This helps Google show enhanced search snippets (ratings, breadcrumbs, etc.)
  useSchemaOrg([
    {
      '@type': 'WebPage',
      name: title,
      description: seoData.description,
      url: canonicalUrl,
    },
  ])
}
