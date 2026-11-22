/**
 * Single source of truth for mapping Storyblok stories to public URLs.
 * Used by the pages (canonical URLs + redirects) and by the sitemap source
 * in server/api/__sitemap__/urls.ts, so both always agree.
 *
 * Storyblok stores every story at the root (e.g. `kuechenmontage`), but service
 * pages are served under `/service/<slug>`.
 */

interface StoryLike {
  slug?: string
  full_slug?: string
  tag_list?: string[]
  content?: { body?: Array<{ component?: string }> }
}

/** A story is a service page if it is tagged "services" or renders a serviceInfo block. */
export function isServiceStory(story: StoryLike | null | undefined): boolean {
  if (!story) return false
  if (story.tag_list?.includes('services')) return true
  return !!story.content?.body?.some(blok => blok?.component === 'serviceInfo')
}

/** Public path for a story, e.g. `/`, `/faq`, `/service/kuechenmontage`. */
export function getStoryPath(story: StoryLike | null | undefined): string {
  const fullSlug = (story?.full_slug || '').replace(/^\/+|\/+$/g, '')
  if (!fullSlug || fullSlug === 'home') return '/'
  if (isServiceStory(story)) return `/service/${story?.slug || fullSlug.split('/').pop()}`
  return `/${fullSlug}`
}

/**
 * Former combined story holding both the AGB and the Impressum block. Its content is shown on
 * /agb and /impressum until dedicated "agb" and "impressum" stories exist in Storyblok.
 */
export const LEGACY_LEGAL_STORY = 'agb-und-impressum'

/** Stories whose content is served on several pages instead of their own path. */
const SPLIT_STORY_PATHS: Record<string, string[]> = {
  [LEGACY_LEGAL_STORY]: ['/agb', '/impressum'],
}

/** All public paths a story's content appears on (usually just getStoryPath). */
export function getStoryPaths(story: StoryLike | null | undefined): string[] {
  const fullSlug = (story?.full_slug || '').replace(/^\/+|\/+$/g, '')
  return SPLIT_STORY_PATHS[fullSlug] ?? [getStoryPath(story)]
}

/** First block in a story's body with the given component name. */
export function findBodyBlok<T = any>(story: { content?: { body?: any[] } } | null | undefined, component: string): T | undefined {
  return story?.content?.body?.find(blok => blok?.component === component)
}

/** Normalises a URL segment to a Storyblok slug: lowercase, umlauts transliterated. */
export function normalizeSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
}
