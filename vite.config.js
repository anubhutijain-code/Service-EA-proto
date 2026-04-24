import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import svgr from 'vite-plugin-svgr'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const coreRoot = path.resolve(__dirname, 'asana2')

// https://vite.dev/config/
export default defineConfig({
  base: './',
  define: {
    'process.env': {},
    global: 'window',
  },
  plugins: [react(), tailwindcss(), svgr()],
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: [
      { find: /^asana2\/(.*)/, replacement: path.join(coreRoot, '$1') },
      { find: /^asana\/(.*)/, replacement: path.join(coreRoot, 'asana/$1') },
      { find: /^luna\/(.*)/, replacement: path.join(coreRoot, 'luna/$1') },
      { find: /^luna-ui\/(.*)/, replacement: path.join(coreRoot, 'luna-ui/$1') },
      { find: /^lunadb\/(.*)/, replacement: path.join(coreRoot, 'lunadb/$1') },
      { find: /^tools\/(.*)/, replacement: path.join(coreRoot, 'tools/$1') },
    ],
  },
  css: {
    preprocessorOptions: {
      scss: {
        loadPaths: [path.resolve(__dirname), coreRoot],
        silenceDeprecations: ['color-functions', 'global-builtin', 'import', 'if-function'],
        importers: [
          {
            findFileUrl(url) {
              if (url === 'asana/web/ui/scss/experiments/experiments') {
                return new URL(
                  'file://' +
                    path.resolve(__dirname, 'generated/experiments_scss_stub.scss')
                )
              }
              return null
            },
          },
        ],
      },
    },
  },
})
