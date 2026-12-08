// src/pages/sitemap.xml.js
// Sitemap généré au build à partir des pages fixes et des œuvres Strapi.
import fetchApi from '../assets/scripts/lib/strapi.js';
import { LOCALES, toAbsoluteUrl } from '../config/seo.js';

export const prerender = true;

const SECTIONS = {
    painting: 'paintings',
    volume: 'volumes',
    poetry: 'poetries',
    vitrail: 'vitrails',
    weaving: 'weavings',
};

const STATIC_PAGES = ['', 'about', ...Object.keys(SECTIONS)];

const escapeXml = (str) =>
    str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Une entrée <url> par langue, avec les versions alternatives existantes.
function urlEntries(site, localesForPath, path) {
    const links = localesForPath
        .map(
            (locale) =>
                `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeXml(
                    toAbsoluteUrl(site, `/${locale}/${path}`)
                )}"/>`
        )
        .join('\n');

    return localesForPath
        .map(
            (locale) =>
                `  <url>\n    <loc>${escapeXml(
                    toAbsoluteUrl(site, `/${locale}/${path}`)
                )}</loc>\n${links}\n  </url>`
        )
        .join('\n');
}

export async function GET({ site }) {
    // chemin -> langues où la page existe
    const pages = new Map();
    const add = (path, locale) => {
        if (!pages.has(path)) pages.set(path, []);
        if (!pages.get(path).includes(locale)) pages.get(path).push(locale);
    };

    STATIC_PAGES.forEach((page) =>
        LOCALES.forEach((locale) => add(page ? `${page}/` : '', locale))
    );

    // Mêmes requêtes que les getStaticPaths des pages d'œuvre
    for (const [section, endpoint] of Object.entries(SECTIONS)) {
        for (const locale of LOCALES) {
            try {
                const items = await fetchApi({
                    endpoint: `${endpoint}?populate=*`,
                    wrappedByKey: 'data',
                    locale,
                });
                if (Array.isArray(items)) {
                    items
                        .filter((item) => item?.slug)
                        .forEach((item) =>
                            add(`${section}/${item.slug}/`, locale)
                        );
                }
            } catch (error) {
                console.error(`Sitemap : erreur pour ${endpoint} (${locale})`, error);
            }
        }
    }

    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pages].map(([path, locales]) => urlEntries(site, locales, path)).join('\n')}
</urlset>`;

    return new Response(body, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
}
