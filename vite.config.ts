import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    // Listen on IPv6 and IPv4. Binding only 127.0.0.1 makes Chrome's
    // localhost (::1) connection fail with "This site can't be reached".
    host: '::',
    port: 5180,
    strictPort: true,
  },
})
