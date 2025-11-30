'use client';

import ThemeToggle from './theme-toggle';

export default function ResumePage() {
  return (
    <>
      <style jsx global>{`
        :root {
          --bg: #0f172a;
          --bg-alt: #020617;
          --card-bg: #020617;
          --text: #e5e7eb;
          --muted: #9ca3af;
          --accent: #f97316;
          --accent-soft: rgba(249, 115, 22, 0.08);
          --border-subtle: rgba(148, 163, 184, 0.3);
          --font-main: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
            sans-serif;
        }

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          padding: 0;
          font-family: var(--font-main);
          background: radial-gradient(circle at top, #1e293b 0, #020617 55%);
          color: var(--text);
          -webkit-font-smoothing: antialiased;
        }

        a {
          color: var(--accent);
          text-decoration: none;
        }

        a:hover {
          text-decoration: underline;
        }

        .page {
          min-height: 100vh;
          max-width: 1100px;
          margin: 0 auto;
          padding: 24px 16px 48px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        header {
          border-radius: 24px;
          padding: 24px 24px 20px;
          border: 1px solid rgba(148, 163, 184, 0.4);
          background: radial-gradient(circle at top left, #1f2937 0, #020617 55%);
          box-shadow: 0 24px 60px rgba(15, 23, 42, 0.9);
        }

        .top-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
        }

        .identity {
          flex: 2;
          min-width: 220px;
        }

        .identity h1 {
          margin: 0 0 4px;
          font-size: 2.5rem;
          letter-spacing: 0.02em;
        }

        .identity .role {
          font-size: 1.05rem;
          font-weight: 500;
          color: var(--muted);
          margin-bottom: 10px;
        }

        .summary {
          font-size: 0.95rem;
          color: var(--muted);
          max-width: 560px;
          line-height: 1.6;
        }

        .contacts {
          flex: 1.4;
          min-width: 240px;
          font-size: 0.9rem;
          display: grid;
          gap: 4px;
        }

        .contacts-row {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--muted);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .contacts-label {
          min-width: 20px;
          text-align: center;
          font-size: 0.9rem;
        }

        .pill-row {
          margin-top: 14px;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .pill {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.09em;
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid rgba(148, 163, 184, 0.4);
          background: rgba(15, 23, 42, 0.8);
          color: var(--muted);
        }

        .pill.primary {
          border-color: rgba(249, 115, 22, 0.7);
          background: var(--accent-soft);
          color: #fed7aa;
        }

        .layout {
          display: grid;
          grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
          gap: 24px;
          align-items: flex-start;
        }

        main {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .section {
          background: linear-gradient(135deg, #020617 0, #020617 60%, #111827 100%);
          border-radius: 20px;
          padding: 18px 18px 16px;
          border: 1px solid var(--border-subtle);
          box-shadow: 0 18px 36px rgba(15, 23, 42, 0.75);
        }

        .section-title {
          font-size: 0.78rem;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--muted);
          margin-bottom: 6px;
        }

        .section-title span {
          color: var(--accent);
        }

        .experience-item {
          margin-bottom: 16px;
        }

        .experience-header {
          display: flex;
          justify-content: space-between;
          gap: 8px;
          font-size: 0.9rem;
          align-items: baseline;
        }

        .experience-role {
          font-weight: 600;
        }

        .experience-company {
          color: var(--muted);
        }

        .experience-dates {
          font-size: 0.8rem;
          color: var(--muted);
          white-space: nowrap;
        }

        .experience-bullets {
          margin: 6px 0 0;
          padding-left: 16px;
          font-size: 0.9rem;
          color: var(--muted);
        }

        .experience-bullets li {
          margin-bottom: 4px;
        }

        aside {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .tag-list {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 4px;
        }

        .tag {
          font-size: 0.75rem;
          padding: 4px 9px;
          border-radius: 999px;
          border: 1px solid rgba(148, 163, 184, 0.5);
          color: var(--muted);
          background: rgba(15, 23, 42, 0.7);
        }

        .edu-item {
          margin-top: 6px;
          font-size: 0.9rem;
        }

        .edu-title {
          font-weight: 600;
        }

        .edu-detail {
          font-size: 0.85rem;
          color: var(--muted);
        }

        footer {
          font-size: 0.75rem;
          color: var(--muted);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          padding: 0 4px;
        }

        .theme-toggle {
          border-radius: 999px;
          padding: 4px 10px;
          border: 1px solid rgba(148, 163, 184, 0.5);
          background: rgba(15, 23, 42, 0.9);
          font-size: 0.75rem;
          color: var(--muted);
          display: inline-flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
          user-select: none;
        }

        .theme-toggle span {
          font-size: 0.9rem;
        }

        @media (max-width: 900px) {
          .layout {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          header {
            padding: 20px 16px 16px;
          }
          .page {
            padding: 14px 10px 32px;
          }
          .identity h1 {
            font-size: 2.05rem;
          }
          .experience-header {
            flex-direction: column;
            align-items: flex-start;
          }
          .experience-dates {
            margin-top: 2px;
          }
        }

        body.light {
          background: #f9fafb;
          color: #020617;
        }

        body.light header {
          background: #f9fafb;
          box-shadow: 0 18px 45px rgba(15, 23, 42, 0.1);
          border-color: rgba(148, 163, 184, 0.5);
        }

        body.light .section {
          background: #ffffff;
          border-color: rgba(148, 163, 184, 0.4);
          box-shadow: 0 12px 26px rgba(15, 23, 42, 0.08);
        }

        body.light .summary,
        body.light .contacts-row,
        body.light .experience-bullets,
        body.light .edu-detail,
        body.light .tag,
        body.light .pill,
        body.light .theme-toggle {
          color: #4b5563;
        }

        body.light .pill.primary {
          color: #9a3412;
          background: #ffedd5;
        }
      `}</style>

      <div className="page">
        <header>
          <div className="top-row">
            <div className="identity">
              <h1>Eddy Fathi</h1>
              <div className="role">Data Scientist &amp; Fraud Modeling Leader</div>
              <p className="summary">
                I build fraud and risk systems at scale: from patented check-fraud
                platforms scoring tens of millions of transactions a day to cash-flow
                prediction and real-time identity risk products. I like problems that
                are messy, high-stakes, and require both deep modeling and robust
                distributed systems.
              </p>
              <div className="pill-row">
                <div className="pill primary">Fraud &amp; Risk Modeling</div>
                <div className="pill">Graph ML</div>
                <div className="pill">Real-time systems</div>
                <div className="pill">Financial services</div>
              </div>
            </div>

            <div className="contacts">
              <div className="contacts-row">
                <div className="contacts-label">📍</div>
                <div>Jacksonville, FL</div>
              </div>
              <div className="contacts-row">
                <div className="contacts-label">📞</div>
                <div>(252) 481-3232</div>
              </div>
              <div className="contacts-row">
                <div className="contacts-label">✉️</div>
                <div>
                  <a href="mailto:Eddy.Fathi7@gmail.com">Eddy.Fathi7@gmail.com</a>
                </div>
              </div>
              <div className="contacts-row">
                <div className="contacts-label">in</div>
                <div>
                  <a
                    href="https://www.linkedin.com/in/eddy-fathi"
                    target="_blank"
                    rel="noreferrer"
                  >
                    linkedin.com/in/eddy-fathi
                  </a>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="layout">
          <main>
            <section className="section" id="experience">
              <div className="section-title">
                <span>Experience</span>
              </div>

              <div className="experience-item">
                <div className="experience-header">
                  <div>
                    <div className="experience-role">Data Scientist</div>
                    <div className="experience-company">Oscilar</div>
                  </div>
                  <div className="experience-dates">Nov 2023 – Present</div>
                </div>
                <ul className="experience-bullets">
                  <li>
                    Built three versions (rule-based, XGBoost, transformer) of
                    <strong>SpendPower</strong> to predict future bank balances from
                    historical transactions and balances.
                  </li>
                  <li>
                    Designed and shipped <strong>CashFlow Score</strong> to estimate
                    loan default risk using raw bank transaction history.
                  </li>
                  <li>
                    Created an automated model development pipeline to rapidly develop
                    and benchmark PoC models across customer datasets.
                  </li>
                </ul>
              </div>

              <div className="experience-item">
                <div className="experience-header">
                  <div>
                    <div className="experience-role">Head of Fraud Model Development</div>
                    <div className="experience-company">Citibank</div>
                  </div>
                  <div className="experience-dates">Jan 2023 – Dec 2023</div>
                </div>
                <ul className="experience-bullets">
                  <li>
                    Led and managed a team of data scientists owning end-to-end
                    transactional fraud model development.
                  </li>
                  <li>
                    Oversaw model design, validation, and deployment for core payment
                    rails, aligning technical choices with loss, customer experience,
                    and compliance constraints.
                  </li>
                </ul>
              </div>

              <div className="experience-item">
                <div className="experience-header">
                  <div>
                    <div className="experience-role">Lead Data Scientist</div>
                    <div className="experience-company">Socure</div>
                  </div>
                  <div className="experience-dates">Jan 2022 – Jan 2023</div>
                </div>
                <ul className="experience-bullets">
                  <li>
                    Lead developer for a <strong>real-time payment service</strong> with
                    built-in first- and third-party fraud detection plus a graph-based
                    identity verification module.
                  </li>
                  <li>
                    Unified identity graph signals and behavioral risk scores into a
                    single service for financial institutions.
                  </li>
                </ul>
              </div>

              <div className="experience-item">
                <div className="experience-header">
                  <div>
                    <div className="experience-role">Lead Data Scientist</div>
                    <div className="experience-company">JPMorgan Chase</div>
                  </div>
                  <div className="experience-dates">Jul 2018 – Jan 2022</div>
                </div>
                <ul className="experience-bullets">
                  <li>
                    Led two teams to build and productionize <strong>check fraud</strong> and <strong>digital transaction fraud</strong> models.
                  </li>
                  <li>
                    Designed a patented check fraud detection system including:
                    real-time object detection on check images (Darknet, C++, Python),
                    signature verification networks (TensorFlow/Keras), and an offline
                    OCR pipeline for noisy low-resolution text (PyTorch).
                  </li>
                  <li>
                    Built a highly efficient, fault-tolerant inference engine over a GPU
                    cluster (ZMQ, Redis) processing <strong>40M+ check images per day</strong>.
                  </li>
                  <li>
                    Developed XGBoost + Spark-based digital fraud models (Wire, ACH, RTP,
                    Zelle, etc.) scoring millions of transactions per day in real time.
                  </li>
                  <li>
                    Prototyped graph neural networks on transaction graphs using
                    TigerGraph and approximate nearest neighbor methods (e.g. LSH) to
                    improve fraud detection.
                  </li>
                </ul>
              </div>

              <div className="experience-item">
                <div className="experience-header">
                  <div>
                    <div className="experience-role">Director</div>
                    <div className="experience-company">BPC</div>
                  </div>
                  <div className="experience-dates">Mar 2014 – Jan 2016</div>
                </div>
                <ul className="experience-bullets">
                  <li>
                    Led multiple cross-functional teams across firms and departments in
                    planning and construction of a major petrochemical complex (~$400M
                    budget under management).
                  </li>
                  <li>
                    Built a predictive stochastic simulation model to estimate final
                    product cost under uncertainty.
                  </li>
                </ul>
              </div>

              <div className="experience-item">
                <div className="experience-header">
                  <div>
                    <div className="experience-role">Data Scientist</div>
                    <div className="experience-company">Novin Advertising Company</div>
                  </div>
                  <div className="experience-dates">Aug 2013 – May 2014</div>
                </div>
                <ul className="experience-bullets">
                  <li>
                    Developed a real-time car traffic analysis framework using image
                    processing on billboard-mounted cameras, reducing measurement cost by
                    over three orders of magnitude.
                  </li>
                </ul>
              </div>

              <div className="experience-item" style={{ marginBottom: '4px' }}>
                <div className="experience-header">
                  <div>
                    <div className="experience-role">Data Scientist</div>
                    <div className="experience-company">Cyrus Inc.</div>
                  </div>
                  <div className="experience-dates">Jun 2011 – Apr 2013</div>
                </div>
                <ul className="experience-bullets">
                  <li>
                    Designed and implemented a stochastic optimal controller and simulation
                    model for petrochemical manufacturing processes, delivering a
                    <strong>16% revenue uplift</strong> and <strong>15% reduction</strong> in
                    operating cost via real-time prediction of critical equipment failures.
                  </li>
                </ul>
              </div>
            </section>
          </main>

          <aside>
            <section className="section">
              <div className="section-title">
                <span>Skills &amp; Focus</span>
              </div>
              <div className="tag-list">
                <div className="tag">Python</div>
                <div className="tag">C++</div>
                <div className="tag">SQL</div>
                <div className="tag">TensorFlow</div>
                <div className="tag">PyTorch</div>
                <div className="tag">XGBoost</div>
                <div className="tag">Time-series modeling</div>
                <div className="tag">Graph neural networks</div>
                <div className="tag">Distributed systems</div>
                <div className="tag">Real-time scoring</div>
                <div className="tag">Kubernetes / Docker</div>
                <div className="tag">AWS / GCP / Linux</div>
              </div>
            </section>

            <section className="section">
              <div className="section-title">
                <span>Education</span>
              </div>
              <div className="edu-item">
                <div className="edu-title">M.S. Computer Science &amp; Economics</div>
                <div className="edu-detail">
                  East Carolina University — Double Masters, Summa Cum Laude
                </div>
              </div>
              <div className="edu-item">
                <div className="edu-title">B.S. Industrial Engineering</div>
                <div className="edu-detail">University of Tehran — Ranked #1 in class</div>
              </div>
            </section>

            <section className="section">
              <div className="section-title">
                <span>What I Enjoy Building</span>
              </div>
              <ul className="experience-bullets" style={{ marginTop: '4px' }}>
                <li>
                  End-to-end fraud and risk platforms, from raw data ingestion to
                  production scoring and monitoring.
                </li>
                <li>
                  Graph- and sequence-based models that make sense of messy financial
                  behavior.
                </li>
                <li>
                  Highly reliable inference infrastructure where latency, throughput, and
                  correctness actually matter.
                </li>
              </ul>
            </section>
          </aside>
        </div>

        <footer>
          <div>Last updated: 2025</div>
          <ThemeToggle />
        </footer>
      </div>
    </>
  );
}
