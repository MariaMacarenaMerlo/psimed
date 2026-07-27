import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

const seoHtml = (siteUrl) => ({
  name: 'psimed-seo-html',
  transformIndexHtml(html) {
    return html.replaceAll('__SITE_URL__', siteUrl)
  },
})

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = (env.VITE_SITE_URL || '').replace(/\/+$/, '')

  return {
    plugins: [vue(), tailwindcss(), seoHtml(siteUrl)],
  }
})
