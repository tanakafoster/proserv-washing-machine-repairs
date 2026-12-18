/**
 * /llms.txt: a plain-text guide to the site for AI assistants and AI search (https://llmstxt.org).
 * Built from the same data as the pages, so it stays in step with the site: business facts from
 * src/data/site.ts, and every service, problem, brand, error code, area and blog page with its
 * meta description. It isn't an HTML page, so it never appears in sitemap.xml.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site, areaUrl, brandUrl, errorCodeUrl, areaList, hasHours, hoursText } from '../data/site';
import { services, serviceUrl } from '../data/services';
import { problems, problemUrl } from '../data/problems';
import { brands, otherBrands } from '../data/brands';
import { errorGuides } from '../data/errorCodes';
import { areaContent } from '../data/areas';

const abs = (path: string) => new URL(path, site.url).href;
/** Meta descriptions end with "Call 077 …" for searchers; the summary here leaves that out. */
const clean = (s: string) => s.replace(/\s*(?:Call|Help|Book|Advice)[^.]*?(?:on|:)?\s*\d{3} \d{3} \d{4}\.?$/, '').replace(/\s+/g, ' ').trim();
const item = (title: string, path: string, text: string) => `- [${title}](${abs(path)}): ${clean(text)}`;

export const GET: APIRoute = async () => {
  const f = site.facts;
  const posts = (await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.name} is a mobile washing machine repair service in Gauteng, South Africa. A technician comes to the customer's home, diagnoses the fault and gives a quote before any work starts. The business repairs washing machines only (front loaders, top loaders, twin tubs and washer-dryers) from all major brands.`,
    '',
    '## Key facts',
    '',
    `- Phone and WhatsApp: ${site.phone.display} (${site.phone.e164})`,
    `- Email: ${site.email}`,
    `- Website: ${site.url}/`,
    `- Areas covered: ${areaList()}, in Gauteng, South Africa. Local pages: ${site.localAreas.map((l) => l.name).join(', ')}.`,
    `- Years in business: ${f.yearsInBusiness}`,
    `- Repairs completed: ${f.repairsCompleted}`,
    `- Call-out fee: ${f.calloutFee}, ${f.calloutCondition}`,
    `- Warranty: ${f.warranty} warranty on parts and labour`,
    `- Arrival: on urgent call-outs the business aims to arrive ${f.arrivalTime}; this is an aim, not a guarantee`,
    ...(hasHours ? [`- Opening hours: ${hoursText()}`] : []),
    '- Repair prices other than the call-out fee are not published: the technician quotes after diagnosing the machine.',
    '- ProServ is an independent repairer. It is not an authorised agent of any brand.',
    '',
    '## Services',
    '',
    ...services.map((s) => item(s.name, serviceUrl(s.slug), s.description)),
    '',
    '## Washing machine problem guides',
    '',
    ...problems.map((p) => item(p.h1, problemUrl(p.slug), p.description)),
    '',
    '## Brands repaired',
    '',
    ...brands.map((b) => item(`${b.brand} washing machine repairs`, brandUrl(b.slug), b.description)),
    ...(otherBrands.length ? [`- Also repaired: ${otherBrands.join(', ')} and other major brands. See ${abs('/brands/')}`] : []),
    '',
    '## Error code guides (codes checked against the manufacturers\' own manuals)',
    '',
    ...errorGuides.map((g) => item(g.h1, errorCodeUrl(g.slug), g.description)),
    '',
    '## Areas',
    '',
    ...site.areas.map((a) => item(`Washing machine repairs ${a.inName}`, areaUrl(a.slug), areaContent[a.slug].description)),
    ...site.localAreas.map((a) => item(`Washing machine repairs ${a.inName}`, areaUrl(a.slug), areaContent[a.slug].description)),
    '',
    '## Guides and articles',
    '',
    ...posts.map((p) => item(p.data.title, `/blog/${p.id}/`, p.data.description)),
    '',
    '## Other pages',
    '',
    `- [Washing machine repair cost](${abs('/washing-machine-repair-cost/')}): what affects the price of a repair, and the call-out fee`,
    `- [Repair or replace a washing machine](${abs('/repair-or-replace/')}): how to decide whether a repair is worth it`,
    `- [Frequently asked questions](${abs('/faq/')}): booking, the call-out fee, quotes, the warranty and safety`,
    `- [About ProServ](${abs('/about/')}): who we are and how a repair works`,
    `- [Book a repair](${abs('/contact/')}): call, WhatsApp or the booking form`,
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
