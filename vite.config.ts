import path from "path"
import { defineConfig, loadEnv } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")

  const isProd = mode === "production"
  const devApiTarget = env.VITE_DEV_API_TARGET || "http://localhost:3000"

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    server: {
      host: true, 
      port: 5173,
      strictPort: true,
      proxy: {
        
        "/api": {
          target: devApiTarget,
          changeOrigin: true,
          secure: false,
        },
      },
    },

    preview: {
      host: true,
      port: 4173,
      strictPort: true,
    },

    build: {
     
      sourcemap: isProd ? "hidden" : false,
      target: "es2020",
      reportCompressedSize: false, 
    },
  }
})