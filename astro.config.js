import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    // URL de prod : utilisée pour canonical, hreflang, Open Graph et sitemap
    site: process.env.SITE_URL ?? 'https://malou-raulin.com',
    // Changez 'server' en 'static'
    output: 'static',
    trailingSlash: 'always',
    build: {
        format: 'directory',
    },
    adapter: vercel({
        imageService: true,
        webAnalytics: {
            enabled: true,
        },
    }),
    i18n: {
        locales: ['fr', 'en'],
        defaultLocale: 'fr',
        routing: {
            prefixDefaultLocale: true,
        },
    },
    vite: {
        plugins: [tailwindcss()],
    },
    integrations: [react()],
});
