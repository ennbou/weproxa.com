// Links, prices, and facts that more than one page shows. Change them here, not on each page.
// Plain JavaScript, so astro.config.mjs can import it as well as the pages and components.

/** The app version the download links point at. `pnpm bump:version` in the app repository rewrites it. */
export const APP_VERSION = '3.14.0';

export const CONTACT_EMAIL = 'contact@weproxa.com';

/** The app's source is private, so bugs and feature requests go to the website repository's tracker. */
export const ISSUES_URL = 'https://github.com/ennbou/weproxa.com/issues';
export const NEW_ISSUE_URL = `${ISSUES_URL}/new/choose`;

export const MICROSOFT_STORE_URL = 'https://apps.microsoft.com/detail/9p9npx1zvrjs';
export const X_URL = 'https://x.com/WePROXA';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/weproxa';

export const DOWNLOAD_PATH = '/download/';
export const DOCS_PATH = '/guide/getting-started/quick-start/';
export const CHANGELOG_PATH = '/blog/tags/changelog/';

/** The pricing page states these in its own words; keep the two in step. Prices are in US dollars. */
export const PRO_PRICING = {
  currency: 'USD',
  monthly: 3,
  annual: 15,
  lifetime: 50,
  trialDays: 3,
  devices: 2,
};

/** The header's links. `match` marks the link as current on every page under that path. */
export const NAV_LINKS = [
  { label: 'Features', href: '/features/' },
  { label: 'Docs', href: DOCS_PATH, match: '/guide/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Blog', href: '/blog/', exclude: CHANGELOG_PATH },
  { label: 'Changelog', href: CHANGELOG_PATH },
];

export const SOCIAL_LINKS = [
  { label: 'Report an issue on GitHub', short: 'GitHub', icon: 'github', href: ISSUES_URL },
  { label: 'WePROXA on X', short: 'X', icon: 'x.com', href: X_URL },
  { label: 'WePROXA on LinkedIn', short: 'LinkedIn', icon: 'linkedin', href: LINKEDIN_URL },
];

/** The release files for one version, as `ci/deploy-r2.sh` and `ci/deploy-r2-linux.sh` name them. */
export function downloadLinks(version = APP_VERSION) {
  const folder = `${version.split('.')[0]}.x.x/${version}`;
  const mac = `https://files.weproxa.com/${folder}`;
  const linux = `https://files2.weproxa.com/${folder}`;
  return {
    macAppleSilicon: `${mac}/arm64/WePROXA_${version}_aarch64.dmg`,
    macIntel: `${mac}/x86_64/WePROXA_${version}_x64.dmg`,
    macUniversal: `${mac}/WePROXA_${version}_universal.dmg`,
    linuxDebX64: `${linux}/x86_64/weproxa_${version}_amd64.deb`,
    linuxRpmX64: `${linux}/x86_64/weproxa-${version}-1.x86_64.rpm`,
    linuxDebArm64: `${linux}/arm64/weproxa_${version}_arm64.deb`,
    linuxRpmArm64: `${linux}/arm64/weproxa-${version}-1.aarch64.rpm`,
  };
}
