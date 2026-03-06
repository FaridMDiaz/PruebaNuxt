import { createVuetify } from "vuetify"
import * as components from "vuetify/components"
import * as directives from "vuetify/directives"

export default defineNuxtPlugin(nuxtApp => {
    const vuetify = createVuetify({
        components,
        directives,
        theme: {
            defaultTheme: 'dark',
            themes: {
                dark: {
                    colors: {
                        primary: '#6c63ff',
                        secondary: '#ff6584',
                        accent: '#43bccd',
                        background: '#0f0d1a',
                        surface: '#1e1b2c',
                        'surface-variant': '#16213e',
                    }
                }
            }
        }
    })
    nuxtApp.vueApp.use(vuetify)
})