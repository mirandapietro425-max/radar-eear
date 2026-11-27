import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Divide o bundle em blocos estáveis: bibliotecas e bancos de dados quase não mudam entre
// deploys, então o navegador reaproveita o cache e só rebaixa o código do app.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) return 'icons';
            return 'vendor'; // react, react-dom, wouter e dependências (mesmo bloco: evita chunk circular)
          }
          if (/src\/data\/question-bank/.test(id)) return 'data-questions';
          if (/src\/data\/(library-v45|catalog|editorial-expansion|content-guides-v45)/.test(id)) return 'data-library';
          if (/src\/data\/(atlas-country|research-packs|curiosities|media-registry)/.test(id)) return 'data-atlas';
        },
      },
    },
  },
});
