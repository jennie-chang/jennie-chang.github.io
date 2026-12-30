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
        this.emitFile({ type: 'asset', fileName: '404.html', source: page.source })
        for (const section of ['work', 'projects', 'contact']) {
          this.emitFile({ type: 'asset', fileName: section + '/index.html', source: page.source })
        }
      },
    },
  ],
  server: {
    // Listen on IPv6 and IPv4. Binding only 127.0.0.1 makes Chrome's
    // localhost (::1) connection fail with "This site can't be reached".
    host: '::',
    port: 5180,
    strictPort: true,
  },
})
