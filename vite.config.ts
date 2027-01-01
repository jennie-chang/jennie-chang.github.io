import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'github-pages-section-entries',
      enforce: 'post',
      generateBundle(_, bundle) {
        const page = bundle['index.html']
        if (page?.type !== 'asset') this.error('Missing index.html')
        for (const fileName of ['404.html', 'work/index.html', 'contact/index.html', 'project/index.html']) {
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
