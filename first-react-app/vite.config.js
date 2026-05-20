import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { transformWithEsbuild } from 'vite';
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),
    {
name: 'treat-js-files-as-jsx',
async transform(code, id) {
if (!id.match(/src\/.*\.js$/)) return null;
return transformWithEsbuild(code, id, { loader: 'jsx', jsx: 'automatic' });
}
    }
  ],
  optimizeDeps: {
    rolldownOptions: {
    loader: { '.js': 'jsx' }
    }
  }
})
