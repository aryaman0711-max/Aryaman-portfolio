import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

const CONTENT_PATH = path.resolve(process.cwd(), 'src/data/site-content.json')
const UPLOADS_DIR = path.resolve(process.cwd(), 'public/uploads')

function readBody(req: import('node:http').IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (chunk) => {
      body += chunk
    })
    req.on('end', () => resolve(body))
    req.on('error', reject)
  })
}

/**
 * Dev-only middleware backing the /cms page: persists edited content straight
 * to src/data/site-content.json (the real source of truth every data module
 * imports from) and saves uploaded images into public/uploads. Writing the
 * JSON file triggers Vite's normal module-graph invalidation, so every open
 * portfolio tab picks up the change automatically. Does not run in
 * production builds — configureServer only fires for `vite dev`.
 */
function cmsPlugin(): Plugin {
  return {
    name: 'portfolio-cms',
    configureServer(server) {
      server.middlewares.use('/__cms/save', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method not allowed')
          return
        }
        try {
          const body = await readBody(req)
          const data = JSON.parse(body)
          fs.writeFileSync(CONTENT_PATH, `${JSON.stringify(data, null, 2)}\n`, 'utf-8')
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true }))
        } catch (error) {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: String(error) }))
        }
      })

      server.middlewares.use('/__cms/upload', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.end('Method not allowed')
          return
        }
        try {
          const body = await readBody(req)
          const { filename, dataUrl } = JSON.parse(body) as { filename: string; dataUrl: string }
          const match = /^data:([\w/+.-]+);base64,(.*)$/s.exec(dataUrl)
          if (!match) throw new Error('Invalid data URL')
          const buffer = Buffer.from(match[2], 'base64')
          fs.mkdirSync(UPLOADS_DIR, { recursive: true })
          const safeName = `${Date.now()}-${filename.replace(/[^a-zA-Z0-9._-]/g, '_')}`
          fs.writeFileSync(path.join(UPLOADS_DIR, safeName), buffer)
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: true, path: `/uploads/${safeName}` }))
        } catch (error) {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: String(error) }))
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), cmsPlugin()],
  server: {
    port: Number(process.env.PORT) || 5173,
    strictPort: false,
  },
})
