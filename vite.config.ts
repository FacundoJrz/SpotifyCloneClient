import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    basicSsl(), //Genera certificados SSL automáticos
    tailwindcss() //plugin de librería tailwind para diseño 
  ],

  server:{
    hmr:{
      protocol: 'wss',
      host: 'localhost',
      clientPort: 5173,
    },
  },
});