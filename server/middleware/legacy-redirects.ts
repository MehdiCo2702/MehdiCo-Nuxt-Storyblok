const services = [
  'laminatverlegung', 'fassadenarbeiten', 'moebelmontage', 'reparatur',
  'malerarbeiten', 'wohnungsaufloesung', 'sanitaerdienste',
]
const redirects = new Map(services.map(slug => ['/' + slug, '/service/' + slug] as const))
redirects.set('/fliessenarbeiten', '/service/fliesenarbeiten')
redirects.set('/services/laminatverlegung', '/service/laminatverlegung')

export default defineEventHandler(event => {
  if (event.method !== 'GET' && event.method !== 'HEAD') return
  const { pathname, search } = getRequestURL(event)
  const target = redirects.get(pathname.replace(/\/$/, ''))
  if (target) return sendRedirect(event, target + search, 301)
})
