# OG Image Generation Setup

This project uses `nuxt-og-image` (part of `@nuxtjs/seo`) to automatically generate Open Graph images for social media sharing.

## How It Works

The OG Image module uses **Satori** to convert Vue components into SVG, then renders them as PNG images at `/__og-image__/image/{path}/og.png`.

## Custom Template

We created a custom OG Image template: `components/OgImage/MehdiCo.vue`

### Features:
- **MehdiCo branding** with logo and tagline
- **Dynamic title and description** from Storyblok
- **Service type badge** (optional)
- **Location footer** (Berlin & Brandenburg)
- **Gradient background** (blue theme)
- **Standard size**: 1200x630px (optimal for all platforms)

### Template Props:
```typescript
{
  title: string          // Page/service title (REQUIRED)
  description?: string   // Short description
  image?: string        // Not used in template, but available
  serviceType?: string  // e.g., "Umzug", "Renovierung"
}
```

## Usage in Pages

The `useStoryblokSeo()` composable automatically generates OG images:

```vue
<script setup lang="ts">
const story = await useAsyncStoryblok('my-page')

// This automatically creates an OG image from your template
useStoryblokSeo(story.value)
</script>
```

### What Gets Passed to Template:
- `title`: From `story.content.seo_title` or `story.name`
- `description`: From `story.content.seo_description` or `story.content.description`
- `serviceType`: From `story.content.service_type` (optional Storyblok field)

## Storyblok Fields (Optional)

Add these fields to your Storyblok content types to customize OG images:

1. **service_type** (Text field)
   - Example values: "Umzug", "Renovierung", "Entrümpelung"
   - Shows as a badge in the OG image
   - Optional - leave empty for pages without service types

## Testing OG Images

### 1. View Generated Images
Visit the OG image URL pattern:
```
https://localhost:3000/__og-image__/image/og.png         # Homepage
https://localhost:3000/__og-image__/image/umzug/og.png   # /umzug page
```

### 2. Debug Mode
Enable debug mode in `nuxt.config.ts`:
```typescript
ogImage: {
  enabled: true,
  debug: true, // Shows detailed generation logs
}
```

### 3. Test with Social Media Tools
- **Facebook Sharing Debugger**: https://developers.facebook.com/tools/debug/
- **Twitter Card Validator**: https://cards-dev.twitter.com/validator
- **LinkedIn Post Inspector**: https://www.linkedin.com/post-inspector/

## Creating Additional Templates

You can create multiple OG image templates for different page types:

### Example: Service-Specific Template
```bash
# Create new template
components/OgImage/Service.vue
```

```vue
<script setup lang="ts">
defineProps<{
  serviceName: string
  priceRange?: string
  features: string[]
}>()
</script>

<template>
  <div class="w-full h-full bg-gradient-to-br from-green-500 to-blue-600 p-16">
    <h1>{{ serviceName }}</h1>
    <p v-if="priceRange">Ab {{ priceRange }}</p>
    <ul>
      <li v-for="feature in features">✓ {{ feature }}</li>
    </ul>
  </div>
</template>
```

### Use in Page:
```vue
<script setup lang="ts">
const story = await useAsyncStoryblok('umzug')

// Override default template
defineOgImage({
  component: 'Service', // Use OgImage/Service.vue
  props: {
    serviceName: 'Umzugsservice',
    priceRange: '89€',
    features: ['Professionell', 'Versichert', 'Schnell']
  }
})
</script>
```

## Styling Notes

### Supported CSS:
- ✅ Flexbox
- ✅ TailwindCSS utility classes
- ✅ Basic text styles (font-size, color, weight)
- ✅ Gradients
- ✅ Padding, margin, gap

### NOT Supported:
- ❌ External images (must be base64 or inline)
- ❌ Custom fonts (uses system fonts)
- ❌ Complex animations
- ❌ CSS Grid (limited support)
- ❌ `backdrop-filter` (visual only in browser)

### Best Practices:
1. **Keep it simple**: Text, colors, and basic shapes work best
2. **Use emojis**: They render perfectly (🏠📍📞)
3. **Test early**: Generate and view the image to ensure it looks good
4. **Readable text**: Use large font sizes (3xl+) for readability
5. **High contrast**: Ensure text is readable on background

## Performance

- Images are **cached** after first generation
- Generation happens **at request time** (not build time)
- Cache is stored in `.nuxt/og-image/`
- In production, use a CDN to cache generated images

## Troubleshooting

### Image Not Generating
1. Check `nuxt.config.ts` - `ogImage.enabled: true`
2. Ensure component exists: `components/OgImage/MehdiCo.vue`
3. Check browser console for errors
4. Enable debug mode: `ogImage.debug: true`

### Component Not Found Error
- Component name in `defineOgImage({ component: 'MehdiCo' })` must match filename
- Path is automatically `components/OgImage/{ComponentName}.vue`
- Name is case-sensitive

### Styling Issues
- Satori has limited CSS support - test your template
- Use inline Tailwind classes, not `<style>` blocks
- Avoid complex layouts - flex is your friend

### Empty/Broken Image
- Check props are being passed correctly
- Ensure `title` prop exists (required)
- View `/__og-image__/image/og.png` directly to debug

## Resources

- [Nuxt OG Image Docs](https://nuxtseo.com/og-image/getting-started/introduction)
- [Satori Playground](https://og-playground.vercel.app/)
- [OG Image Best Practices](https://www.opengraph.xyz/guides/best-practices)

## What About `useSchemaOrg`?

`useSchemaOrg` is a **separate feature** (currently commented out in `useStoryblokSeo.ts`).

### What It Does:
Adds **structured data (JSON-LD)** to your page for rich search results:
- ⭐ Star ratings in search results
- 📅 Article publish dates
- 💰 Product prices
- 👤 Author information
- 🍞 Breadcrumb trails

### Should You Enable It?
**Enable if**:
- You want rich snippets in Google search
- You have time to add Schema.org fields to Storyblok
- You want better search engine understanding

**Skip if**:
- You're using Storyblok free tier and don't want extra fields
- Basic SEO (title, description, OG) is enough for now
- You'll add it later as an enhancement

### How to Enable:
1. Uncomment the code in `useStoryblokSeo.ts`
2. Add Schema.org fields to Storyblok (article_type, author_name, etc.)
3. Populate the fields in your stories

**Note**: Schema.org is **optional** - your site will rank fine without it. It's just an enhancement for rich results.
