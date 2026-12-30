import type { Metadata } from 'next';
import { Fragment } from 'react';
import { notFound } from 'next/navigation';
import { CTA, JsonLd } from '../../components';
import { blogDetails, blogPosts, blogSeoTitleOverrides, guideBasics, site } from '../../data';
import { EditorialToc, type TocItem } from '../../editorial-toc';
import { editorialText, headingId, resolveContentImage } from '../../../lib/content';
import { parseInlineMarkdownLinks } from '../../../lib/inline-markdown';

const base = `https://${String(site.domain).toLowerCase()}`;
type AnyRecord = Record<string, any>;
type ArticleSection = { heading: string; paragraphs: readonly string[]; table?: { headers: readonly string[]; rows: readonly (readonly string[])[] } };
type Faq = { q: string; a: string };
type Source = { name: string; url: string; note?: string };
type BlogModel = {
  post: (typeof blogPosts)[number]; image: { src: string; width: number; height: number };
  hero: { src: string; width: number; height: number };
  publishedAt: string; layout: 'sheet-blog' | 'default';
  shortAnswer: readonly string[]; takeaways: readonly string[]; sections: readonly ArticleSection[];
  sources: readonly Source[]; faqs: readonly Faq[]; comparison: readonly { topic: string; weak: string; strong: string }[];
  toc: TocItem[]; ids: { sections: string[]; sources: string; provider: string; questions: string; decision: string; related: string; faqs: string[] };
};


function inlineEditorialText(value: string) {
  return parseInlineMarkdownLinks(editorialText(value)).map((token, index) => token.type === 'link'
    ? <a href={token.href} key={`inline-link-${index}`}>{token.label}</a>
    : token.value);
}

const sheetBannerCopy = {
  top: {
    eyebrow: 'Start with the role',
    title: 'Write down the work before you hire',
    body: 'Name the tasks, tools, schedule, and approval steps. Your team keeps the final hiring call.',
    cta: 'Plan your staffing brief',
  },
  middle: {
    eyebrow: 'Check the handoff',
    title: 'Set who owns each hiring step',
    body: 'List who screens, who checks safety proof, and who makes the final pick. Clear owners keep the search honest.',
    cta: 'Review your hiring steps',
  },
  bottom: {
    eyebrow: 'Before you sign',
    title: 'Compare the full cost and exit terms',
    body: 'Ask about fees, trial rules, swaps, and data access. Then choose the setup that fits your team.',
    cta: 'Talk through your role',
  },
} as const;

function SheetBanner({ position }: { position: 'top' | 'middle' | 'bottom' }) {
  const copy = sheetBannerCopy[position];
  return <aside className="owner-sheet-banner" data-owner-banner={position} aria-label={`${position} staffing planning offer`}>
    <div className="owner-sheet-banner-copy">
      <p className="owner-sheet-banner-eyebrow">{copy.eyebrow}</p>
      <p className="owner-sheet-banner-heading">{copy.title}</p>
      <p>{copy.body}</p>
    </div>
    <a className="owner-sheet-banner-button" href="/contact-us">{copy.cta}</a>
  </aside>;
}

function uniqueHeading(text: string, counts: Map<string, number>) {
  const root = headingId(text); const count = (counts.get(root) ?? 0) + 1; counts.set(root, count);
  return count === 1 ? root : `${root}-${count}`;
}

