// Vite plugin that gives every page its own HTML file.
//   npm run build   writes one file per page, plus the data files, llms.txt, the sitemap, robots.txt and 404.html
//   npm run dev     makes the same pages on request
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, extname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { build } from 'vite'

const RENDERER = 'src/site/render.jsx'

const FILE_TYPES = { '.json': 'application/json', '.csv': 'text/csv', '.txt': 'text/plain' }

export default function prerender() {
  let config

  return {
    name: 'prerender',

    configResolved(resolved) {
      config = resolved
    },

    configureServer(server) {
      // Returned, so this runs after Vite has served scripts, styles and images
      return () => {
        server.middlewares.use(async (req, res, next) => {
          const url = new URL(req.originalUrl, 'http://localhost')
          const path = `/${url.pathname.slice(config.base.length)}`
          try {
            const { renderFile, renderNotFound, renderPage } = await server.ssrLoadModule(`/${RENDERER}`)
            const file = renderFile(path)
            if (file !== null) {
              res.setHeader('Content-Type', `${FILE_TYPES[extname(path)]}; charset=utf-8`)
              return res.end(file)
            }
            // GitHub Pages adds a missing end slash, so do the same here
            const template = await server.transformIndexHtml(
              req.originalUrl,
              await readFile(resolve(config.root, 'index.html'), 'utf8'),
            )
            if (!path.endsWith('/') && renderPage(template, `${path}/`)) {
              res.writeHead(301, { Location: `${url.pathname}/${url.search}` })
              return res.end()
            }
            const page = renderPage(template, path)
            res.writeHead(page ? 200 : 404, { 'Content-Type': 'text/html' })
            res.end(page ?? renderNotFound(template))
          } catch (error) {
            next(error)
          }
        })
      }
    },

    // Makes `npm run preview` answer the way GitHub Pages does
    configurePreviewServer(server) {
      const outDir = resolve(config.root, config.build.outDir)
      return () => {
        server.middlewares.use(async (req, res, next) => {
          if (req.url.endsWith('.html')) return next() // Vite has found the page's file
          const { pathname, search } = new URL(req.originalUrl, 'http://localhost')
          if (existsSync(join(outDir, pathname.slice(config.base.length), 'index.html'))) {
            res.writeHead(301, { Location: `${pathname}/${search}` })
            return res.end()
          }
          res.writeHead(404, { 'Content-Type': 'text/html' })
          res.end(await readFile(join(outDir, '404.html')))
        })
      }
    },

    async closeBundle() {
      if (config.command !== 'build') return

      const rendererDir = resolve(config.root, 'node_modules/.prerender')
      await build({
        configFile: false,
        root: config.root,
        logLevel: 'warn',
        plugins: [react()],
        build: { ssr: RENDERER, outDir: rendererDir, emptyOutDir: true, copyPublicDir: false },
      })
      const { renderSite } = await import(pathToFileURL(join(rendererDir, 'render.js')))

      const outDir = resolve(config.root, config.build.outDir)
      const template = await readFile(join(outDir, 'index.html'), 'utf8')
      let pageCount = 0
      for (const [name, content] of renderSite(template)) {
        const file = join(outDir, name)
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, content)
        if (name.endsWith('index.html')) pageCount++
      }
      config.logger.info(`✓ ${pageCount} pages written`)
    },
  }
}
