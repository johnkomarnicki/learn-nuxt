// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      link: [
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        {
          href: "https://fonts.googleapis.com/css2?family=Exo:wght@400;500;600;700&display=swap",
          rel: "preload",
          as: "style",
          onload: "this.onload=null;this.rel='stylesheet'",
        },
      ],
      htmlAttrs: {
        lang: "en",
      },
    },
  },

  devtools: { enabled: true },

  modules: ["@nuxt/ui", "@nuxt/image", "@nuxtjs/plausible"],

  colorMode: {
    preference: "dark",
  },

  plausible: {
    domain: "learnnuxt.dev",
    ignoredHostnames: ["localhost"],
  },

  compatibilityDate: "2025-01-12",
});
