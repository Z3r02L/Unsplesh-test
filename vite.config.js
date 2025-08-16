// vite.config.js
import { defineConfig } from 'vite';

export default defineConfig({
  root: '.', // Корневая директория проекта
  publicDir: 'public', // Директория для статических файлов
  build: {
    outDir: 'dist', // Директория для сборки
    assetsDir: 'assets', // Директория для ассетов
  },
  server: {
    open: true, // Автоматически открывать браузер при запуске сервера
  },
  esbuild: {
    // Настройки для обработки TypeScript
    tsconfigRaw: '{}',
  }
});