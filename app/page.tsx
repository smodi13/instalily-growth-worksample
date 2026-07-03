"use client";

import { useEffect, useState } from "react";

const downloads = [
  {
    label: "Completed Excel Model",
    detail: "Formula-driven workbook with sample account assumptions and outputs.",
    href: "/downloads/InstaLILY_Use_Case_Assessment_and_ROI_Toolkit_Completed.xlsx"
  },
  {
    label: "Starter Excel Model",
    detail: "Same structure with customer inputs ready to update.",
    href: "/downloads/InstaLILY_Use_Case_Assessment_and_ROI_Toolkit_Starter.xlsx"
  },
  {
    label: "PDF Memo",
    detail: "Eight-page pilot memo with scoring, metrics, ROI, and operating cadence.",
    href: "/downloads/InstaLILY_Growth_Use_Case_Assessment_Pilot_Memo.pdf"
  },
  {
    label: "Presentation Deck",
    detail: "Ten-slide executive narrative for the work sample.",
    href: "/downloads/InstaLILY_Growth_Use_Case_Assessment_Deck.pptx"
  }
];

const factors = [
  "RFQ volume +18%",
  "Quote queue age 28 hrs",
  "AOV $3.25K",
  "Win rate 24.0%",
  "Gross margin 27%",
  "Prep time 24 min",
  "Data readiness 3.3 of 5",
  "Pilot length 90 days",
  "Expansion path clear"
];

const companies = [
  {
    title: "Industrial distributor",
    score: "4.5",
    note: "High RFQ volume, part lookup friction, and measurable quote outcomes."
  },
  {
    title: "Healthcare operations",
    score: "3.9",
    note: "Document-heavy workflows and clear review steps, but compliance must be mapped early."
  },
  {
    title: "Supply chain operator",
    score: "3.8",
    note: "Good fit when exceptions and status requests are repetitive and data paths are reachable."
  }
];

const framework = [
  ["Workflow pain", "Frequent work that slows sales or service quality."],
  ["Data readiness", "Required catalog, pricing, customer, and order data can be reached."],
  ["Measurable pilot", "Baseline, target, owner, and source are clear before launch."],
  ["Expansion path", "The first workflow creates a credible second and third surface."]
];

