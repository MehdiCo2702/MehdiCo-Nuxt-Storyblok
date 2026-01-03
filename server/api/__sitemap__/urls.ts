/**
 * Dynamic sitemap handler for Storyblok stories
 * This fetches all published stories from Storyblok and adds them to the sitemap
 * 
 * Customize the 'starts_with' parameter to filter specific folders/routes
 * or remove it to include all stories
 */

export default defineEventHandler(async (event) => {
  const storyblokApi = useStoryblokApi()
  
  try {
    // Fetch all published stories from Storyblok
    const { data } = await storyblokApi.get('cdn/stories', {
      version: 'published',
      // Optional: filter by folder (e.g., 'services/' for service pages)
      // starts_with: 'services/',
    })

    // Map stories to sitemap URLs
    const urls = data.stories
      .filter((story: any) => {
        // Exclude the home page (already in static routes)
        if (story.full_slug === 'home') return false
        
        // Exclude any other pages you don't want in sitemap
        // e.g., if (story.full_slug.startsWith('draft/')) return false
        
        return true
      })
      .map((story: any) => ({
        loc: `/${story.full_slug}`,
        lastmod: story.published_at || story.created_at,
        
        // Optional: Set priority based on story importance
        // Higher priority (0.8-1.0) for main pages, lower (0.3-0.7) for others
        _sitemap: story.full_slug.includes('services') ? 'pages' : 'pages',
      }))
      
    return urls
  } catch (error) {
    console.error('Error fetching Storyblok stories for sitemap:', error)
    return []
  }
})
