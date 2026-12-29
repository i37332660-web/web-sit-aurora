import { resolve } from 'node:path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import vue from '@vitejs/plugin-vue'
import { buildCspHeader, cspRoleFromPath } from './src/shared/env/cspAllowlist'

/**
 * Injects the same CSP the main process sends as a response header into each
 * renderer's `index.html`, so a page opened outside the app (or before the
 * session handler attaches) is never less restricted than one inside it.
 */
function cspMeta() {
  return {
    name: 'csp-meta',
    transformIndexHtml(html: string, ctx: { path: string }) {
      const role = cspRoleFromPath(ctx.path)
      const csp = buildCspHeader(role, { devServerOrigin: null })
      return html.replace(
        /<head>/,
        `<head>\n    <meta http-equiv="Content-Security-Policy" content="${csp.replace(/"/g, '&quot;')}">\n`
      )
    }
  }
}

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
    build: {
      minify: false,
      rollupOptions: {
        input: {
          index: resolve(__dirname, 'src/main/index.ts'),
          patcherWorker: resolve(__dirname, 'src/main/patcher/patcherWorker.ts')
        }
      }
    }
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
    build: {
      minify: false,
      rollupOptions: {
        input: { index: resolve(__dirname, 'src/preload/index.ts') },
        output: { format: 'cjs', entryFileNames: '[name].cjs' }
      }
    }
  },
  renderer: {
    root: 'src/renderer',
    publicDir: resolve(__dirname, 'src/renderer/public'),
    resolve: {
      alias: {
        '@renderer': resolve(__dirname, 'src/renderer'),
        '@shared': resolve(__dirname, 'src/shared')
      }
    },
    plugins: [vue(), cspMeta()],
    build: {
      minify: false,
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'src/renderer/main/index.html'),
          auth: resolve(__dirname, 'src/renderer/auth/index.html'),
          updater: resolve(__dirname, 'src/renderer/updater/index.html')
        }
      }
    }
  }
})
