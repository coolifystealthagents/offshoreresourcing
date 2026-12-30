import { Header, Footer } from "../components";
import { site } from "../data";
import { getCanonicalStatus, getDocuments } from "../../lib/content";
import { editorialPhotoFor } from "../visual-assets";
const formatDate = (date: string) => new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
export const metadata = {
  title: "Research",
  description:
    "Original research and source-backed analysis for planning Philippines-based support.",
  alternates: { canonical: "/research" },
};
const PAGE_SIZE = 24;

export default function Research() {
  const allResearch = getDocuments("research").filter((document) => !getCanonicalStatus(document).isDuplicate);
  const totalPages = Math.max(1, Math.ceil(allResearch.length / PAGE_SIZE));
  const researchPosts = allResearch.slice(0, PAGE_SIZE);
  return (
    <>
      <Header />
      <main className="research-index-page"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/agent-onboarding-prior-experience-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(7, 20, 38);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/agent-onboarding-prior-experience-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Manrope OR', 'Helvetica Neue', Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Customer support hiring: 48.9% cite up to 1 year of prior experience</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/customer-contact-workload-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(7, 20, 38);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/customer-contact-workload-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Instrument Sans OR', 'Manrope OR', 'Helvetica Neue', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Customer contact workload: 42.5% of service reps deal with upset people daily</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/when-does-a-work-queue-justify-a-new-hire-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(7, 20, 38);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/when-does-a-work-queue-justify-a-new-hire-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Instrument Sans OR', 'Manrope OR', 'Helvetica Neue', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">When does a work queue justify a new hire?</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/offshore-resourcing-services\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(7, 20, 38);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/offshore-resourcing-services.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Instrument Sans OR', 'Manrope OR', 'Helvetica Neue', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Recruiting support: Do candidates get duplicate invites?</strong><span>Read the study &rarr;</span></span></a></div>"}}/><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/work-queue-ownership\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(10, 16, 32);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/work-queue-ownership.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:'Instrument Sans OR', 'Manrope OR', 'Helvetica Neue', sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">What operations jobs say about task ownership</strong><span>Read the study &rarr;</span></span></a></div>"}} />
        <section className="research-hero">
          <div className="container research-hero-grid">
            <div>
              <p className="eyebrow">Offshore staffing research</p>
              <h1>Evidence for role scope, controls, and handoffs</h1>
              <p className="lead">
                Review the source record, method, limits, and operating context
                behind staffing scope, access, review, coverage, and handoff
                decisions.
              </p>
              <div className="research-meta">
                <span>{allResearch.length} reports</span>
                <span>{totalPages} pages</span>
                <span>Buyer controls</span>
              </div>
            </div>
            <aside
              className="research-hero-card"
              aria-label="Research quality signals"
            >
              <div>
                <strong>Evidence</strong>
                <span>Benchmarks and operating context</span>
              </div>
              <div>
                <strong>Review</strong>
                <span>Practical screening questions</span>
              </div>
              <div>
                <strong>Action</strong>
                <span>Implementation checks</span>
              </div>
            </aside>
          </div>
        </section>
        <section className="section research-library-section">
          <div className="container">
            <div className="research-card-grid">
              {researchPosts.length ? (
                researchPosts.map((p) => {
                  const image = editorialPhotoFor(`${p.title} ${p.category} ${p.slug}`);
                  return <a
                    className="research-library-card"
                    href={`/research/${p.slug}`}
                    key={p.slug}
                  >
                    <img className="research-card-image listing-card-image" src={image.src} width="1200" height="630" alt={image.alt}/>
                    <div className="research-card-copy">
                    <span className="research-card-badge">
                      {p.category}
                    </span>
                    <h2>{p.title}</h2>
                    <time dateTime={p.publishedAt}>Published {formatDate(p.publishedAt)}</time>
                    <p className="research-card-excerpt">{p.description}</p>
                    <div className="research-card-meta">
                      <span>{site.brand} Research</span>
                      <span>{p.sourceCount} sources</span>
                      <span>{Math.max(4, Math.ceil(p.body.split(/\s+/).filter(Boolean).length / 220))} min read</span>
                    </div>
                    </div>
                  </a>
                })
              ) : (
                <div className="research-library-card empty-state">
                  <span className="research-card-badge">Coming soon</span>
                  <h2>Research is being prepared</h2>
                  <p className="research-card-highlight">
                    The library will group reports by buyer controls,
                    benchmarks, and workflow design.
                  </p>
                  <p className="research-card-excerpt">
                    Visit the blog for practical planning guides while formal
                    research pages are prepared.
                  </p>
                  <a className="btn primary" href="/blog">
                    Visit the blog
                  </a>
                </div>
              )}
            </div>
            <nav className="pagination" aria-label="Research pages">
              {Array.from({ length: totalPages }, (_, i) => (
                <a
                  aria-current={i === 0 ? "page" : undefined}
                  href={i === 0 ? "/research" : `/research/page/${i + 1}`}
                  key={i}
                >
                  {i + 1}
                </a>
              ))}
            </nav>
          </div>
        </section>
        <section className="section research-methodology">
          <div className="container">
            <h2>Read the evidence before applying the recommendation</h2>
            <p>
              Each research page should make assumptions visible, separate
              sourced facts from recommendations, and translate findings into a
              role brief your team can review.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
