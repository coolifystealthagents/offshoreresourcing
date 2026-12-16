import './handoffs.css';
import type { Metadata } from 'next';
import { Header, Footer, CTA } from '../components';
import { commercialServices } from '../commercial-data';
import { defaultSocialImage } from '../../lib/seo';
import { ProcessIcon } from '../visual-assets';

const canonical = 'https://offshoreresourcing.com/services';
const description = 'Explore Philippines based staffing services with practical scope, workflows, controls, and manager decision boundaries.';
const socialImage = { url: defaultSocialImage, width: 1200, height: 630, alt: 'Philippines staffing service directory' };
export const metadata: Metadata = { title: 'Services', description, alternates: { canonical }, openGraph: { title: 'Offshore Resourcing Services', description, url: canonical, images: [socialImage] }, twitter: { card: 'summary_large_image', title: 'Offshore Resourcing Services', description, images: [socialImage] } };

const serviceGroups = [
  { id: 'find-and-interview', title: 'Find and interview candidates', slugs: ['talent-sourcing-support', 'candidate-screening-coordination', 'interview-scheduling', 'recruitment-administration'] },
  { id: 'plan-and-report', title: 'Plan coverage and report headcount', slugs: ['workforce-planning-support', 'performance-reporting', 'schedule-coordination'] },
  { id: 'onboard-and-support', title: 'Onboard and support employees', slugs: ['onboarding-coordination', 'training-administration', 'people-operations-support', 'offshore-payroll-support', 'compliance-document-administration', 'retention-program-support','outsourced-employee-grievance-handling'] },
  { id: 'coordinate-vendors-and-records', title: 'Coordinate vendors, events, and records', slugs: ['outsourced-vendor-coordination-services','outsourced-event-coordination-agency','document-processing-outsourcing','managed-contract-administration-service'] },
];

export default function Services() { return <><Header/><main className="commercial-page services-page">
  <section className="directory-hero"><div className="commercial-shell directory-hero-grid">
    <div>
      <p className="signal-label hero-badge"><span aria-hidden="true">★</span> Service operating guides</p>
      <h1>Match recurring work<br/><span>to a documented lane.</span></h1>
      <p className="hero-lead">Compare the task inputs, finished deliverables, reviewer handoffs, access limits, and stop points for Philippines-based support roles.</p>
      <ul className="hero-checklist"><li>Required files, records, and systems</li><li>Finished outputs and quality checks</li><li>Queue owners and escalation points</li><li>Decisions that stay with your team</li></ul>
      <div className="hero-actions"><a className="signal-button" href="#service-directory">Compare Service Lanes <span aria-hidden="true">→</span></a><a className="text-link" href="/contact-us">Plan a role</a></div>
    </div>
    <div className="directory-visual" data-tilt>
      <figure className="directory-photo">
        <img src="/images/photos/services-hero.jpg" width="1600" height="1067" alt="Four recruiting operations colleagues planning service lanes around a table"/>
        <figcaption>Service design session · recruiting operations team</figcaption>
      </figure>
      <div className="figure-badge"><i>✓</i> {commercialServices.length} documented lanes</div>
    </div>
  </div></section>
  <section className="commercial-section services-directory" id="service-directory"><div className="commercial-shell"><div className="section-heading"><p className="section-kicker">Service directory</p><h2>Compare the input, output, reviewer, and stop point.</h2><p>Open a guide for task examples, systems, acceptance checks, launch steps, and manager-owned decisions.</p></div><nav className="or-categories" aria-label="Service categories">{serviceGroups.map(group=><a key={group.id} href={`#${group.id}`}>{group.title}</a>)}</nav>{serviceGroups.map(group=><section className="or-directory-group" key={group.id} id={group.id}><h2>{group.title}</h2><div className="directory-grid">{commercialServices.filter(service=>group.slugs.includes(service.slug)).map(service=><article key={service.slug}><img className="listing-card-image" src={service.heroImage} width="1200" height="630" alt={service.heroAlt}/><div><h3>{service.title}</h3><p>{service.description}</p><p className="audience-line"><strong>Useful for:</strong> {service.audience}</p><a href={`/services/${service.slug}`}>See inputs and handoffs</a></div></article>)}</div></section>)}</div></section>
  <section className="commercial-section service-map-section"><div className="commercial-shell service-map-grid">
    <div><p className="section-kicker">Lane map</p><h2>How the service lanes fit together.</h2><p>Compare adjacent lanes before combining tasks into a role. Each lane keeps its own inputs, finished output, review point, and manager-owned decision boundary.</p><ul className="plain-checks"><li>Start with one recurring queue and a finished example</li><li>Keep systems, coverage, and review in one record</li><li>Expand only after routine and exception work is stable</li></ul></div>
    <figure className="service-map-figure"><img src="/images/thumbnail-backgrounds/global-team-grid.webp" width="1200" height="630" alt="Philippines-based operations team mapping service lanes with printed charts and a wall display"/><figcaption>Lane planning session · Philippines operations team</figcaption></figure>
  </div></section>
  <section className="commercial-section tinted-section"><div className="commercial-shell boundary-grid"><div><p className="section-kicker">Decision guidance</p><h2>Begin where work is recurring and reviewable.</h2><p>A practical first lane has stable inputs, a visible output, enough examples to teach the standard, and a manager who can resolve exceptions.</p></div><div className="decision-cards"><article><h3>Good first lane</h3><p>Repeatable administration, coordination, record updates, research, and reporting preparation.</p></article><article><h3>Needs internal ownership</h3><p>Strategy, sensitive judgment, policy exceptions, payment authority, and final employment decisions.</p></article></div></div></section>
  <section className="commercial-section aubergine-section"><div className="commercial-shell"><div className="section-heading"><p className="section-kicker">Launch handoff</p><h2>Move a proven task into a named queue.</h2></div><ol className="process-list"><li><ProcessIcon name="scope"/><div><h3>Document the task</h3><p>Record the trigger, inputs, systems, expected volume, coverage hours, and stop points.</p></div></li><li><ProcessIcon name="calibrate"/><div><h3>Check sample work</h3><p>Review a realistic sample against the acceptance criteria and correct unclear instructions.</p></div></li><li><ProcessIcon name="operate"/><div><h3>Assign the queue</h3><p>Name the contributor, reviewer, due time, destination, backup, and escalation owner.</p></div></li><li><ProcessIcon name="review"/><div><h3>Review before expanding</h3><p>Sample completed work and resolve repeated exceptions before adding volume or access.</p></div></li></ol></div></section>
  <section className="commercial-section faq-section"><div className="commercial-shell narrow-shell"><p className="section-kicker">Service questions</p><h2>Set the working rules before recruiting begins.</h2><details><summary>Can several services sit in one role?</summary><p>Related tasks can be combined when they share systems, schedule, risk, and manager ownership. Avoid combining unrelated queues only to fill time.</p></details><details><summary>How should we compare service lanes?</summary><p>Compare the recurring workload, access sensitivity, exception rate, review capacity, and consequence of an error.</p></details><details><summary>What should we provide at intake?</summary><p>Bring one or two finished examples, the source systems, expected volume, required coverage, and the people who approve exceptions.</p></details></div></section>
  <CTA/>
</main><Footer/></>; }
