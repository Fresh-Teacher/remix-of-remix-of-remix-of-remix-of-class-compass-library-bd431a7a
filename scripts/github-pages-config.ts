import resources from '../src/data/resource-manifest.json';
import legacy from '../src/data/legacy/manifest.json';
// Checked-in copy of the category list (kept in step by src/test/sitemap.test.ts); the app's own list needs path aliases this file cannot use.
import categorySlugs from '../src/data/freshflix/category-slugs.json';

export const MAX_STATIC_PAGES = 2000;
export function githubPagesPaths() {
  const paths = [...new Set(['/', '/about', '/cookies', '/disclaimer', '/privacy', '/terms', '/search', '/sitemap.xml',
    // Radio entry pages and counter destinations must also exist on static hosting.
    '/radio', '/radio/live', '/radio/discover', '/radio/artists', '/radio/search', '/radio/top-100', '/radio/top10',
    '/radio/about', '/radio/privacy', '/radio/terms', '/radio/copyright',
    // Static entertainment entry pages; individual title links still use the 404.html app shell.
    '/freshflix', '/freshflix/live', '/freshflix/series', '/freshflix/search', '/freshflix/about', '/freshflix/disclaimer',
    '/freshflix/privacy', '/freshflix/terms', '/freshflix/dmca',
    // Bookshop pages; book details use the 404.html app shell.
    '/bookshop', '/bookshop/about', '/bookshop/blog',
    '/bookshop/help', '/bookshop/post/discover-the-role-of-academic-bookstores-in-kampala', '/bookshop/post/discover-the-top-bookshops-kampala-has-to-offer',
    '/bookshop/post/discover-top-academic-bookshops-in-kampala', '/bookshop/post/discovering-the-best-local-bookshops-in-kampala', '/bookshop/post/find-quality-school-stationery-in-uganda-school-stationery-shopping-tips',
    '/bookshop/post/guide-to-buying-school-supplies-in-uganda', '/bookshop/post/top-bookshops-in-kampala-your-guide-to-local-literary-treasures', '/bookshop/post/top-tips-for-school-stationery-purchasing-tips-in-uganda',
    '/bookshop/post/why-academic-bookshops-in-kampala-stand-out', '/bookshop/post/winners-bookshop-is-now-online-and-here-to-stay', '/bookshop/privacy-policy',
    '/bookshop/product-page/arrow-register', '/bookshop/sellers', '/bookshop/shipping-returns', '/bookshop/shop',
    '/bookshop/shop/alevel', '/bookshop/shop/faith', '/bookshop/shop/more',
    '/bookshop/shop/nursery', '/bookshop/shop/primary', '/bookshop/shop/reference',
    '/bookshop/shop/secondary', '/bookshop/shop/stationery', '/bookshop/shop/stories',
    '/bookshop/shop/university', '/bookshop/terms-conditions',
    ...categorySlugs.map(slug => `/freshflix/category/${slug}`),
    ...Object.keys(resources).map(path => `/${path}`),
    ...Object.keys(legacy).filter(path => path !== 'index.html').map(path => `/${path}`)])];
  if (paths.length > MAX_STATIC_PAGES) throw new Error('Static page limit exceeded; review the publishing list.');
  return paths;
}