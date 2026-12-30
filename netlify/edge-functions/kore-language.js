// Netlify Edge Function. Deploy with the site at netlify/edge-functions/kore-language.js.
// Return a language hint only. Never store or forward a visitor's address or location.
export default function language(request, context) {
  const headers = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' }
  if (request.method !== 'GET') {
    return new Response(null, {status: 405, headers: {...headers, Allow: 'GET'}})
  }
  const code = context.geo?.country?.code?.toUpperCase()
  const lang = code === 'TW' ? 'zh' : /^[A-Z]{2}$/.test(code || '') && code !== 'XX' ? 'en' : null
  return Response.json({lang}, {headers})
}
export const config = {path: '/kore-language'}
