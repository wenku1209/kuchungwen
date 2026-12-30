// Resolve the hint on the first HTML response. Only a language code is
// exposed. Explicit language URLs stay entirely on the normal static path.
export default async function home(request, context) {
  if (request.method !== 'GET') return
  const lang = new URL(request.url).searchParams.get('lang') || ''
  if (/^(en|zh|zh-hant|zh-tw)$/i.test(lang)) return
  const code = context.geo?.country?.code?.toUpperCase()
  const hint = code === 'TW' ? 'zh' : 'en'
  const response = await context.next({ sendConditionalRequest: true })
  if (response.status !== 200 && response.status !== 304) return response
  const headers = new Headers(response.headers)
  headers.append('Server-Timing', 'korelang;desc="' + hint + '"')
  headers.set('Cache-Control', 'private, max-age=0, must-revalidate')
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers })
}

export const config = { path: ['/', '/index.html'], onError: 'bypass' }
