import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = process.cwd();
const read = file => readFileSync(path.join(root, file), 'utf8');
const components = read('app/components.tsx');
const contact = read('app/contact-us/page.tsx');
const reviews = read('app/reviews.ts');
const commercialData = read('app/commercial-data.ts');
const data = read('app/data.ts');
const form = read('app/contact-us/StandardContactForm.tsx');
const contactApi = read('app/api/contact/route.ts');
const globalCss = read('app/globals.css');
const acrClient = read('app/acr-client.tsx');

function exportedMetadataObject(source, file = 'metadata.tsx') {
  const syntax = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const declarations = syntax.statements.flatMap(statement => {
    if (!ts.isVariableStatement(statement) || !statement.modifiers?.some(modifier => modifier.kind === ts.SyntaxKind.ExportKeyword)) return [];
    return statement.declarationList.declarations.filter(declaration => ts.isIdentifier(declaration.name) && declaration.name.text === 'metadata');
  });
  assert.equal(declarations.length, 1, `${file} must export exactly one metadata declaration`);
  const initializer = declarations[0].initializer;
  assert.ok(initializer && ts.isObjectLiteralExpression(initializer), `${file} metadata must be an object literal`);
  return initializer;
}

function staticPropertyName(property, file) {
  assert.ok(ts.isIdentifier(property.name) || ts.isStringLiteral(property.name) || ts.isNumericLiteral(property.name), `${file} metadata contains an unsupported property name`);
  return property.name.text;
}

function directProperty(object, name, file) {
  for (const property of object.properties) {
    assert.ok(ts.isPropertyAssignment(property), `${file} metadata may only contain direct property assignments`);
    assert.ok(!ts.isComputedPropertyName(property.name), `${file} metadata may not contain computed properties`);
    staticPropertyName(property, file);
  }
  const matches = object.properties.filter(property => staticPropertyName(property, file) === name);
  assert.equal(matches.length, 1, `${file} metadata must contain exactly one direct ${name} property`);
  return matches[0].initializer;
}

function exactString(initializer, expected, label) {
  assert.ok(ts.isStringLiteral(initializer) || ts.isNoSubstitutionTemplateLiteral(initializer), `${label} must be a string literal`);
  assert.equal(initializer.text, expected, `${label} must match exactly`);
}

function jpegDimensions(file) {
  const bytes = readFileSync(path.join(root, file));
  for (let offset = 2; offset < bytes.length - 9;) {
    if (bytes[offset] !== 0xff) { offset += 1; continue; }
    const marker = bytes[offset + 1];
    offset += 2;
    if (marker === 0xd8 || marker === 0xd9) continue;
    const length = bytes.readUInt16BE(offset);
    if ((marker >= 0xc0 && marker <= 0xc3) || (marker >= 0xc5 && marker <= 0xc7) || (marker >= 0xc9 && marker <= 0xcb) || (marker >= 0xcd && marker <= 0xcf)) {
      return { width: bytes.readUInt16BE(offset + 5), height: bytes.readUInt16BE(offset + 3) };
    }
    offset += length;
  }
  throw new Error(`${file} has no readable JPEG dimensions`);
}

function slugsFrom(source, start, end) {
  const section = source.slice(source.indexOf(start), end ? source.indexOf(end, source.indexOf(start)) : undefined);
  return [...section.matchAll(/slug:\s*["']([^"']+)["']/g)].map(match => match[1]);
}

test('header has exact primary routes and visible partner attribution in header and footer', () => {
  const nav = components.match(/<nav className="links fleet-links"[\s\S]*?<\/nav>/)?.[0] || '';
  const links = [...nav.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)].map(match => [match[2], match[1]]);
  assert.deepEqual(links, [['Home', '/'], ['Services', '/services'], ['Contact Us', '/contact-us']]);
  assert.match(components, /<PartnerAttribution \/>[\s\S]*<\/header>/);
  assert.match(components, /<PartnerAttribution footer \/>/);
  assert.match(components, /Powered by StealthAgents/);
  assert.match(globalCss, /partner-attribution span\{position:static;width:auto;height:auto;overflow:visible;clip:auto\}/);
  assert.doesNotMatch(globalCss, /partner-attribution span\{position:absolute;width:1px/);
});