export default function Home() {
  const [progress, setProgress] = useState(0);
  const [accountFacts, setAccountFacts] = useState("Customer receives 1,200 RFQs per month. Reps spend 24 minutes preparing an average quote. Median response time is 28 hours. Quote win rate is 24 percent. Pricing uses customer tier, product group, and margin rules. Data lives in ERP, CRM, catalog, and inboxes.");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  async function runAnalysis() {
    setLoading(true);
    setError("");
    setAnalysis("");
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: accountFacts })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setAnalysis(data.result || data.text || 'No analysis returned.');
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <div className="scrollProgress" style={{ width: `${progress}%` }} />
      <nav className="nav">
        <a className="brand" href="#top">Sahil Modi</a>
        <div className="navLinks">
          <a href="#framework">Framework</a>
          <a href="#model">Toolkit</a>
          <a href="#analyst">Analyst</a>
          <a href="#downloads">Downloads</a>
        </div>
      </nav>

      <section id="top" className="hero">
        <div className="heroMotion heroMotionOne" />
        <div className="heroMotion heroMotionTwo" />
        <div className="gridGlow" />
        <div className="heroText">
          <p className="eyebrow">Growth and Business Analyst work sample</p>
          <h1>Use case assessment and pilot ROI toolkit for InstaLILY.</h1>
          <p className="heroCopy">
            A practical package for an industrial distribution pilot: workflow pain, use case scoring, success metrics, ROI, SOW structure, and expansion path.
          </p>
          <div className="heroActions">
            <a className="button primary" href="#downloads">Download work sample</a>
            <a className="button secondary" href="#analyst">Open analyst module</a>
          </div>
        </div>
        <div className="scoreCard" aria-label="Market style score card">
          <div className="scoreTop">
            <span>Use Case Score</span>
            <strong>4.54</strong>
          </div>
          <div className="scoreLine"><span>Revenue impact</span><b>5.0</b></div>
          <div className="scoreLine"><span>Time savings</span><b>5.0</b></div>
          <div className="scoreLine"><span>Data readiness</span><b>4.0</b></div>
          <div className="scoreLine"><span>Measurability</span><b>5.0</b></div>
          <div className="pulseRow"><span /> Pilot ready with data checks</div>
        </div>
      </section>

      <div className="ticker" aria-label="Moving factor ticker">
        <div className="tickerTrack">
          {[...factors, ...factors].map((factor, index) => <span key={index}>{factor}</span>)}
        </div>
      </div>

      <section className="section cardsSection">
        <div className="sectionHead">
          <p className="eyebrow">Account fit</p>
          <h2>Professional company cards, scored like a Growth team would review them.</h2>
        </div>
        <div className="companyGrid">
          {companies.map((company) => (
            <article className="companyCard" key={company.title}>
              <div>
                <p>{company.title}</p>
                <strong>{company.score}</strong>
              </div>
              <span>{company.note}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="framework" className="section frameworkSection">
        <div className="sectionHead compact">
          <p className="eyebrow">Investment framework</p>
          <h2>Pick the first pilot surface with discipline.</h2>
          <p>Do not start with the flashiest demo. Start where pain, data, measurement, and expansion all line up.</p>
        </div>
        <div className="frameworkGrid">
          {framework.map(([title, detail], index) => (
            <div className="frameworkCard" key={title}>
              <small>{String(index + 1).padStart(2, "0")}</small>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="model" className="section modelSection">
        <div className="sectionHead">
          <p className="eyebrow">Toolkit design</p>
          <h2>Excel, website, and analyst module each prove a different part of the role.</h2>
        </div>
        <div className="toolGrid">
          <div className="toolCard">
            <h3>Excel model</h3>
            <p>Shows analytical rigor. The workbook links assumptions, scoring, KPI targets, ROI, payback, expansion priority, and SOW timing with formulas.</p>
          </div>
          <div className="toolCard">
            <h3>Website</h3>
            <p>Shows communication. It packages the work sample in a clean narrative that a recruiter, Growth leader, or AE can scan quickly.</p>
          </div>
          <div className="toolCard">
            <h3>Analyst route</h3>
            <p>Shows product curiosity. The server route can review account facts while keeping the API key private on Vercel.</p>
          </div>
        </div>
      </section>

      <section id="analyst" className="section analystSection">
        <div className="analystCopy">
          <p className="eyebrow">AI analyst module</p>
          <h2>Run a focused account review without exposing the key in the browser.</h2>
          <p>The browser sends account facts to a Next.js server route. The route calls the NVIDIA API from the server, so the key stays in Vercel environment variables.</p>
        </div>
        <div className="analystPanel">
          <label htmlFor="facts">Account facts</label>
          <textarea id="facts" value={accountFacts} onChange={(event) => setAccountFacts(event.target.value)} />
          <button className="button primary" onClick={runAnalysis} disabled={loading}>
            {loading ? "Analyzing..." : "Run account review"}
          </button>
          {error && <p className="error">{error}</p>}
          {analysis && <pre className="analysisOutput">{analysis}</pre>}
        </div>
      </section>

      <section id="downloads" className="section downloadsSection">
        <div className="sectionHead">
          <p className="eyebrow">Downloads</p>
          <h2>The website includes the finished files because it makes the work sample easier to review.</h2>
          <p>That is stronger than hiding the work behind screenshots. It lets the hiring team inspect the formulas, the memo, and the deck directly.</p>
        </div>
        <div className="downloadGrid">
          {downloads.map((item) => (
            <a className="downloadCard" href={item.href} key={item.label} download>
              <strong>{item.label}</strong>
              <span>{item.detail}</span>
              <em>Download</em>
            </a>
          ))}
        </div>
      </section>

      <footer>
        <p>Built as a work sample for the InstaLILY Growth and Business Analyst role.</p>
        <p>Public information only. Hypothetical customer data.</p>
      </footer>
    </main>
  );
}
