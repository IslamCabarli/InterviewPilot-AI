import { getPageSeo } from './seo'

export function getPageTitle(pathname: string): string {
  return getPageSeo(pathname).title
}