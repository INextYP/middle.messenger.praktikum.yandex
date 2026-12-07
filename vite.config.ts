import { defineConfig } from 'vite'
import { resolve } from 'path'

const basePath = process.env.BASE_PATH || '/'

export default defineConfig({
    base: basePath,
    define: {
        __BASE_PATH__: JSON.stringify(basePath),
    },
    root: resolve(__dirname, 'src'),
    publicDir: resolve(__dirname, 'public'),
    build: {
        outDir: resolve(__dirname, 'dist'),
    },
    preview: {
        port: 3000,
    },
})
