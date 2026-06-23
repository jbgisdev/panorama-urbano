import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: [
      "@emotion/react",
      "@emotion/styled",
      "@mui/material",
      "@mui/system",
      "@mui/styled-engine",
    ],
  },
  base: "./",
  envPrefix: ['VITE_',],
  server: {
    proxy: {
      '/PanoramaUrbano': {
        target: 'https://miplaneacion.barranquilla.gov.co:2096',
        changeOrigin: true,
        secure: false,
        headers: {
          Referer: 'https://miplaneacion.barranquilla.gov.co:2096/',
          Origin: 'https://miplaneacion.barranquilla.gov.co:2096',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        },
      },
      '/titulacion': {
        target: 'https://miplaneacion.barranquilla.gov.co:2096',
        changeOrigin: true,
        secure: false,
        headers: {
          Referer: 'https://miplaneacion.barranquilla.gov.co:2096/',
          Origin: 'https://miplaneacion.barranquilla.gov.co:2096',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        },
      },
    },
  },
 /*  build: {
    rollupOptions: {
      external: ["react", "react-router", "react-router-dom"],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDom'
        }
      }
    },
  }, */
});
