# Nuxt SEO Quick Reference

## In Storyblok - Add These Fields to Your Components

```
seo_title          (Text)      → Page title
seo_description    (Textarea)  → Meta description
og_image           (Asset)     → Social media image (1200x630px)
og_title           (Text)      → Social title (optional)
og_description     (Textarea)  → Social description (optional)
keywords           (Text)      → Comma-separated keywords
robots             (Text)      → "index, follow" or "noindex, nofollow"
```

## In Vue Pages - Use the Composable

```vue
<script setup lang="ts">
const story = await useAsyncStoryblok('page-slug', { version })

// This one line handles all SEO! 🎉
useStoryblokSeo(story.value)
</script>
```

## Test Your Setup

- Sitemap: http://localhost:3000/sitemap.xml
- Robots: http://localhost:3000/robots.txt
- Meta tags: View page source (Ctrl+U)
- Schema.org: https://search.google.com/test/rich-results
- Open Graph: https://developers.facebook.com/tools/debug/

## What Happens Automatically?

✅ Page titles with fallback to story name
✅ Meta descriptions
✅ Open Graph tags for social sharing
✅ Twitter Card tags
✅ Canonical URLs
✅ Robots meta tags
✅ Schema.org JSON-LD
✅ Sitemap generation
✅ Robots.txt generation

## Common SEO Tasks

### Block a page from search engines
In Storyblok, set `robots` field to: `noindex, nofollow`

### Add keywords
In Storyblok, set `keywords` field to: `umzug, berlin, möbelmontage, küchenmontage`

### Custom social sharing image
In Storyblok, upload image to `og_image` field (1200x630px recommended)

### Custom social sharing text
In Storyblok, set `og_title` and `og_description` fields

## Files Updated

✅ `nuxt.config.ts` - Added site config
✅ `composables/useStoryblokSeo.ts` - SEO composable created
✅ `pages/index.vue` - Using SEO composable
✅ `pages/[id].vue` - Using SEO composable
✅ `server/api/__sitemap__/urls.ts` - Dynamic sitemap handler
✅ `.github/copilot-instructions.md` - Documented SEO pattern
✅ `NUXT_SEO_SETUP.md` - Complete setup guide

## Next Steps

1. Add SEO fields to Storyblok components (Page, services, etc.)
2. Fill in SEO data for your existing stories
3. Update any other page files to use `useStoryblokSeo(story.value)`
4. Test sitemap and robots.txt
5. Deploy and verify with Google Search Console
