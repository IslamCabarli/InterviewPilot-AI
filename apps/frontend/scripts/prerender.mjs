import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = resolve(__dirname, '..')
const distDir = resolve(rootDir, 'dist')
const ssrEntryPath = resolve(rootDir, 'dist-ssr', 'entry-prerender.js')

const DEFAULT_SITE_URL = 'https://interviewpilotai.tech'
const siteUrl = (process.env.VITE_SITE_URL || DEFAULT_SITE_URL).trim().replace(/\/+$/, '') || DEFAULT_SITE_URL

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function injectSeoIntoHtml(templateHtml, appHtml, seo, pathname) {
  const pageUrl = seo.canonicalUrl ?? `${siteUrl}${pathname === '/' ? '/' : pathname}`
  let html = templateHtml

  html = html.replace(/<html\s+lang="[^"]*"/i, () => `<html lang="${escapeHtml(seo.lang)}"`)
  html = html.replace(/<title>[\s\S]*?<\/title>/i, () => `<title>${escapeHtml(seo.title)}</title>`)

  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta name="description" content="${escapeHtml(seo.description)}" />`,
  )
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta name="robots" content="${escapeHtml(seo.robots)}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="og:locale" content="${escapeHtml(seo.ogLocale)}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="og:url" content="${escapeHtml(pageUrl)}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
  )
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
  )
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`,
  )
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    () => `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`,
  )

  // Replace canonical link
  if (seo.canonicalUrl) {
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      () => `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`,
    )
  } else {
    html = html.replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, '')
  }

  // Replace hreflang alternate links
  html = html.replace(/\s*<link\s+rel="alternate"\s+hreflang="[^"]*"\s+href="[^"]*"\s*\/?>/gi, '')
  if (Array.isArray(seo.alternates) && seo.alternates.length > 0) {
    const altTags = seo.alternates
      .map(
        (alt) =>
          `  <link rel="alternate" hreflang="${escapeHtml(alt.hrefLang)}" href="${escapeHtml(alt.href)}" />`,
      )
      .join('\n')
    html = html.replace(
      /(<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>)/i,
      (match) => `${match}\n${altTags}`,
    )
  }

  // Replace or remove JSON-LD structured data so homepage schema does not leak onto other pages
  if (seo.jsonLd) {
    const jsonString = JSON.stringify(seo.jsonLd).replaceAll('</script', '<\\/script')
    html = html.replace(
      /<script\s+type="application\/ld\+json"\s+data-seo-schema="true">[\s\S]*?<\/script>/i,
      () => `<script type="application/ld+json" data-seo-schema="true">${jsonString}</script>`,
    )
  } else {
    html = html.replace(
      /\s*<script\s+type="application\/ld\+json"\s+data-seo-schema="true">[\s\S]*?<\/script>/i,
      '',
    )
  }

  // Remove SPA fallback <noscript> since #root now contains complete prerendered HTML
  html = html.replace(/\s*<noscript>[\s\S]*?<\/noscript>/i, '')

  // Inject prerendered React DOM inside #root
  html = html.replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)

  return html
}

function buildSitemapXml(routes) {
  const today = new Date().toISOString().slice(0, 10)
  const landingPaths = new Set(['/', '/en', '/ru'])
  const hreflangBlock = [
    `    <xhtml:link rel="alternate" hreflang="az" href="${siteUrl}/" />`,
    `    <xhtml:link rel="alternate" hreflang="en" href="${siteUrl}/en" />`,
    `    <xhtml:link rel="alternate" hreflang="ru" href="${siteUrl}/ru" />`,
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/" />`,
  ].join('\n')

  const entries = routes
    .map(({ path, changefreq, priority }) => {
      const loc = path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`
      const alternates = landingPaths.has(path) ? `\n${hreflangBlock}` : ''
      return [
        '  <url>',
        `    <loc>${escapeHtml(loc)}</loc>`,
        `    <lastmod>${today}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>${alternates}`,
        '  </url>',
      ].join('\n')
    })
    .join('\n')

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    entries,
    '</urlset>',
    '',
  ].join('\n')
}

async function run() {
  const templateHtml = readFileSync(resolve(distDir, 'index.html'), 'utf8')
  const { PUBLIC_SITEMAP_ROUTES, getPageSeo, renderPrerenderRoute } = await import(
    pathToFileURL(ssrEntryPath).href
  )

  // Save clean SPA shell copy before modifying dist/index.html so auth/private routes can load clean shell if needed,
  // though dist/index.html also mounts React Router cleanly for any client route!
  for (const route of PUBLIC_SITEMAP_ROUTES) {
    const pathname = route.path
    const seo = getPageSeo(pathname, siteUrl)
    const appHtml = renderPrerenderRoute(pathname)
    const finalHtml = injectSeoIntoHtml(templateHtml, appHtml, seo, pathname)

    const outPath =
      pathname === '/'
        ? resolve(distDir, 'index.html')
        : resolve(distDir, pathname.replace(/^\/+/, ''), 'index.html')

    mkdirSync(dirname(outPath), { recursive: true })
    writeFileSync(outPath, finalHtml, 'utf8')
    console.log(`[prerender] ${pathname} -> ${outPath.replace(rootDir + '/', '')}`)
  }

  // Prerender real 404.html for Nginx error_page 404 (eliminating Soft 404s!)
  const notFoundSeo = getPageSeo('/404', siteUrl)
  const notFoundAppHtml = renderPrerenderRoute('/404')
  const notFoundHtml = injectSeoIntoHtml(templateHtml, notFoundAppHtml, notFoundSeo, '/404')
  writeFileSync(resolve(distDir, '404.html'), notFoundHtml, 'utf8')
  console.log('[prerender] /404 -> dist/404.html')

  // Also keep a clean SPA shell for dynamic client routes (/login, /dashboard, /share/:token)
  // so they don't flash home page content before React mounts
  writeFileSync(resolve(distDir, 'spa.html'), templateHtml, 'utf8')
  console.log('[prerender] SPA shell -> dist/spa.html')

  // Write full multi-page sitemap.xml
  const sitemapXml = buildSitemapXml(PUBLIC_SITEMAP_ROUTES)
  writeFileSync(resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf8')
  console.log(`[prerender] sitemap.xml (${PUBLIC_SITEMAP_ROUTES.length} URLs)`)

  // Ensure robots.txt and llms.txt match configured VITE_SITE_URL
  for (const txtFile of ['robots.txt', 'llms.txt']) {
    const target = resolve(distDir, txtFile)
    try {
      const content = readFileSync(target, 'utf8')
      if (siteUrl !== DEFAULT_SITE_URL) {
        writeFileSync(target, content.replaceAll(DEFAULT_SITE_URL, siteUrl), 'utf8')
      }
    } catch {
      // ignore if missing
    }
  }

  rmSync(resolve(rootDir, 'dist-ssr'), { recursive: true, force: true })
}

run().catch((err) => {
  console.error('[prerender] failed:', err)
  process.exit(1)
})
