import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Acme Docs';
export const docsRoute = '/docs';

// set your repository to show GitHub links, for example 'https://github.com/acme/docs'
export const githubUrl: string | undefined = undefined;

export function getEditUrl(path: string) {
  return githubUrl && `${githubUrl}/blob/main/content/docs/${encodeURI(path)}`;
}

const getImageUrl = createGetUrl('/og/docs');

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  return getImageUrl([...page.slugs, 'image.webp'], page.locale);
}
