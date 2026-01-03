# MehdiCo Nuxt Storyblok - AI Coding Agent Instructions

## Project Overview
This is a Nuxt 3 website for MehdiCo (German home services company) using Storyblok CMS, TailwindCSS, FlyonUI components, and Pinia for state management. Content is managed entirely through Storyblok's headless CMS.

## Architecture & Data Flow

### Storyblok Integration Pattern
- **Dynamic routing**: Pages fetch content via `useAsyncStoryblok(slug, { version })` where version is `'draft'` or `'published'` from runtime config
- **Component mapping**: Storyblok components in `storyblok/` (e.g., `landing.vue`, `services.vue`) map 1:1 to CMS component names
- **Page structure**: All pages use `Page.vue` component which renders three sections: `navBar`, `body`, and `footer` arrays
- **Story fetching**: `app.vue` fetches all stories on mount and stores in Pinia (`storiesStore`) for navigation

### Route Conventions
- **German character normalization**: Routes auto-convert umlauts (ü→ue, ö→oe, ä→ae, ß→ss) in `onMounted()` via `standardizeTitle()`
- **Dynamic pages**: `[id].vue` and `[service]/[id].vue` handle dynamic Storyblok story routes
- **SEO**: Use `useHead()` with title templates like `${title} - ` (note trailing dash)

### Component Organization
```
components/
├── Gui/         # Reusable UI widgets (contactForm, tabs, cards, notifications)
├── Section/     # Page sections that map to Storyblok bloks (services, prices, faq)
├── Site/        # Layout components (navBar, footer, error pages)
└── Icons/       # Custom icon components
```

### State Management (Pinia)
- **Persisted stores**: All stores use `persist: true` via `pinia-plugin-persistedstate`
- **Key stores**:
  - `storiesStore`: Caches Storyblok stories for navigation
  - `contactFormStore`: Form state & validation logic (VeeValidate)
  - `notificationStore`: Toast notifications with retry logic
  - `themeStore`: Theme switching between 'dark' and 'corporate'
  - `navigationStore`: Mobile nav state and animations

## Development Workflows

### Package Manager
This project uses **Bun** as the package manager. Use `bun` commands instead of `npm`.

### Running the Project
```bash
# Standard development (HTTP)
bun run dev

# HTTPS with local certs (requires localhost.pem & localhost-key.pem)
bun run dev-ssl

# Production build
bun run build
bun run preview

# Install dependencies
bun install
```

### Environment Variables
Required in `.env`:
```
NUXT_storyBlokVersion=draft          # 'draft' for preview, 'published' for production
NUXT_nmHost=smtp.example.com         # Nodemailer SMTP settings
NUXT_nmPort=465
NUXT_nmSecure=true
NUXT_nmUser=your@email.com
NUXT_nmPass=password
```

### Storyblok Development
- Access token is hardcoded in `nuxt.config.ts` (region: EU)
- Use Storyblok Visual Editor: components must include `v-editable="blok"` directive
- Props pattern: All Storyblok components receive `{ blok: Object }` prop

## Code Conventions

### Form Handling Pattern
Contact forms use centralized `useFormHandler()` composable:
1. VeeValidate rules defined as `defineRule('validateX', ...)` calling store validators
2. Store (`contactFormStore`) contains validation logic and state
3. Form component tracks touched states and binds via `defineField()`
4. Submit triggers `/api/contact.post.ts` server endpoint
5. Notifications handled via `notificationStore` with loading/success/error states

### Email System
- Template generation: `utils/emailTemplate.ts` + `emailStyles.ts` + `emailSections.ts`
- Server API: `server/api/contact.post.ts` uses `nuxt-nodemailer` module
- HTML emails built with inline styles for compatibility

### Styling Approach
- **TailwindCSS + FlyonUI**: Use FlyonUI component classes (`btn`, `card`, `input`)
- **Theme system**: Data attribute `data-theme` on `<Html>` element toggles between 'dark'/'corporate'
- **SCSS variables**: Global variables in `assets/css/variables.scss` imported via Vite preprocessor
- **Responsive**: Use `$viewport` from `nuxt-viewport` plugin (e.g., `$viewport.isGreaterOrEquals('desktop')`)

### TypeScript Patterns
- Storyblok types: Define interfaces for blok structures (see `types/consultingTypes.ts`)
- Store types: Export state interfaces (e.g., `ContactFormState`, `Story`)
- Avoid `any` for Storyblok content - define proper types for blok props

### Animation
- Use `v-auto-animate` directive (from `@formkit/auto-animate`) on containers for smooth transitions
- Page/layout transitions: Configured in `app.pageTransition` and `app.layoutTransition`

## Critical Integration Points

### Storyblok ↔ Component Mapping
When adding new Storyblok components:
1. Create component in `storyblok/{name}.vue` matching CMS component name exactly
2. Accept `blok` prop and add `v-editable="blok"`
3. Register automatically via Storyblok module auto-import

### Service Catalog Flow
1. `services.vue` section fetches service cards from Storyblok
2. Extracts titles to populate `contactFormStore.availableServices`
3. Contact form dropdown auto-populates from this store state
4. Links use nested routing: `/service/{cached_url}`

### Map Integration
- Leaflet.js via `@nuxtjs/leaflet` (see `leafletMap.vue`, `mapBox.vue`)
- Service area data: `assets/berlin-brandenburg.json` with GeoJSON regions
- Region utilities: `utils/leafletRegions.ts` for processing

### SEO Integration (Nuxt SEO + Storyblok)
- **Nuxt SEO modules**: Sitemap, Robots, Schema.org, SEO Utils (see `NUXT_SEO_SETUP.md` for full guide)
- **SEO composable**: `useStoryblokSeo()` extracts SEO data from Storyblok stories and applies it
- **Usage pattern**: Call `useStoryblokSeo(story.value)` in page `<script setup>` after fetching story
- **Storyblok fields**: Add `seo_title`, `seo_description`, `og_image`, `keywords`, `robots` fields to content types
- **Site config**: Global SEO settings in `nuxt.config.ts` under `site: { url, name, description, defaultLocale }`
- **Sitemap generation**: Auto-generates for static pages; use `server/api/__sitemap__/urls.ts` for dynamic routes
- **Fallback logic**: SEO fields fall back to story name/content if not provided in Storyblok

## Common Pitfalls

1. **Storyblok version**: Always use `config.public.storyBlokVersion` from runtime config, not hardcoded 'draft'
2. **Route normalization**: German umlauts must be normalized in URLs - use existing `standardizeTitle()` function
3. **Store hydration**: Persisted stores may cause SSR hydration mismatches - use `process.client` checks if needed
4. **Form validation**: Define rules in composable, not in components - validation logic lives in stores
5. **HTTPS dev mode**: SSL certs are optional - config checks file existence before enabling HTTPS

## Testing & Debugging
- No test suite configured - manual testing workflow
- Storyblok preview: Use Visual Editor with `?_storyblok={space_id}` query param
- Email preview: `/emailpreview` page for testing email templates
- Error handling: Custom error page via `error.vue` and `SiteErrorPage` component
