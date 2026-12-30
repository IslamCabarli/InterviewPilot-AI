/// <reference types="vitest/config" />
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const DEFAULT_SITE_URL = 'https://interviewpilotai.tech'

function normalizeSiteUrl(raw?: string): string {
  const value = (raw || DEFAULT_SITE_URL).trim().replace(/\/+$/, '')
  return value || DEFAULT_SITE_URL
}

function seoSiteUrlPlugin(siteUrl: string): Plugin {
  return {
    name: 'seo-site-url',
    transformIndexHtml(html) {
      return siteUrl === DEFAULT_SITE_URL ? html : html.replaceAll(DEFAULT_SITE_URL, siteUrl)
    },
    closeBundle() {
      if (siteUrl === DEFAULT_SITE_URL) return
      const distDir = resolve(import.meta.dirname, 'dist')
      for (const file of ['robots.txt', 'sitemap.xml']) {
        const target = resolve(distDir, file)
        try {
          const content = readFileSync(target, 'utf8')
          writeFileSync(target, content.replaceAll(DEFAULT_SITE_URL, siteUrl), 'utf8')
        } catch {
          // Ignore if file is absent in non-build contexts
        }
      }
    },
  }
}

export default defineConfig(() => {
  const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL)

  return {
    plugins: [react(), tailwindcss(), seoSiteUrlPlugin(siteUrl)],
    server: {
      watch: {
        usePolling: true,
        interval: 300,
      },
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/test/setup.ts',
    },
  }
})