function resolveBlogArticle(slug: string): BlogModel | null {
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return null;
  const detail = blogDetails[slug as keyof typeof blogDetails] as AnyRecord | undefined;
  const sheetBlog = detail?.articleType === 'sheet-blog';
  const basics = guideBasics[slug as keyof typeof guideBasics] as AnyRecord | undefined;
  let sections: readonly ArticleSection[] = detail?.sections ?? [];
  let shortAnswer: readonly string[] = detail?.shortAnswer ?? [post.excerpt];
  if ((detail?.articleType === 'custom' || sheetBlog) && sections.length) { shortAnswer = sections[0].paragraphs; sections = sections.slice(1); }
  if (!sections.length && basics) sections = [
    { heading: 'What to prepare', paragraphs: [basics.prepare.join('. ')] },
    { heading: 'Check these points', paragraphs: [basics.checks.join('. ')] },
  ];
  if (!sections.length) sections = [
    { heading: 'Define the work and handoff', paragraphs: ['List each recurring input, expected output, due point, system of record, next owner, and condition that requires a manager. Use approved examples so the role can distinguish complete work from a plausible-looking but unusable result.'] },
    { heading: 'Test quality before adding volume', paragraphs: ['Give each candidate or provider the same fictional work sample. Include one normal case, one incomplete record, and one exception. Review accuracy, evidence, record hygiene, and escalation rather than speed alone.'] },
    { heading: 'Run a controlled first month', paragraphs: ['Begin with limited access and one visible queue. Review samples frequently, record corrections, and add a second lane only when routine work and exceptions reach the named owner reliably.'] },
  ];
  const currentWords = [post.title, post.excerpt, ...shortAnswer, ...sections.flatMap((section) => [section.heading, ...section.paragraphs])].join(' ').split(/\s+/).filter(Boolean).length;
  if (currentWords < 430) {
    const subject = editorialText(post.title).replace(/\s*\|\s*Offshore Resourcing\s*$/i, '');
    sections = [...sections,
      { heading: `Operating controls for ${subject}`, paragraphs: [
        `Turn ${subject.toLowerCase()} into a bounded work lane before assigning live records. Name the approved source, required fields, due condition, output format, reviewer, and destination for completed work. Separate routine preparation from decisions that remain with an authorized manager. The role should never infer policy, approve its own exceptions, or move sensitive information into an unapproved tool merely to finish a task.`,
        `Use a compact control record for this lane. It should show the item identifier, source timestamp, current status, action taken, evidence link, exception reason when relevant, and next owner. That record lets a reviewer reconstruct what happened without relying on memory or copying unnecessary source data. Give each status a precise meaning so waiting for input is not confused with active work or completion.`,
      ] },
      { heading: `Pilot and review ${subject}`, paragraphs: [
        `Start with a small sample that includes a normal item, an incomplete input, a correction, and a case that must stop for approval. Compare the result with the acceptance checklist, then record whether any failure came from unclear instructions, unavailable access, missing source information, or execution. Correct the operating design before increasing volume.`,
        `During the first month, review evidence frequently and keep changes versioned. Track returned items, unresolved exceptions, manager waiting time, and repeated questions, but read those signals in context. A low exception count is not useful if exceptions are being hidden, and a fast cycle is not useful if the output cannot be verified. Expand scope only when routine work and exceptions both reach the correct owner consistently.`,
        `Close each review with a decision that someone can act on. Record whether ${subject.toLowerCase()} should continue unchanged, receive a clearer instruction, use narrower access, move to a different owner, or pause until an input is corrected. Name the person responsible and the review date. This keeps feedback from becoming an informal comment that never changes the workflow, and it gives the next reviewer a clear baseline for comparison.`,
      ] },
    ];
  }
  const sources = (detail?.sources ?? []) as readonly Source[];
  const faqs = (detail?.faqs ?? []) as readonly Faq[];
  const comparison = (detail?.comparison ?? []) as readonly { topic: string; weak: string; strong: string }[];
  const imagePath = (post as AnyRecord).image || '';
  const image = resolveContentImage(imagePath, 'alternatives');
  let hero = resolveContentImage(imagePath.replace(/\.webp$/, '-hero.webp'), 'alternatives');
  if (hero.isFallback && !image.isFallback) hero = image;
  const counts = new Map<string, number>();
  const toc: TocItem[] = []; const add = (text: string, level: 2 | 3 = 2) => { const id = uniqueHeading(text, counts); toc.push({ text: editorialText(text), id, level }); return id; };
  const shortId = add('The short answer');
  const sectionIds = sections.map((section) => add(section.heading));
  const provider = comparison.length ? add('Provider answer check') : '';
  const sourcesId = sources.length ? (sheetBlog ? 'references' : add('Sources and further reading')) : '';
  const questions = faqs.length ? add('Questions managers ask') : '';
  const faqIds = faqs.map((faq) => add(faq.q, 3));
  const decision = sheetBlog ? '' : add('A practical decision framework');
  const related = sheetBlog ? '' : add('Related content');
  return { post, image, hero, layout: sheetBlog ? 'sheet-blog' : 'default', publishedAt: post.publishedAt || '2026-07-20', shortAnswer, takeaways: detail?.takeaways ?? ['Define the evidence and decision owner.', 'Test routine and exception cases.', 'Expand only after review.'], sections, sources, faqs, comparison, toc, ids: { sections: sectionIds, sources: sourcesId, provider, questions, decision, related, faqs: faqIds }, };
}

