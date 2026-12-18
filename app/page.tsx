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
  {
    label: "The Independent · Grimes",
    detail: "Grimes asked Musk to turn off his phone after his 2020 pronouns tweet.",
    href: "https://www.independent.co.uk/arts-entertainment/music/news/grimes-elon-musk-gender-pronoun-tweet-a9637401.html",
  },
  {
    label: "Reuters · Ketamine",
    detail: "Musk publicly discussed his prescribed ketamine use in a 2024 interview.",
    href: "https://www.reuters.com/business/healthcare-pharmaceuticals/musk-defends-his-ketamine-use-beneficial-investors-new-video-2024-03-18/",
  },
  {
    label: "NME · Vivian Wilson",
    detail: "Coverage of Vivian's response to Musk's 2024 remarks and his repeated deadnaming and misgendering.",
    href: "https://www.nme.com/news/music/elon-musks-transgender-daughter-vivian-responds-to-fathers-comments-on-woke-mind-virus-grimes-shows-support-3778277",
  },
  {
    label: "Reuters · SpaceX workplace lawsuit",
    detail: "Eight former engineers alleged sexism and retaliation; allegations are not findings of fact.",
    href: "https://www.investing.com/news/economy/spacex-sued-by-engineers-fired-after-accusing-elon-musk-of-sexism-3481791",
  },
  {
    label: "Pulitzer · Wall Street Journal reporting",
    detail: "Reporting on Musk's pronatalist campaigning and his approach to having children with employees.",
    href: "https://www.pulitzer.org/node/staff-wall-street-journal-22",
  },
  {
    label: "Modern Family Law · St. Clair custody case",
    detail: "Reports the December 2026 resolution; custody and support terms were not made public.",
    href: "https://www.modernfamilylaw.com/resources/articles/elon-musk-custody-case-resolved/",
  },
  {
    label: "Associated Press · Musk v. OpenAI",
    detail: "Reports the dismissal of Musk's lawsuit after the jury found it was filed too late.",
    href: "https://apnews.com/article/0b9b0bfaffe96f2c930341f52dfe4f8c",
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

      <section className="section-heading controversy-heading">
        <div><span className="eyebrow">04 / THE ELON EXTENDED UNIVERSE</span><h2>Beyond the scoreboard.</h2></div>
        <p>The relationship index is unserious. The public record is not. A source-led collection of controversies, disputes and unusually revealing footnotes.</p>
      </section>

      <section className="controversy-grid">
        <article className="controversy-card grimes-card">
          <span className="controversy-number">01 · THE PHONE CALL</span>
          <h3>“Please turn off your phone.”</h3>
          <p>After Musk posted “Pronouns suck” in July 2020, Grimes publicly asked him to stop posting, call her and reconsider. Her reply was later deleted. A relationship footnote that became internet history.</p>
          <a href="https://www.independent.co.uk/arts-entertainment/music/news/grimes-elon-musk-gender-pronoun-tweet-a9637401.html" target="_blank" rel="noreferrer">READ THE REPORT ↗</a>
        </article>

        <article className="controversy-card">
          <span className="controversy-number">02 · KETAMINE</span>
          <h3>A prescription, on the record.</h3>
          <p>In a 2024 interview, Musk said he used prescribed ketamine and described its role in managing what he called a negative mental state. He denied abusing the drug. The site reports his own account, not a diagnosis or a claim of illegal use.</p>
          <a href="https://www.reuters.com/business/healthcare-pharmaceuticals/musk-defends-his-ketamine-use-beneficial-investors-new-video-2024-03-18/" target="_blank" rel="noreferrer">READ REUTERS ↗</a>
        </article>

        <article className="controversy-card">
          <span className="controversy-number">03 · FAMILY RIFT</span>
          <h3>Vivian Wilson, on her own terms.</h3>
          <p>Musk's transgender daughter with Justine Wilson, Vivian Wilson, has publicly rejected his account of their relationship. In 2024, he repeatedly deadnamed and misgendered her in an interview while making claims about her transition. Vivian publicly pushed back. Her identity is not a debate prompt.</p>
          <a href="https://www.nme.com/news/music/elon-musks-transgender-daughter-vivian-responds-to-fathers-comments-on-woke-mind-virus-grimes-shows-support-3778277" target="_blank" rel="noreferrer">READ THE REPORT ↗</a>
        </article>

        <article className="controversy-card">
          <span className="controversy-number">04 · THE COURT DOCKET</span>
          <h3>Ashley St. Clair and the custody case.</h3>
          <p>St. Clair, a conservative influencer and the mother of one of Musk's children, pursued a public legal dispute over parentage and custody. The lawyers said the case was resolved after a Manhattan court appearance on December 11, 2026. The terms, including custody and financial support, remain private. Claims about payments and a proposed NDA are attributed to St. Clair; Musk disputed parts of her account.</p>
          <a href="https://www.modernfamilylaw.com/resources/articles/elon-musk-custody-case-resolved/" target="_blank" rel="noreferrer">READ THE CASE SUMMARY ↗</a>
        </article>

        <article className="controversy-card">
          <span className="controversy-number">05 · THE BABY BOOM PROJECT</span>
          <h3>Pronatalism, at billionaire scale.</h3>
          <p>Musk has repeatedly urged people to have more children. Wall Street Journal reporting also described him encouraging employees to have children and offering to be a sperm donor. That is not the same as proving he paid people to conceive; the distinction matters.</p>
          <a href="https://www.pulitzer.org/node/staff-wall-street-journal-22" target="_blank" rel="noreferrer">READ THE REPORTING ↗</a>
        </article>

        <article className="controversy-card">
          <span className="controversy-number">06 · WORKPLACE CULTURE</span>
          <h3>Sexism allegations at SpaceX.</h3>
          <p>Eight former engineers sued SpaceX, alleging they were fired after raising concerns about sexual harassment, discrimination and Musk's sexually charged public comments. These are allegations in a lawsuit, not a blanket judicial finding.</p>
          <a href="https://www.investing.com/news/economy/spacex-sued-by-engineers-fired-after-accusing-elon-musk-of-sexism-3481791" target="_blank" rel="noreferrer">READ REUTERS' REPORT ↗</a>
        </article>

        <article className="controversy-card sam-card">
          <span className="controversy-number">07 · THE ALTMAN/MUSK FLIPPENING</span>
          <h3>From co-founders to courtroom rivals.</h3>
          <p>Musk sued OpenAI and Sam Altman over the company's shift from its original nonprofit structure. In 2026, the case was dismissed after the jury found it had been filed too late. Musk said he would appeal; the rivalry remains very much part of the public record.</p>
          <a href="https://apnews.com/article/0b9b0bfaffe96f2c930341f52dfe4f8c" target="_blank" rel="noreferrer">READ AP NEWS ↗</a>
        </article>
      </section>

      <p className="editorial-note"><strong>EDITOR'S NOTE</strong> We distinguish public statements, reported events, allegations and court outcomes. A claim made in litigation is not automatically a proven fact. Children's privacy is off-limits; this page covers adult public conduct and documented proceedings only.</p>

      <section className="sources-section" id="sources">
        <div className="section-heading">
          <div><span className="eyebrow">05 / RECEIPTS</span><h2>Show your sources.</h2></div>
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
