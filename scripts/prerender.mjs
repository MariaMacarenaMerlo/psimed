import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const root = process.cwd()
const distDir = resolve(root, 'dist')
const serverEntry = resolve(root, '.prerender/entry-server.js')
const templatePath = resolve(distDir, 'index.html')
const template = await readFile(templatePath, 'utf8')
const { render } = await import(pathToFileURL(serverEntry).href)

const injectApp = (html, appHtml) =>
  html.replace('<div id="app"></div>', `<div id="app">${appHtml}</div>`)

const homeHtml = injectApp(template, await render('/'))
await writeFile(templatePath, homeHtml)

const notFoundHtml = injectApp(
  template
    .replace(
      '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />',
      '<meta name="robots" content="noindex, follow" />',
    )
    .replace(
      '<meta name="description" content="Centro de salud mental en Mar del Plata con atención en psicología, psiquiatría y psicopedagogía para niños, adolescentes y adultos." />',
      '<meta name="description" content="La página solicitada no está disponible." />',
    )
    .replace(/<link rel="canonical"[^>]+>\s*/, '')
    .replace(/<link rel="alternate"[^>]+>\s*/g, '')
    .replace(
      '<title>Psicólogos y psiquiatras en Mar del Plata | PSIMED</title>',
      '<title>Página no encontrada | PSIMED</title>',
    ),
  await render('/404'),
)
await writeFile(resolve(distDir, '404.html'), notFoundHtml)

const canonical = homeHtml.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
if (canonical?.startsWith('https://')) {
  const baseUrl = canonical.replace(/\/+$/, '')
  const lastModified = new Date().toISOString().slice(0, 10)
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
  await writeFile(resolve(distDir, 'sitemap.xml'), sitemap)

  const robotsPath = resolve(distDir, 'robots.txt')
  const robots = await readFile(robotsPath, 'utf8')
  await writeFile(robotsPath, `${robots.trim()}\n\nSitemap: ${baseUrl}/sitemap.xml\n`)
}

await mkdir(resolve(distDir), { recursive: true })
await rm(resolve(root, '.prerender'), { recursive: true, force: true })
