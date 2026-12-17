// schema.org data for search engines. Rendered by src/components/seo/JsonLd.astro.
import {
  APP_VERSION,
  CONTACT_EMAIL,
  DOWNLOAD_PATH,
  LINKEDIN_URL,
  PRO_PRICING,
  X_URL,
} from './site.mjs';

const SITE = 'https://weproxa.com';
const ORGANIZATION_ID = `${SITE}/#organization`;

function organization() {
  return {
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'WePROXA',
    url: `${SITE}/`,
    logo: `${SITE}/apple-touch-icon.png`,
    email: CONTACT_EMAIL,
    sameAs: [X_URL, LINKEDIN_URL],
  };
}

function offers() {
  const { currency, monthly, annual, lifetime } = PRO_PRICING;
  const url = `${SITE}/pricing/`;
  const offer = (name, price, billingDuration) => ({
    '@type': 'Offer',
    name,
    price: String(price),
    priceCurrency: currency,
    url,
    ...(billingDuration && {
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: String(price),
        priceCurrency: currency,
        billingDuration,
      },
    }),
  });
  return [
    offer('Free', 0),
    offer('Pro, monthly', monthly, 'P1M'),
    offer('Pro, yearly', annual, 'P1Y'),
    offer('Pro, lifetime', lifetime),
  ];
}

function softwareApplication() {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE}/#software`,
    name: 'WePROXA',
    description:
      'HTTP/HTTPS proxy debugger for macOS, Windows, and Linux. Capture, inspect, mock, change, and replay network traffic.',
    url: `${SITE}/`,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'macOS 11 or later, Windows 10 or 11, Linux',
    softwareVersion: APP_VERSION,
    downloadUrl: `${SITE}${DOWNLOAD_PATH}`,
    image: `${SITE}/og-image.jpeg`,
    publisher: { '@id': ORGANIZATION_ID },
    offers: offers(),
  };
}

/** The product and who makes it: for the homepage, the pricing page, and the download page. */
export function productGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [organization(), softwareApplication()],
  };
}

/** Questions and answers already shown on the page. `answer` is HTML; search engines get the text. */
export function faqPage(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: htmlToText(answer) },
    })),
  };
}

function htmlToText(html) {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}