test('reviews contain exactly fourteen unique records with official record provenance', () => {
  const names = [...reviews.matchAll(/name:\s*'([^']+)'/g)].map(match => match[1]);
  assert.equal(names.length, 14);
  assert.equal(new Set(names).size, names.length);
  assert.equal((reviews.match(/\.\.\.officialSource/g) || []).length, 14);
  assert.match(reviews, /sourceLabel: 'Stealth Agents official homepage'/);
  assert.match(reviews, /sourceUrl: 'https:\/\/stealthagents\.com\/'/);
  assert.match(components, />StealthAgents reviews</);
  assert.match(components, />Source: Stealth Agents</);
  assert.match(components, /href=\{review\.sourceUrl\}[\s\S]*\{review\.sourceLabel\}/);
  const marquee = components.match(/export function ReviewsMarquee[\s\S]*$/)?.[0] || '';
  assert.doesNotMatch(marquee, /<button|controls=/);
  assert.match(globalCss, /\.review-source\{display:inline-block/);
  assert.match(globalCss, /@keyframes review-marquee/);
  assert.match(globalCss, /prefers-reduced-motion:reduce[\s\S]*nth-child\(n\+15\)/);
  assert.match(components, /tabIndex=\{duplicate \? -1 : undefined\}/);
  assert.match(globalCss, /@media\(prefers-reduced-motion:reduce\)[\s\S]*?\.review-viewport\{overflow-x:auto;[\s\S]*?\.review-track\{width:max-content;display:flex;animation:none;will-change:auto\}/);
  assert.doesNotMatch(globalCss, /@media\(prefers-reduced-motion:reduce\)[^{]*\{[^}]*\.review-track\{[^}]*display:grid/);
});

test('contact keeps intake form, official team plate, reviews, and responsive order', () => {
  assert.doesNotMatch(contact, /oncehub|iframe/i);
  assert.match(contact, /stealth-agents-team-bacolod\.jpg/);
  assert.match(contact, /<figcaption><img[^>]+stealth-agents-logo\.png[\s\S]*?<strong>Official team, Bacolod<\/strong>/);
  assert.match(contact, /<StandardContactForm[\s\S]*<ReviewsMarquee\/>/);
  const contactCss = read('app/contact-us/contact.module.css');
  assert.match(contactCss, /grid-template-areas:"copy form" "reviews form"/);
  assert.match(contactCss, /grid-template-areas:"copy" "form" "reviews"/);
});

test('approved contact form contract and API mappings are preserved', () => {
  for (const field of ['firstName', 'lastName', 'email', 'phoneLocal', 'countryCode', 'companyName', 'website', 'companySize', 'positions', 'referral', 'referralSpecify', 'message']) assert.match(form, new RegExp(`name=["']${field}["']`), `missing form field ${field}`);
  for (const label of ['First Name *', 'Last Name *', 'Business Email *', 'Phone Number *', 'Company Name *', 'Website / URL', 'Company Size *', 'How Many Positions to Fill *', 'How Did You Hear About Us? *', 'Please Specify *', 'Message']) assert.ok(form.includes(label), `missing approved label ${label}`);
  assert.doesNotMatch(form, /Not Accepting Personal Email/);
  assert.match(form, /textarea name="message" rows=\{4\}/);
  assert.match(form, /textarea\{resize:vertical;min-height:64px\}/);
  assert.match(form, /@media\(max-width:700px\)[\s\S]*textarea\{min-height:150px\}/);
  assert.match(form, /<h2>Tell us about the role<\/h2>/);
  assert.match(form, /source: "contact-form", formId: "contactPageForm"/);
  assert.match(form, /acrTracker\?\.trackLead/);
  assert.match(form, /endpoint = "\/api\/contact", encoding = "form"/);
  assert.doesNotMatch(form, /const tracker = .*acrTracker\?\.trackLead/);
  assert.doesNotMatch(form, /catch[\s\S]*trackLead[\s\S]*location\.assign/);
  assert.match(form, /window\.location\.assign\("\/thank-you"\)/);
  assert.match(form, /We could not submit your request\. Please try again\./);
  for (const key of ['phoneLocal', 'countryCode', 'phoneCountryCode', 'country_code', "text(form, 'phone'", 'referralSpecify']) assert.ok(contactApi.includes(key), `API mapping missing ${key}`);
  assert.match(contactApi, /referral === 'Other' \? `Other: \$\{referralSpecify\}` : referral/);
  assert.match(contactApi, /Complete the following required fields/);
  for (const required of ['phone number', 'company name', 'company size', 'positions to fill', 'referral source', 'referral details']) assert.ok(contactApi.includes(required));
  assert.match(contactApi, /full_name: name,[\s\S]*company_name: business,[\s\S]*how_they_heard: referralForUpstream/);
  assert.match(contactApi, /new URL\('\/thank-you\?lead=accepted'/);
  assert.match(contactApi, /request\.body\.getReader\(\)/);
  assert.match(contactApi, /bytes > MAX_BODY_BYTES/);
  assert.match(contactApi, /reader\.cancel\('Body limit exceeded'\)/);
  assert.doesNotMatch(contactApi, /await request\.formData\(\)/);
});

test('the contact component exclusively owns enhanced submission', () => {
  assert.doesNotMatch(acrClient, /addEventListener\(['"]submit/);
  assert.doesNotMatch(acrClient, /fetch\(action/);
  assert.match(form, /new URLSearchParams\(payload\)/);
  assert.match(form, /if \(!response\.ok\) throw new Error/);
});

test('legacy cancellation URL consolidates permanently', () => {
  assert.match(read('app/cancellation/page.tsx'), /permanentRedirect\(['"]\/cancellation-policy['"]\)/);
  assert.doesNotMatch(read('app/sitemap.xml/route.ts'), /['"]\/cancellation['"]/);
});

test('editorial conversion banners preserve attribution on the canonical contact route', () => {
  const profile = JSON.parse(read('app/blog-banner-profile.json'));
  const variants = Object.values(profile.positions).flat();
  assert.equal(variants.length, 9);
  for (const variant of variants) assert.equal(variant.href, '/contact-us');
  assert.match(read('app/blog-banners.tsx'), /utm_content: `\$\{position\}_\$\{variant\}`/);
});

test('commercial process layouts do not generate decorative sequence numbers', () => {
  assert.doesNotMatch(globalCss, /counter-(?:reset|increment)\s*:\s*(?:step|operation)/);
  assert.doesNotMatch(globalCss, /content\s*:\s*['"]?0?['"]?\s*counter\((?:step|operation)/);
});

test('index routes own their canonical metadata and research links only canonical records', () => {
  const indexMetadata = new Map([
    ['app/blog/page.tsx', ['Blog', '/blog']],
    ['app/research/page.tsx', ['Research', '/research']],
    ['app/alternatives/page.tsx', ['Alternatives', '/alternatives']],
  ]);
  for (const [file, [title, canonical]] of indexMetadata) {
    const source = read(file);
    const metadata = exportedMetadataObject(source, file);
    exactString(directProperty(metadata, 'title', file), title, `${file} metadata.title`);
    const alternates = directProperty(metadata, 'alternates', file);
    assert.ok(ts.isObjectLiteralExpression(alternates), `${file} metadata.alternates must be an object literal`);
    exactString(directProperty(alternates, 'canonical', `${file} metadata.alternates`), canonical, `${file} metadata.alternates.canonical`);
  }
  const rootTitle = directProperty(exportedMetadataObject(read('app/layout.tsx'), 'app/layout.tsx'), 'title', 'app/layout.tsx');
  assert.ok(ts.isObjectLiteralExpression(rootTitle), 'root metadata.title must be an object literal');
  exactString(directProperty(rootTitle, 'default', 'app/layout.tsx title'), 'Offshore Resourcing | Plan offshore roles', 'root metadata.title.default');
  exactString(directProperty(rootTitle, 'template', 'app/layout.tsx title'), '%s | Offshore Resourcing', 'root metadata.title.template');
  const escapedTitleFixture = exportedMetadataObject(String.raw`export const metadata = { title: "Blog", t\u0069tle: dynamicTitle };`, 'escaped-title-fixture.tsx');
  assert.throws(() => directProperty(escapedTitleFixture, 'title', 'escaped-title-fixture.tsx'), /exactly one direct title property/);
  const escapedCanonicalFixture = exportedMetadataObject(String.raw`export const metadata = { alternates: { canonical: "/blog", "can\u006fnical": "/wrong" } };`, 'escaped-canonical-fixture.tsx');
  const fixtureAlternates = directProperty(escapedCanonicalFixture, 'alternates', 'escaped-canonical-fixture.tsx');
  assert.ok(ts.isObjectLiteralExpression(fixtureAlternates));
  assert.throws(() => directProperty(fixtureAlternates, 'canonical', 'escaped-canonical-fixture.tsx alternates'), /exactly one direct canonical property/);
  const paginatedBlog = read('app/blog/page/[page]/page.tsx');
  assert.match(paginatedBlog, /generateMetadata/);
  assert.match(paginatedBlog, /if \(!\/\^\[1-9\]\\d\*\$\/\.test\(page\)\) return null/);
  assert.match(paginatedBlog, /Number\.isSafeInteger\(pageNumber\)/);
  assert.match(paginatedBlog, /pageNumber === null \|\| pageNumber > totalPages\) notFound\(\)/);
  assert.match(paginatedBlog, /title: `Blog page \$\{pageNumber\}`/);
  assert.doesNotMatch(paginatedBlog, /title: `[^`]*\| Offshore Resourcing`/);
  assert.match(paginatedBlog, /canonical: pageNumber === 1 \? "\/blog" : `\/blog\/page\/\$\{pageNumber\}`/);
  assert.match(paginatedBlog, /if \(n === 1\) permanentRedirect\("\/blog"\)/);
  const researchIndex = read('app/research/page.tsx');
  assert.match(researchIndex, /getCanonicalStatus/);
  assert.match(researchIndex, /filter\([^\n]+!getCanonicalStatus\([^\n]+\.isDuplicate/);
});

test('commercial service guides are substantial and exactly match app data slugs', () => {
  const commercialSlugs = slugsFrom(commercialData, 'export const commercialServices', 'export const serviceBySlug');
  const dataSlugs = slugsFrom(data, 'export const services', 'export const serviceDetails');
  const servicesSection = commercialData.slice(commercialData.indexOf('export const commercialServices'), commercialData.indexOf('export const serviceBySlug'));
  assert.equal(commercialSlugs.length, 17);
  assert.deepEqual(commercialSlugs, dataSlugs);
  for (const key of ['scope:', 'inputs:', 'workflow:', 'deliverables:', 'boundaries:', 'qualityControls:', 'scenarios:', 'faqs:', 'related:']) assert.equal((servicesSection.match(new RegExp(key, 'g')) || []).length, commercialSlugs.length, `${key} must exist for every service`);
  const detail = read('app/services/[slug]/page.tsx');
  for (const field of ['scope', 'inputs', 'workflow', 'deliverables', 'boundaries', 'qualityControls', 'scenarios', 'faqs', 'related']) assert.match(detail, new RegExp(`service\\.${field}`));
});

test('about, sitemap, redirects, scheduler, confirmation, and recovery routes are wired', () => {
  const about = read('app/about/page.tsx');
  assert.match(about, /alternates: \{ canonical \}/);
  assert.match(about, /Operating model/);
  assert.match(about, /Accountabilities/);
  assert.match(about, /StealthAgents role/);
  assert.match(read('app/sitemap.xml/route.ts'), /'\/about'/);
  assert.match(read('app/contact/page.tsx'), /permanentRedirect\('\/contact-us'\)/);
  const thanks = read('app/thank-you/page.tsx');
  assert.match(thanks, /src="https:\/\/go\.oncehub\.com\/StealthAgentsTeam\?brdr=1pxd8d8d8&amp;dt=&amp;em=1&amp;Si=1&amp;redirect_url=/);
  assert.match(thanks, /redirect_url=https%3A%2F%2Foffshoreresourcing\.com%2Fthanks-whats-next/);
  assert.match(thanks, /Completed a booking\?[\s\S]*href="\/thanks-whats-next"/);
  assert.match(read('app/thanks-whats-next/page.tsx'), /robots: \{ index: false, follow: false \}/);
  const notFound = read('app/not-found.tsx');
  assert.match(notFound, /Return home/);
  assert.match(notFound, /Browse services/);
  assert.match(notFound, /<img/);
});

test('commercial copy avoids prohibited dash punctuation and keeps section labels', () => {
  const files = ['app/page.tsx', 'app/components.tsx', 'app/services/page.tsx', 'app/services/[slug]/page.tsx', 'app/contact-us/page.tsx', 'app/about/page.tsx', 'app/thank-you/page.tsx', 'app/thanks-whats-next/page.tsx', 'app/not-found.tsx'];
  for (const file of files) {
    const source = read(file);
    assert.doesNotMatch(source, /[–—]/, `${file} contains prohibited dash punctuation`);
    const visibleLiterals = [...source.matchAll(/>([^<{]+)</g)].map(match => match[1]);
    for (const text of visibleLiterals) assert.doesNotMatch(text, /--/, `${file} contains a visible double hyphen`);
  }
  assert.match(read('app/page.tsx'), /signal-label/);
  assert.match(read('app/services/page.tsx'), /section-kicker/);
  assert.match(read('app/services/[slug]/page.tsx'), /section-kicker/);
});

test('commercial image declarations match source dimensions and social metadata', () => {
  assert.deepEqual(jpegDimensions('public/brand/stealth-agents-team-bacolod.jpg'), { width: 1906, height: 1080 });
  for (const file of ['app/page.tsx', 'app/contact-us/page.tsx', 'app/about/page.tsx', 'app/thanks-whats-next/page.tsx']) {
    for (const tag of read(file).matchAll(/<img[^>]+stealth-agents-team-bacolod\.jpg[^>]*>/g)) assert.match(tag[0], /width="1906" height="1080"/, `${file} has incorrect team image dimensions`);
  }
  for (const file of ['app/components.tsx', 'app/contact-us/page.tsx', 'app/about/page.tsx']) {
    for (const tag of read(file).matchAll(/<img[^>]+stealth-agents-logo\.png[^>]*>/g)) assert.match(tag[0], /width="149" height="50"/, `${file} has incorrect logo dimensions`);
  }
  assert.match(read('app/services/page.tsx'), /width="1200" height="630"/);
  assert.match(read('app/services/[slug]/page.tsx'), /width="1200" height="630"/);
  for (const file of ['app/page.tsx', 'app/services/page.tsx', 'app/services/[slug]/page.tsx', 'app/contact-us/page.tsx', 'app/about/page.tsx']) assert.match(read(file), /twitter:/, `${file} needs page specific Twitter metadata`);
});

test('service schema identifies staffing provider and editorial publisher', () => {
  const detail = read('app/services/[slug]/page.tsx');
  assert.match(detail, /provider:\{'@type':'Organization',name:'StealthAgents',url:'https:\/\/stealthagents\.com\/'\}/);
  assert.match(detail, /publisher:\{'@type':'Organization',name:'Offshore Resourcing',url:base\}/);
  assert.doesNotMatch(detail, /provider:\{'@type':'Organization',name:'Offshore Resourcing'/);
});

test('adjacent partner logos are decorative', () => {
  assert.match(components, /stealth-agents-logo\.png" width="149" height="50" alt=""/);
  assert.match(contact, /stealth-agents-logo\.png" width="149" height="50" alt=""/);
});

test('blog inline markdown links render through a safe URL allowlist', () => {
  const source = read('lib/inline-markdown.ts');
  const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  const module = { exports: {} };
  new Function('exports', 'module', compiled)(module.exports, module);
  const { safeInlineHref, parseInlineMarkdownLinks } = module.exports;
  for (const href of ['/blog/example', '/contact-us?from=article#form', 'https://example.com/path', 'http://example.com']) assert.equal(safeInlineHref(href), href);
  for (const href of ['//evil.example/path', '/\\evil.example/path', 'https://evil.example\\path', 'https://user:pass@example.com', 'javascript:alert(1)', 'data:text/html,test', '/line\nbreak']) assert.equal(safeInlineHref(href), null);
  assert.deepEqual(parseInlineMarkdownLinks('Read [one](/blog/one) and [two](https://example.com).'), [
    { type: 'text', value: 'Read ' },
    { type: 'link', label: 'one', href: '/blog/one' },
    { type: 'text', value: ' and ' },
    { type: 'link', label: 'two', href: 'https://example.com' },
    { type: 'text', value: '.' },
  ]);
  assert.deepEqual(parseInlineMarkdownLinks('Keep [unsafe](//evil.example) visible.'), [{ type: 'text', value: 'Keep [unsafe](//evil.example) visible.' }]);
  const article = read('app/blog/[slug]/page.tsx');
  assert.match(article, /parseInlineMarkdownLinks\(editorialText\(value\)\)/);
  assert.match(article, /model\.shortAnswer\.map\(\(paragraph\) => <p key=\{paragraph\}>\{inlineEditorialText\(paragraph\)\}<\/p>\)/);
  assert.match(article, /section\.paragraphs\.map\(\(paragraph\) => <p key=\{paragraph\}>\{inlineEditorialText\(paragraph\)\}<\/p>\)/);
  assert.match(article, /<p>\{inlineEditorialText\(faq\.a\)\}<\/p>/);
  assert.doesNotMatch(article, /dangerouslySetInnerHTML[^\n]+inlineEditorialText/);
});

test('security headers, registry keys, hero structure, and custom 404 remain complete', () => {
  const config = read('next.config.mjs');
  for (const header of ['Content-Security-Policy', 'Strict-Transport-Security', 'X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy']) assert.ok(config.includes(header));
  const registry = JSON.parse(read('design-registry.json'))[0];
  for (const key of ['domain', 'industry', 'audience', 'designFamily', 'heroComposition', 'typeCharacter', 'paletteFamily', 'shapeGrammar', 'imageTreatment', 'sectionRhythm', 'navigationTreatment', 'motionSignature', 'density', 'signatureElement']) assert.ok(registry[key], `registry key ${key} is missing`);
  for (const file of ['app/page.tsx', 'app/services/page.tsx', 'app/contact-us/page.tsx', 'app/about/page.tsx', 'app/thank-you/page.tsx', 'app/thanks-whats-next/page.tsx', 'app/not-found.tsx']) assert.equal((read(file).match(/<h1\b/g) || []).length, 1, `${file} must have one hero H1`);
  const notFound = read('app/not-found.tsx');
  assert.match(notFound, /Return home/);
  assert.match(notFound, /Browse services/);
});
