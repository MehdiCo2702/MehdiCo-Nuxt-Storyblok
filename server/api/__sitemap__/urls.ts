import { getStoryPath, isServiceStory } from '../../../utils/storyblokRoutes'

/**
 * Sitemap source: every published Storyblok story that maps to a real route.
 * Registered in nuxt.config.ts under `sitemap.sources`.
 *
 * - home                  -> /
 * - service stories       -> /service/<slug>
 * - other root stories    -> /<slug>   (agb-und-impressum, faq, ueber-uns, ...)
 * - nested non-services   -> skipped (no route renders them)
 * - robots "noindex"      -> skipped
 */

interface StoryblokStory {
  slug: string
  full_slug: string
  published_at?: string | null
  updated_at?: string | null
  tag_list?: string[]
  content?: { robots?: string, body?: Array<{ component?: string }> }
}

const PER_PAGE = 100
const MAX_PAGES = 10

export default defineEventHandler(async () => {
  const token = useRuntimeConfig().public.storyblok?.accessToken as string | undefined
  if (!token) {
    console.error('[sitemap] Storyblok access token missing')
    return []
  }

  const stories: StoryblokStory[] = []
  try {
    for (let page = 1; page <= MAX_PAGES; page++) {
      const res = await $fetch<{ stories: StoryblokStory[] }>('https://api.storyblok.com/v2/cdn/stories', {
        query: { token, version: 'published', per_page: PER_PAGE, page },
      })
      stories.push(...res.stories)
      if (res.stories.length < PER_PAGE) break
    }
  }
  catch (error) {
    console.error('[sitemap] Failed to fetch Storyblok stories:', error)
    return []
  }

  return stories
    .filter((story) => {
      if (story.content?.robots?.includes('noindex')) return false
      if (story.full_slug.includes('/') && !isServiceStory(story)) return false
      return true
    })
    .map(story => ({
      loc: getStoryPath(story),
      lastmod: story.published_at || story.updated_at || undefined,
    }))
})