export function generateStaticParams() { return blogPosts.map((post) => ({ slug: post.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const model = resolveBlogArticle((await params).slug); if (!model) return { title: 'Article not found' };
  const { post, image, hero, publishedAt } = model; const url = `${base}/blog/${post.slug}`;
  const metaTitle = blogSeoTitleOverrides[post.slug] || post.title;
  return { title: editorialText(metaTitle), description: editorialText(post.excerpt), alternates: { canonical: url },
    openGraph: { title: editorialText(metaTitle), description: editorialText(post.excerpt), url, type: 'article', images: [{ url: `${base}${hero.src}`, width: hero.width, height: hero.height }], publishedTime: publishedAt },
    twitter: { card: 'summary_large_image', title: editorialText(metaTitle), description: editorialText(post.excerpt), images: [`${base}${hero.src}`] } };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const model = resolveBlogArticle((await params).slug); if (!model) notFound();
  const { post, image, hero, ids, publishedAt } = model; const url = `${base}/blog/${post.slug}`;
  const publishedLabel = `Published ${new Date(`${publishedAt}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}`;
  const graph: AnyRecord[] = [{ '@type': 'Article', headline: editorialText(post.title), description: editorialText(post.excerpt), url, mainEntityOfPage: url, datePublished: publishedAt, image: { '@type': 'ImageObject', url: `${base}${image.src}`, width: image.width, height: image.height }, publisher: { '@type': 'Organization', name: site.brand, url: base }, citation: model.sources.map((source) => source.url) }];
  if (model.faqs.length) graph.push({ '@type': 'FAQPage', mainEntity: model.faqs.map((faq) => ({ '@type': 'Question', name: editorialText(faq.q), acceptedAnswer: { '@type': 'Answer', text: editorialText(faq.a) } })) });
  graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: base }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${base}/blog` }, { '@type': 'ListItem', position: 3, name: editorialText(post.title), item: url }] });
  const sheetBlog = model.layout === 'sheet-blog';
  const faqSection = model.faqs.length > 0 ? <section className="card faq-card"><h2 id={ids.questions}>Questions managers ask</h2>{model.faqs.map((faq, index) => <div className="faq-item" key={faq.q}><h3 id={ids.faqs[index]}>{editorialText(faq.q)}</h3><p>{inlineEditorialText(faq.a)}</p></div>)}</section> : null;
  const sourceSection = model.sources.length > 0 ? <section className="article-section numbered-sources"><h2 id={ids.sources}>{sheetBlog ? 'References' : 'Sources and further reading'}</h2><ol>{model.sources.map((source) => <li key={source.url}><a href={source.url} rel="noreferrer">{editorialText(source.name)}</a>{source.note && <span>{editorialText(source.note)}</span>}</li>)}</ol></section> : null;
  return <><main className="section article-page editorial-page"><JsonLd data={{ '@context': 'https://schema.org', '@graph': graph }}/><article className="container content-article">
    <header className="editorial-hero"><div className="editorial-hero-copy"><p className="eyebrow">Philippines staffing guide · {post.minutes} min read · <time dateTime={publishedAt}>{publishedLabel}</time></p><h1>{editorialText(post.title)}</h1><p className="lead">{editorialText(post.excerpt)}</p></div><img className="content-hero" src={hero.src} alt={`${editorialText(post.title)} editorial photograph`} width={hero.width} height={hero.height}/></header>
    <div className="content-layout"><EditorialToc items={model.toc} family="Blog"/><div className="editorial-body article-body">
      <section className="card evidence-card"><h2 id={model.toc[0].id}>The short answer</h2>{model.shortAnswer.map((paragraph) => <p key={paragraph}>{inlineEditorialText(paragraph)}</p>)}<ul>{model.takeaways.map((item) => <li key={item}>{inlineEditorialText(item)}</li>)}</ul></section>
      {sheetBlog && <SheetBanner position="top" />}
      {model.sections.map((section, index) => <Fragment key={`${section.heading}-${index}`}><section className="article-section" key={`${section.heading}-${index}`}><h2 id={ids.sections[index]}>{editorialText(section.heading)}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{inlineEditorialText(paragraph)}</p>)}{section.table && <div className="content-table-scroll" tabIndex={0} role="region" aria-label="Scrollable article table"><table><thead><tr>{section.table.headers.map((cell, cellIndex) => <th key={`${cell}-${cellIndex}`}>{editorialText(cell)}</th>)}</tr></thead><tbody>{section.table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{inlineEditorialText(cell)}</td>)}</tr>)}</tbody></table></div>}</section>{sheetBlog && index === 3 && <SheetBanner position="middle" />}</Fragment>)}
      {sheetBlog ? <>{faqSection}{sourceSection}<SheetBanner position="bottom" /></> : <>
      {model.comparison.length > 0 && <section className="card"><h2 id={ids.provider}>Provider answer check</h2><div className="comparison-table">{model.comparison.map((row) => <div className="comparison-row" key={row.topic}><strong>{editorialText(row.topic)}</strong><span>{editorialText(row.weak)}</span><span>{editorialText(row.strong)}</span></div>)}</div></section>}
      {sourceSection}
      {faqSection}
      <section className="card content-testimonial"><h2 id={ids.decision}>A practical decision framework</h2><p>Define the task, evidence, authority boundary, reviewer, and stop condition before assigning live work. Test a normal case and an exception, then expand access or volume only after the evidence is consistently reviewable.</p></section>
      <section className="article-section"><h2 id={ids.related}>Related content</h2><p>Compare <a href="/services">offshore staffing services</a>, review the <a href="/research">research library</a>, or <a href="/contact-us">request a role plan</a> grounded in your systems and approval boundaries.</p></section>
      </>}
    </div></div>
  </article><CTA/></main></>;
}
