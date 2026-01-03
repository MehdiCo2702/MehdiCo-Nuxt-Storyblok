# Quick Start: OG Images + useSchemaOrg

## ✅ What's Done

### 1. OG Image Generation (Custom Template)
- ✅ Created `components/OgImage/MehdiCo.vue` - Beautiful branded template
- ✅ Configured `nuxt.config.ts` with OG Image settings
- ✅ Updated `useStoryblokSeo()` to auto-generate images using Satori
- ✅ All pages now get custom OG images automatically

### 2. What You Get
Every page automatically has:
- 🎨 Custom 1200x630px OG image with MehdiCo branding
- 📱 Proper meta tags for Facebook, Twitter, LinkedIn
- 🔗 Generated at `/__og-image__/image/{path}/og.png`

---

## 🧪 Testing OG Images

### 1. View Generated Images
Open your dev server and visit:
```
https://localhost:3000/__og-image__/image/og.png
```

This shows the OG image for your homepage!

### 2. Test Other Pages
```
https://localhost:3000/__og-image__/image/umzug/og.png
https://localhost:3000/__og-image__/image/renovierung/og.png
```

### 3. View in Page Source
Visit any page and view source (Ctrl+U), look for:
```html
<meta property="og:image" content="/__og-image__/image/og.png">
```

### 4. Test with Facebook Debugger
1. Deploy to production (or use ngrok for local testing)
2. Visit: https://developers.facebook.com/tools/debug/
3. Enter your URL
4. Click "Scrape Again" to see the OG image preview

---

## 🎨 Customizing OG Images

### Option 1: Add Service Type Badge (Optional)
In Storyblok, add a **text field** called `service_type`:
- For Umzug page: `"Umzug"`
- For Renovierung: `"Renovierung"`
- For Entrümpelung: `"Entrümpelung"`

This shows as a badge in the OG image!

### Option 2: Create Service-Specific Template
Create `components/OgImage/Service.vue` for different styling:

```vue
<script setup lang="ts">
defineProps<{
  title: string
  priceFrom?: string
  features?: string[]
}>()
</script>

<template>
  <div class="w-full h-full bg-green-600 p-16 text-white">
    <h1 class="text-7xl font-bold">{{ title }}</h1>
    <p v-if="priceFrom" class="text-3xl">Ab {{ priceFrom }}</p>
    <ul v-if="features">
      <li v-for="f in features">✓ {{ f }}</li>
    </ul>
  </div>
</template>
```

Then use it in a specific page:
```vue
<script setup lang="ts">
const story = await useAsyncStoryblok('umzug')

// Override default template for this page only
defineOgImage({
  component: 'Service',
  props: {
    title: 'Umzugsservice Berlin',
    priceFrom: '89€',
    features: ['Professionell', 'Versichert', 'Schnell']
  }
})

// Still use the composable for other SEO
useStoryblokSeo(story.value)
</script>
```

---

## 📊 About `useSchemaOrg` (NOW ENABLED!)

### What Is It?
`useSchemaOrg` adds **structured data (JSON-LD)** to your HTML. This helps Google show **rich results** in search.

### ✅ What's Configured:
1. **Organization Identity** (in `nuxt.config.ts`):
   - Business name, URL, logo
   - Address (Berlin)
   - Service areas (Berlin & Brandenburg)

2. **WebPage Schema** (in `useStoryblokSeo` composable):
   - Automatically added to every page
   - Includes page name, description, and URL

### Examples of Rich Results You Can Get:
- ⭐ **Star ratings** for reviews
- 📅 **Publish dates** for articles  
- 💰 **Product prices** in search results
- 👤 **Author info** under blog posts
- 🍞 **Breadcrumb trails**
- 🏢 **Organization details** (your business info in Google)

### How It Works Now:
Every page automatically gets:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "name": "MehdiCo",
      "url": "https://www.mehdi-co.com",
      ...
    },
    {
      "@type": "WebPage",
      "name": "Your Page Title",
      "description": "Your page description",
      ...
    }
  ]
}
</script>
```

### Adding More Schema Types:

You can override in specific pages for richer data. For example, for service pages:

```vue
<script setup lang="ts">
const story = await useAsyncStoryblok('umzug')

// Basic SEO (includes default WebPage schema)
useStoryblokSeo(story.value)

// Override with Service schema for this page
useSchemaOrg([
  {
    '@type': 'Service',
    serviceType: 'Umzugsservice',
    provider: {
      '@type': 'Organization',
      name: 'MehdiCo',
    },
    areaServed: ['Berlin', 'Brandenburg'],
    offers: {
      '@type': 'Offer',
      price: '89',
      priceCurrency: 'EUR',
    },
  },
])
</script>
```

### Verifying It Works:
1. **View Page Source**: Look for `<script type="application/ld+json">` near `</body>`
2. **Google Rich Results Test**: https://search.google.com/test/rich-results
3. **Nuxt DevTools**: Open DevTools → Schema.org tab to see generated schema

### Should You Add More?

**Already working:**
- ✅ Organization identity (business info)
- ✅ WebPage schema (all pages)

**Consider adding later:**
- 📝 **Article schema** for blog posts (if you add a blog)
- ⭐ **AggregateRating schema** for reviews
- 🛍️ **Service/Product schema** for service detail pages
- 🍞 **BreadcrumbList** for better navigation in search results

---

## 🚀 Current Setup Summary

| Feature | Status | Notes |
|---------|--------|-------|
| **OG Image Generation** | ✅ Done | Auto-generates for all pages |
| **Meta Tags** | ✅ Done | Title, description, OG, Twitter |
| **Sitemap** | ✅ Done | Dynamic from Storyblok |
| **Robots.txt** | ✅ Done | Auto-generated |
| **Canonical URLs** | ✅ Done | Set based on story slug |
| **Schema.org** | ⏸️ Optional | Commented out, enable later |

---

## 📝 Next Steps

1. **Test OG Images**: Visit `/__og-image__/image/og.png` 
2. **View in Browser**: Check page source for meta tags
3. **Optional**: Add `service_type` field to Storyblok
4. **Deploy**: Push to production and test with Facebook Debugger
5. **Later**: Enable `useSchemaOrg` if you want rich results

---

## 🐛 Troubleshooting

### OG Image Not Showing
1. Check `nuxt.config.ts` - `ogImage.enabled: true` ✅
2. Visit `/__og-image__/image/og.png` directly
3. Enable debug: `ogImage.debug: true`

### TypeScript Error: "Cannot find name 'defineOgImage'"
- This is **normal** - it's auto-imported by Nuxt at runtime
- The app works fine, TypeScript just doesn't know about it yet
- You can ignore this error or add `// @ts-expect-error` above it

### Styling Not Working in OG Image
- Satori has limited CSS support
- Use Tailwind utility classes only
- Avoid complex layouts - stick to flexbox
- Test by viewing the generated image directly

---

## 📚 Resources

- [Full OG Image Guide](./OG_IMAGE_SETUP.md)
- [Nuxt SEO Setup](./NUXT_SEO_SETUP.md)
- [Nuxt OG Image Docs](https://nuxtseo.com/og-image)
- [Satori Playground](https://og-playground.vercel.app/) - Test your templates
