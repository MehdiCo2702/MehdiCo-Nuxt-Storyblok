# Nuxt SEO Setup Guide for MehdiCo with Storyblok

This guide explains how to use Nuxt SEO with Storyblok (free plan) to manage your site's SEO.

## Overview

You're using `@nuxtjs/seo` which includes 6 modules:
- ✅ **Sitemap** - Auto-generates `/sitemap.xml`
- ✅ **Robots** - Auto-generates `/robots.txt`
- ✅ **Schema.org** - Generates JSON-LD structured data
- ⚠️ **OG Image** - Dynamic Open Graph images (optional, can be disabled)
- ✅ **SEO Utils** - Helper utilities for meta tags
- ✅ **Link Checker** - Validates links during build

## Step 1: Configure Site-Wide Settings ✅ DONE

Already configured in `nuxt.config.ts`:

```ts
site: {
  url: 'https://www.mehdi-co.com',
  name: 'MehdiCo',
  description: 'Ihr vertrauenswürdiger Partner für Umzugs- und Handwerksdienstleistungen',
  defaultLocale: 'de',
}
```

## Step 2: Add SEO Fields to Storyblok Components

In your Storyblok space, add these fields to your content types:

### For Page Component (and other main components):

1. **seo_title** (Text field)
   - Used for `<title>` tag
   - If empty, falls back to story name

2. **seo_description** (Textarea)
   - Used for meta description
   - Recommended: 150-160 characters

3. **og_image** (Asset field)
   - Open Graph image for social sharing
   - Recommended size: 1200x630px

4. **og_title** (Text field) - Optional
   - Custom title for social media
   - Falls back to seo_title

5. **og_description** (Textarea) - Optional
   - Custom description for social media
   - Falls back to seo_description

6. **keywords** (Text field) - Optional
   - Comma-separated keywords

7. **robots** (Text field) - Optional
   - Options: "index, follow" (default) or "noindex, nofollow"
   - Use "noindex" for pages you don't want in search results

### Field Structure Example:
```
Component: Page
└── Tab: SEO
    ├── seo_title (Text)
    ├── seo_description (Textarea)
    ├── og_image (Asset)
    ├── og_title (Text)
    ├── og_description (Textarea)
    ├── keywords (Text)
    └── robots (Text)
```

## Step 3: Use the SEO Composable in Your Pages

A composable has been created at `composables/useStoryblokSeo.ts`.

### Update your pages to use it:

**Example: `pages/index.vue`**
```vue
<script setup lang="ts">
const config = useRuntimeConfig()
const version = config.public.storyBlokVersion as 'published' | 'draft' | undefined
const story = await useAsyncStoryblok('home', { version })

// Add this line to handle SEO
useStoryblokSeo(story.value)
</script>

<template>
  <StoryblokComponent v-if="story" :blok="story.content" />
</template>
```

**Example: `pages/[id].vue`**
```vue
<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const version = config.public.storyBlokVersion as 'published' | 'draft' | undefined

const story = await useAsyncStoryblok(route.params.id as string, { 
  version,
  resolve_relations: ['service.related_services']
})

// Add SEO handling
useStoryblokSeo(story.value)
</script>

<template>
  <StoryblokComponent v-if="story" :blok="story.content" />
</template>
```

## Step 4: Configure Sitemap for Dynamic Routes

If you have dynamic service pages, you need to tell the sitemap about them:

Create `server/api/__sitemap__/urls.ts`:

```ts
export default defineEventHandler(async (event) => {
  const storyblokApi = useStoryblokApi()
  
  try {
    const { data } = await storyblokApi.get('cdn/stories', {
      version: 'published',
      starts_with: 'services/', // Adjust based on your folder structure
    })

    return data.stories.map((story: any) => ({
      loc: `/${story.full_slug}`,
      lastmod: story.published_at,
    }))
  } catch (error) {
    console.error('Error fetching stories for sitemap:', error)
    return []
  }
})
```

**Note**: The Nuxt Sitemap module will automatically detect this handler.

## Step 5: Configure Robots.txt (Optional)

By default, all routes are allowed. To block specific routes:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  robots: {
    disallow: [
      '/admin',
      '/api',
      '/emailpreview', // Your email preview page
    ],
  },
})
```

## Step 6: Schema.org Setup (Optional but Recommended)

Set up your business identity in `nuxt.config.ts`:

```ts
schemaOrg: {
  identity: {
    type: 'Organization',
    name: 'MehdiCo',
    url: 'https://www.mehdi-co.com',
    logo: 'https://www.mehdi-co.com/logoHeart.svg',
    sameAs: [
      // Add your social media profiles
      // 'https://www.facebook.com/mehdi-co',
      // 'https://www.instagram.com/mehdi-co',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['German'],
    },
  },
}
```

## Step 7: Disable OG Image Module (Optional)

If you don't need dynamic OG image generation:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  ogImage: {
    enabled: false,
  },
})
```

## Testing Your Setup

1. **Sitemap**: Visit `http://localhost:3000/sitemap.xml`
2. **Robots**: Visit `http://localhost:3000/robots.txt`
3. **Meta Tags**: Check page source or use browser DevTools
4. **Schema.org**: Use [Google's Rich Results Test](https://search.google.com/test/rich-results)
5. **Open Graph**: Use [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)

## Common Storyblok SEO Patterns

### Pattern 1: Service Pages with Custom Titles
```ts
// In Storyblok content:
seo_title: "Umzugsservice Berlin | MehdiCo"
seo_description: "Professioneller Umzugsservice in Berlin und Brandenburg..."
```

### Pattern 2: Location-Based SEO
```ts
// For multi-location pages:
seo_title: `${service_name} in ${location} | MehdiCo`
```

### Pattern 3: Fallback Chain
The composable uses this fallback priority:
1. `seo_title` → Story name
2. `seo_description` → Content description
3. `og_image` → Default site image

## Advanced: Per-Route SEO in Storyblok

You can create a Storyblok component called "SEO Settings" and nest it in your pages:

```ts
// Component: seo_settings.vue
<script setup lang="ts">
defineProps({ blok: Object })
// This component is invisible, just holds SEO data
</script>
```

Then in your page, extract it:
```ts
const seoSettings = story.value.content.body.find(
  (item: any) => item.component === 'seo_settings'
)
```

## Troubleshooting

### Issue: Sitemap not generating
- Make sure you've built the site (`bun run build`)
- Check `/.output/public/sitemap.xml`

### Issue: Meta tags not updating
- Clear Nuxt cache: Delete `.nuxt` folder and restart
- Check if composable is being called in `<script setup>`

### Issue: Storyblok preview not showing meta
- Meta tags only visible in published version
- Use browser DevTools to inspect

## Next Steps

1. ✅ Add SEO fields to your Storyblok components
2. ✅ Update all your page components to use `useStoryblokSeo()`
3. ✅ Configure dynamic sitemap if needed
4. ✅ Test with real content in Storyblok
5. ✅ Deploy and verify in production

## Resources

- [Nuxt SEO Docs](https://nuxtseo.com/)
- [Storyblok SEO Guide](https://www.storyblok.com/docs/guide/in-depth/seo)
- [Google Search Central](https://developers.google.com/search)
