// Recover only the pre-2027 document still held by a returning browser.
// Reload once using a fresh URL, keeping its language and section.
(() => {
  if (!document.querySelector('nav#site-navigation') || document.querySelector('#site')) return
  const url = new URL(location.href)
  if (!/^\/(index\.html)?$/.test(url.pathname) || url.searchParams.get('v') === '1.3.2') return
  const section = {'#main':'#top','#work':'#archive','#experience':'#about','#expertise':'#approach','#ai':'#about'}
  if (Object.hasOwn(section, url.hash)) url.hash = section[url.hash]
  url.searchParams.set('v', '1.3.2')
  location.replace(url.href)
})()
