// https://nuxt.com/docs/api/configuration/nuxt-config
import { process } from 'std-env';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: {enabled: true},
  css: [
    'vuetify/styles',
    '@mdi/font/css/materialdesignicons.min.css',
    '@/assets/css/main.css'
  ],
  build: {
    transpile: ['vuetify']
  },
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3001/api'
    }
  }
})
