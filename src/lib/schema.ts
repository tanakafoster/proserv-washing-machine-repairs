import { site, businessId, websiteId } from '../data/site';
import { services, serviceUrl } from '../data/services';
import type { FaqItem } from '../data/types';

const abs = (path: string) => new URL(path, site.url).href;
const stripHtml = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const day = (d: Date) => d.toISOString().slice(0, 10);

/**
 * A main area as a schema.org place. Cities are City; a region such as the East Rand, which is not a
 * city, is a Place. Local pages (site.localAreas) are Places inside their parent city.
 */
const areaPlace = (a: { name: string; region?: boolean }) => ({
  '@type': a.region ? 'Place' : 'City',
  name: a.name,
  containedInPlace: { '@type': 'State', name: 'Gauteng' },
});
const localPlace = (l: { name: string; parent: string }) => {
  const parent = site.areas.find((a) => a.slug === l.parent);
  return { '@type': 'Place', name: l.name, ...(parent ? { containedInPlace: { '@type': 'City', name: parent.name } } : {}) };
};
/** Every area and local page we cover, for areaServed. */
const allPlaces = () => [...site.areas.map(areaPlace), ...site.localAreas.map(localPlace)];

/** LocalBusiness (HomeAndConstructionBusiness) — included on every page. */
export function businessSchema() {
  const sameAs = site.sameAs.filter((u) => /^https?:\/\//.test(u));
  const address: Record<string, string> = {
    '@type': 'PostalAddress',
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  };
  if (site.address.locality) address.addressLocality = site.address.locality;
  if (site.address.street) address.streetAddress = site.address.street;
  if (site.address.postalCode) address.postalCode = site.address.postalCode;

  return {
    '@type': 'HomeAndConstructionBusiness', // a LocalBusiness subtype
    '@id': businessId,
    name: site.name,
    url: `${site.url}/`,
    logo: abs('/logo.png'),
    image: abs('/images/og-default.jpg'),
    telephone: site.phone.e164,
    email: site.email,
    address,
    areaServed: allPlaces(),
    ...(site.hours.length
      ? {
          openingHoursSpecification: site.hours.map((h) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    ...(site.priceRange ? { priceRange: site.priceRange } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Washing machine repair services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, url: abs(serviceUrl(s.slug)) },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${site.url}/`,
    name: site.name,
    inLanguage: 'en-ZA',
    publisher: { '@id': businessId },
  };
}

export function serviceSchema(opts: { name: string; description: string; path: string; serviceType?: string; areaName?: string; areaType?: 'City' | 'Place'; image?: string }) {
  return {
    '@type': 'Service',
    '@id': `${abs(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType ?? 'Washing machine repair',
    description: opts.description,
    url: abs(opts.path),
    ...(opts.image ? { image: abs(opts.image) } : {}),
    provider: { '@id': businessId },
    areaServed: opts.areaName ? { '@type': opts.areaType ?? 'City', name: opts.areaName } : allPlaces(),
  };
}

/** schema.org page types used for the WebPage node of each page. */
export type WebPageType = 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage' | 'ItemPage';

/**
 * The page itself: links the page to the website, its breadcrumb trail and its main picture.
 * Added to every page by BaseLayout (except the 404 page).
 */
export function webPageSchema(opts: {
  path: string;
  title: string;
  description: string;
  type?: WebPageType;
  image?: string;
  hasBreadcrumb?: boolean;
  datePublished?: Date;
  dateModified?: Date;
}) {
  const url = abs(opts.path);
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.title,
    description: opts.description,
    inLanguage: 'en-ZA',
    isPartOf: { '@id': websiteId },
    ...(opts.hasBreadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(opts.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(opts.image) } } : {}),
    ...(opts.datePublished ? { datePublished: day(opts.datePublished) } : {}),
    ...(opts.dateModified ? { dateModified: day(opts.dateModified) } : {}),
  };
}

/**
 * Article markup for the problem guides and error code guides: the page's main content is a guide
 * written by the business. No dates are given, because these pages carry no visible publish date.
 */
export function guideSchema(opts: { headline: string; description: string; path: string; image?: string; about?: string }) {
  const url = abs(opts.path);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: stripHtml(opts.headline),
    description: opts.description,
    url,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    ...(opts.image ? { image: abs(opts.image) } : {}),
    ...(opts.about ? { about: { '@type': 'Thing', name: opts.about } } : {}),
    inLanguage: 'en-ZA',
    author: { '@type': 'Organization', name: site.name, url: `${site.url}/` },
    publisher: { '@id': businessId },
    isPartOf: { '@id': `${abs(opts.path)}#webpage` },
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: stripHtml(i.q),
      acceptedAnswer: { '@type': 'Answer', text: stripHtml(i.a) },
    })),
  };
}

export interface Crumb {
  name: string;
  href: string;
}

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(crumbs[crumbs.length - 1].href)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.href),
    })),
  };
}

export function articleSchema(opts: { title: string; description: string; path: string; image: string; published: Date; modified: Date }) {
  return {
    '@type': 'BlogPosting',
    '@id': `${abs(opts.path)}#article`,
    headline: opts.title,
    description: opts.description,
    url: abs(opts.path),
    mainEntityOfPage: abs(opts.path),
    image: abs(opts.image),
    datePublished: opts.published.toISOString().slice(0, 10),
    dateModified: opts.modified.toISOString().slice(0, 10),
    inLanguage: 'en-ZA',
    author: { '@type': 'Organization', name: site.name, url: `${site.url}/` },
    publisher: { '@id': businessId },
    isPartOf: { '@id': `${abs(opts.path)}#webpage` },
  };
}
