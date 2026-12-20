import { cookieBanner } from './cookieBanner';
import { redirects } from './redirects';
import { seo } from './seo';
import { siteSettings } from './siteSettings';

export const settingsUnion = [siteSettings, redirects, seo, cookieBanner];
