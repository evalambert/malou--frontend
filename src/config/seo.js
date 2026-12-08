// src/config/seo.js
// Métadonnées SEO centralisées (même approche que Les Îles Mardi).
// L'URL du site est définie une seule fois : `site` dans astro.config.js.

export const SITE_NAME = 'malou raulin';

export const LOCALES = ['fr', 'en'];
export const DEFAULT_LOCALE = 'fr';

// Image de partage par défaut (réseaux sociaux), dans public/.
export const DEFAULT_OG_IMAGE = '/malou-raulin.jpg';

const DEFAULT_DESCRIPTION = {
    fr: 'malou raulin tisse, noue, peint, écrit, vitraille depuis son atelier à Bruxelles. Elle y a étudié l’illustration avant de bifurquer vers une formation tapisserie aux beaux-arts. Sa pratique s’oriente autour du vécu et des souvenirs, avec une approche résolument figurative. Elle travaille la laine et la soie essentiellement, et plus récemment le vitrail. Malou a grandit en Bretagne, et accorde une importance capitale aux objets, qu’elle considère souvent comme des totems chargés de sens particuliers. Cette thématique est récurrente dans ses créations, tout comme sa maîtrise de la couleur, directement inspirée de l’enfance et de l’imaginaire. Parallèlement à ses œuvres visuelles, elle développe une pratique d’écriture qui célèbre les détails du quotidien.',
    en: 'malou weaving tying, painting, writing, stainning light from her studio in Brussels. She studied illustration there before switching to a tapestry course at the School of Fine Arts. Her practice centres on personal experiences and memories, with a resolutely figurative approach. She works mainly with wool and silk, and more recently with stained glass. Malou grew up in Brittany and attaches great importance to objects, which she often regards as totems imbued with special meaning. This theme recurs in her creations, as does her mastery of colour, which is directly inspired by childhood and the imagination. Alongside her visual art, she has developed a writing practice that celebrates the details of everyday life.,',
};

// Titres et descriptions par page et par langue.
export const SEO_BY_PAGE = {
    fr: {
        home: { title: SITE_NAME, description: DEFAULT_DESCRIPTION.fr },
        about: { title: SITE_NAME, description: DEFAULT_DESCRIPTION.fr },
        painting: {
            title: 'malou raulin peint,',
            description: 'Peintures de malou raulin.',
        },
        volume: {
            title: 'malou raulin noue,',
            description: 'Volumes et sculptures nouées de malou raulin.',
        },
        poetry: {
            title: 'malou raulin écrit,',
            description: 'Poèmes de malou raulin.',
        },
        vitrail: {
            title: 'malou raulin vitraille,',
            description: 'Vitraux de malou raulin.',
        },
        weaving: {
            title: 'malou raulin tisse,',
            description: 'Tissages de malou raulin.',
        },
    },
    en: {
        home: { title: SITE_NAME, description: DEFAULT_DESCRIPTION.en },
        about: { title: SITE_NAME, description: DEFAULT_DESCRIPTION.en },
        painting: {
            title: 'malou raulin paints,',
            description: 'Paintings by malou raulin.',
        },
        volume: {
            title: 'malou raulin ties,',
            description: 'Knotted volumes and sculptures by malou raulin.',
        },
        poetry: {
            title: 'malou raulin writes,',
            description: 'Poems by malou raulin.',
        },
        vitrail: {
            title: 'malou raulin stains light,',
            description: 'Stained glass by malou raulin.',
        },
        weaving: {
            title: 'malou raulin weaves,',
            description: 'Weavings by malou raulin.',
        },
    },
};

function toLocale(lang) {
    return LOCALES.includes(lang) ? lang : DEFAULT_LOCALE;
}

export function getPageSeo(lang, page) {
    return SEO_BY_PAGE[toLocale(lang)][page];
}

/**
 * SEO d'une page d'œuvre : « Titre | malou raulin peint, »,
 * description tirée de Strapi, image = premier média.
 */
export function getItemSeo(lang, page, item) {
    const base = getPageSeo(lang, page);
    const itemTitle = cleanText(item?.title);
    const itemDescription = truncate(cleanText(item?.description), 160);
    const firstMedia = Array.isArray(item?.medias) ? item.medias[0] : null;

    return {
        title: itemTitle ? `${itemTitle} | ${base.title}` : base.title,
        description: itemDescription || base.description,
        ogImage: firstMedia?.url ? toOgImageUrl(firstMedia.url) : undefined,
    };
}

export function formatPageTitle(pageTitle) {
    return pageTitle || SITE_NAME;
}

/** Texte brut à partir d'une chaîne ou d'un rich text Strapi (blocks). */
export function cleanText(value) {
    if (!value || value === 'none') return '';
    if (typeof value === 'string') return value.replace(/\s+/g, ' ').trim();
    if (Array.isArray(value)) {
        return value
            .map(
                (node) =>
                    node?.text ??
                    (node?.children ? cleanText(node.children) : '')
            )
            .join(' ')
            .replace(/\s+/g, ' ')
            .trim();
    }
    return '';
}

export function truncate(text, max) {
    if (!text || text.length <= max) return text;
    const cut = text.slice(0, max - 1);
    return `${cut.slice(0, cut.lastIndexOf(' ') > 0 ? cut.lastIndexOf(' ') : cut.length)}…`;
}

/** Image Cloudinary redimensionnée pour le partage (1200 px). */
export function toOgImageUrl(src) {
    if (!src || !src.includes('res.cloudinary.com')) return src;
    return src.replace('/upload/', '/upload/w_1200,q_auto,f_jpg/');
}

/** Chemins alternatifs hreflang (/fr/painting/x/ ↔ /en/painting/x/). */
export function getAlternatePaths(pathname) {
    const segments = pathname.split('/').filter(Boolean);
    const hasLocalePrefix = LOCALES.includes(segments[0]);

    return LOCALES.map((locale) => {
        const altSegments = hasLocalePrefix
            ? [locale, ...segments.slice(1)]
            : [locale, ...segments];
        return { lang: locale, path: `/${altSegments.join('/')}/` };
    });
}

export function toAbsoluteUrl(site, path) {
    return new URL(path, site).href;
}
