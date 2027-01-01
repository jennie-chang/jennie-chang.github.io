import mdx from '@mdx-js/rollup'
import { projects } from './src/data.ts'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    mdx(),
    react(),
    {
      name: 'github-pages-section-entries',
      enforce: 'post',
      generateBundle(_, bundle) {
        const page = bundle['index.html']
        if (page?.type !== 'asset') this.error('Missing index.html')
        const routes = ['work', 'contact', 'project', 'projects', ...projects.map(p => 'project/' + p.slug)]
        for (const fileName of ['404.html', ...routes.map(route => route + '/index.html')]) {
          this.emitFile({ type: 'asset', fileName, source: page.source })
        }
      },
    },
  ],
  server: {
    host: "127.0.0.1",
    port: 5287,
    strictPort: true,
  },
})
