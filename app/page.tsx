const sources = [
  {
    label: "Forbes",
    detail: "Musk and Justine Wilson resumed dating in the mid-1990s; married 2000–2008.",
    href: "https://www.forbes.com/sites/kerryadolan/2025/04/18/what-elon-musks-first-wife-isnt-even-close-to-being-a-billionaire/",
  },
  {
    label: "Queen's Alumni Review",
    detail: "Confirms the 2000–2008 marriage period.",
    href: "https://www.queensu.ca/alumnireview/sites/alumnireview/files/2022-01/2013-1-QAR.pdf#page=30",
  },
  {
    label: "Biography.com",
    detail: "Altman and Oliver Mulherin met in 2015; married in 2024 (publicly announced in January).",
    href: "https://www.biography.com/business-leaders/a65810455/sam-altman",
  },
  {
    label: "Business Insider",
    detail: "Altman said the wedding happened a couple of months before its January 2024 announcement.",
    href: "https://www.businessinsider.com/sam-altman-shares-details-of-his-marriage-2024-3",
  },
  {
    label: "Sam Altman biography",
    detail: "Reports the nine-year relationship with Nick Sivo; secondary reference.",
    href: "https://en.wikipedia.org/wiki/Sam_Altman",
  },
];

function MetricCard({
  number,
  title,
  subtitle,
  winner,
  note,
}: {
  number: string;
  title: string;
  subtitle: string;
  winner: string;
  note: string;
}) {
  return (
    <article className="metric-card">
      <div className="metric-topline">
        <span>{number}</span>
        <span className="winner-tag">CURRENT LEAD · {winner}</span>
      </div>
      <h3>{title}</h3>
      <p className="metric-subtitle">{subtitle}</p>
      <div className="comparison">
        <div className="person-score elon">
          <span className="person-name">ELON MUSK</span>
          <strong>{number === "01" ? "~12–13" : "8"}</strong>
          <span>{number === "01" ? "years · Justine Wilson" : "years · Justine Wilson"}</span>
        </div>
        <div className="person-score sam">
          <span className="person-name">SAM ALTMAN</span>
          <strong>{number === "01" ? "~9" : "~3"}</strong>
          <span>{number === "01" ? "years · Nick Sivo" : "years · Oliver Mulherin"}</span>
        </div>
      </div>
      <p className="metric-note">{note}</p>
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <div className="topbar">
        <a className="wordmark" href="#top">AMF<span>®</span></a>
        <span className="topbar-label">INDEPENDENT RELATIONSHIP RESEARCH</span>
        <span className="edition">VOL. 001 / 2026</span>
      </div>

      <section className="hero" id="top">
        <div className="hero-kicker"><span className="live-dot" /> THE RELATIONSHIP INDEX <span>·</span> EST. 2026</div>
        <h1>ALTMAN<span className="slash">/</span><br />MUSK<span className="flip">FLIPPENING</span></h1>
        <div className="hero-bottom">
          <p>Two tech titans.<br />Two relationship metrics.<br /><em>One extremely unserious index.</em></p>
          <div className="score-stamp">
            <span>THE SCORE</span>
            <strong>2 <i>:</i> 0</strong>
            <small>ELON LEADS BOTH METRICS</small>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Current standings">
        <span>DEC 18, 2026</span><b>●</b><span>ELON MUSK: 2 METRIC LEADS</span><b>●</b><span>SAM ALTMAN: 0 METRIC LEADS</span><b>●</b><span>ESTIMATES, NOT DESTINY</span>
      </section>

      <section className="section-heading">
        <div><span className="eyebrow">01 / THE SCORECARD</span><h2>By the numbers.</h2></div>
        <p>Longest publicly documented durations, using the same rules on both sides.</p>
      </section>

      <section className="metrics-grid">
        <MetricCard
          number="01"
          title="Longest relationship"
          subtitle="Dating + marriage, counted as one continuous relationship."
          winner="ELON"
          note="Musk and Justine Wilson reportedly resumed dating in the mid-1990s. The exact start date is not public, so the total remains an estimate."
        />
        <MetricCard
          number="02"
          title="Longest marriage"
          subtitle="The longest single marriage, not cumulative years across separate marriages."
          winner="ELON"
          note="Musk and Wilson were married from 2000 to 2008. Altman and Mulherin married in 2023; their exact wedding date is not used for day-level precision."
        />
      </section>

      <section className="flippening-panel">
        <div>
          <span className="eyebrow">02 / THE FLIPPENING WATCH</span>
          <h2>The race is still on.</h2>
          <p>Sam’s relationship with Oliver and their marriage are ongoing as far as public reporting establishes. These are moving benchmarks, not predictions.</p>
        </div>
        <div className="benchmarks">
          <div className="benchmark">
            <span>TO MATCH THE LONGEST RELATIONSHIP</span>
            <strong>~3–4 <small>MORE YEARS</small></strong>
            <p>Approximate gap against the 12–13 year estimate.</p>
          </div>
          <div className="benchmark">
            <span>TO MATCH THE LONGEST MARRIAGE</span>
            <strong>~5 <small>MORE YEARS</small></strong>
            <p>Approximate gap against the eight-year marriage.</p>
          </div>
        </div>
      </section>

      <section className="section-heading history-heading">
        <div><span className="eyebrow">03 / THE FINE PRINT</span><h2>Dates matter.</h2></div>
        <p>Meeting someone is not the same as dating them. A wedding announcement is not necessarily the wedding date.</p>
      </section>

      <section className="timeline">
        <article><span className="timeline-year">MID-1990s</span><div><h3>Elon Musk + Justine Wilson</h3><p>Reportedly resumed dating. The exact start date is uncertain.</p></div><span className="timeline-type">RELATIONSHIP</span></article>
        <article><span className="timeline-year">2000–2008</span><div><h3>Musk + Wilson</h3><p>Married for eight years.</p></div><span className="timeline-type">MARRIAGE</span></article>
        <article><span className="timeline-year">~9 YEARS</span><div><h3>Sam Altman + Nick Sivo</h3><p>Reported relationship duration; ended around 2012.</p></div><span className="timeline-type">RELATIONSHIP</span></article>
        <article><span className="timeline-year">2015</span><div><h3>Altman + Oliver Mulherin meet</h3><p>They met in 2015. This is not counted as their relationship start date.</p></div><span className="timeline-type">FIRST MET</span></article>
        <article><span className="timeline-year">2023</span><div><h3>Altman + Mulherin</h3><p>Married in 2023; the wedding became public in January 2024.</p></div><span className="timeline-type">MARRIAGE</span></article>
      </section>

      <section className="sources-section" id="sources">
        <div className="section-heading">
          <div><span className="eyebrow">04 / RECEIPTS</span><h2>Show your sources.</h2></div>
          <p>Claims are deliberately conservative. Uncertain dates stay labeled uncertain.</p>
        </div>
        <div className="source-list">
          {sources.map((source, index) => (
            <a className="source-row" href={source.href} target="_blank" rel="noreferrer" key={source.label}>
              <span className="source-index">0{index + 1}</span>
              <span className="source-copy"><strong>{source.label}</strong><small>{source.detail}</small></span>
              <span className="source-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <footer>
        <div className="footer-mark">AMF<span>®</span></div>
        <p>Not affiliated with Elon Musk, Sam Altman, OpenAI, or any related company.<br />A playful public-information project. No relationship is a performance metric. ❤️</p>
        <span className="footer-date">LAST REVIEWED · 18 DEC 2026</span>
      </footer>
    </main>
  );
}
