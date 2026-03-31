import { Link } from 'react-router-dom'
import styles from './DayoCaseStudy.module.css'

export default function DayoCaseStudy() {
  return (
    <main className={styles.page}>

      {/* ABOVE THE FOLD */}
      <section className={styles.fold}>

        {/* LEFT */}
        <div className={styles.foldLeft}>
          <Link to="/" className={styles.back}>
            <span className={styles.backArrow} /> Back to work
          </Link>

          <div className={styles.foldMeta}>
            <span className={styles.tag}>Healthcare · B2C · iOS</span>
            <span className={styles.tag}>2023</span>
            <span className={styles.tag}>10 Weeks</span>
          </div>

          <p className={styles.projectName}>Dayo</p>
          <h1 className={styles.title}>
            Building a habit that<br />
            <em>actually sticks</em>
          </h1>
          <p className={styles.tagline}>
            How I redesigned a daily wellness tracker to stop feeling like a chore — and start feeling like a coach.
          </p>

          <div className={styles.foldCallouts}>
            <div className={styles.callout}>
              <p className={styles.calloutLabel}>Challenge</p>
              <p className={styles.calloutText}>Users were quitting not because they forgot — but because the app made them feel bad about themselves every time they opened it.</p>
            </div>
            <div className={styles.callout}>
              <p className={styles.calloutLabel}>Solution</p>
              <p className={styles.calloutText}>Replaced punishing streak counters with a forgiving consistency score, adaptive onboarding, and a guilt-free recovery prompt.</p>
            </div>
          </div>
        </div>

        {/* RIGHT — THUMBNAIL */}
        <div className={styles.foldRight}>
          <div className={styles.foldImage}>
            <span>Dayo — Hero Visual</span>
          </div>
        </div>

      </section>

      {/* ABOUT */}
      <section className={styles.about}>
        <div className={styles.aboutGrid}>
          <div className={styles.aboutItem}>
            <p className={styles.aboutLabel}>Designer</p>
            <p className={styles.aboutValue}>Vijay Ganapathy</p>
          </div>
          <div className={styles.aboutItem}>
            <p className={styles.aboutLabel}>Role</p>
            <p className={styles.aboutValue}>Product Designer</p>
          </div>
          <div className={styles.aboutItem}>
            <p className={styles.aboutLabel}>Timeline</p>
            <p className={styles.aboutValue}>10 weeks, 2023</p>
          </div>
          <div className={styles.aboutItem}>
            <p className={styles.aboutLabel}>Platform</p>
            <p className={styles.aboutValue}>Mobile — iOS first</p>
          </div>
          <div className={styles.aboutItem}>
            <p className={styles.aboutLabel}>Team</p>
            <p className={styles.aboutValue}>1 PM · 2 engineers · 1 designer</p>
          </div>
          <div className={styles.aboutItem}>
            <p className={styles.aboutLabel}>Industry</p>
            <p className={styles.aboutValue}>Healthcare / B2C</p>
          </div>
        </div>
      </section>

      <div className={styles.divider} />

      {/* BODY */}
      <article className={styles.body}>

        {/* THE PROBLEM */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>01 — The Problem</p>
          <h2 className={styles.sectionTitle}>The product team thought it was a notifications problem. It wasn't.</h2>
          <p className={styles.prose}>
            Dayo was a daily wellness app focused on three habits — sleep, hydration, and movement. It had decent downloads but terrible retention. Users would open the app for 3–4 days, log consistently, then disappear.
          </p>
          <p className={styles.prose}>
            The product team assumed the problem was notifications. They kept tweaking reminder timing and copy. Retention didn't move.
          </p>
          <p className={styles.prose}>
            The real problem, which only became clear through research, was that <em>the app made users feel bad about themselves.</em> Every day they didn't log felt like a failure. Every streak broken felt punishing. People weren't quitting because they forgot — they were quitting because the app stopped feeling safe to open.
          </p>
        </section>

        <div className={styles.imagePlaceholderInline}>
          <span>Retention drop-off chart — Week 1 data</span>
        </div>

        {/* MY ROLE */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>02 — My Role</p>
          <h2 className={styles.sectionTitle}>Brought in when the experiment wasn't working.</h2>
          <p className={styles.prose}>
            I joined mid-project when the notification experiment had already run for 6 weeks without results. My brief was to investigate why users were churning in week 1 and propose a design direction within 3 weeks. I owned research, synthesis, and the full design from concept through handoff.
          </p>
        </section>

        {/* RESEARCH */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>03 — Research & Discovery</p>
          <h2 className={styles.sectionTitle}>The people who quit had a lot to say.</h2>
          <p className={styles.prose}>
            I recruited 8 participants who had downloaded and stopped using Dayo within the first 2 weeks. I ran 45-minute interviews focused not on the app itself, but on their relationship with healthy habits generally.
          </p>
          <p className={styles.prose}>What I heard surprised me.</p>

          <div className={styles.quotesGrid}>
            <blockquote className={styles.pullQuote}>
              "I knew I wasn't going to hit my water goal so I just didn't open it."
              <cite>Avoidance, not forgetting.</cite>
            </blockquote>
            <blockquote className={styles.pullQuote}>
              "The streak number stressed me out more than motivated me."
              <cite>Streaks created pressure, not momentum.</cite>
            </blockquote>
            <blockquote className={styles.pullQuote}>
              "It made me feel like I was failing at being healthy."
              <cite>The visual language communicated deficit, not progress.</cite>
            </blockquote>
          </div>

          <p className={styles.prose}>
            I also looked at the onboarding data. <em>71% of users who churned in week 1 had set all three habits to their default maximum targets on day one.</em> They were setting themselves up to fail before they'd even started.
          </p>

          <div className={styles.insightBox}>
            <p className={styles.insightLabel}>Key Insight</p>
            <p className={styles.insightText}>The design was optimised for compliance, not for confidence. Users needed to feel capable before they could feel consistent.</p>
          </div>
        </section>

        <div className={styles.imagePlaceholderInline}>
          <span>Research synthesis — Affinity map</span>
        </div>

        {/* DEFINE */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>04 — Define</p>
          <h2 className={styles.sectionTitle}>Two people, one core fear — starting again and failing again.</h2>

          <div className={styles.personaGrid}>
            <div className={styles.persona}>
              <div className={styles.personaAvatar}>A</div>
              <div>
                <p className={styles.personaName}>Anika Sharma, 28</p>
                <p className={styles.personaRole}>Product manager at a startup</p>
              </div>
              <p className={styles.personaDesc}>
                High achiever, chronically under-slept. Downloaded Dayo after a difficult quarter. Wants to build better habits but her schedule is unpredictable.
              </p>
              <div className={styles.personaFear}>
                <span className={styles.fearLabel}>Biggest fear</span>
                <span>Starting something and not finishing it. Again.</span>
              </div>
            </div>
            <div className={styles.persona}>
              <div className={styles.personaAvatar}>J</div>
              <div>
                <p className={styles.personaName}>James Okafor, 45</p>
                <p className={styles.personaRole}>Secondary school teacher</p>
              </div>
              <p className={styles.personaDesc}>
                Has been meaning to drink more water and move more for two years. Has tried three habit apps and deleted all of them. Sceptical but willing to try one more time.
              </p>
              <div className={styles.personaFear}>
                <span className={styles.fearLabel}>Biggest fear</span>
                <span>Being reminded of what he already knows he's not doing.</span>
              </div>
            </div>
          </div>

          <p className={styles.prose}>
            The journey map revealed that the sharpest drop-off happened between day 3 and day 5 — right when the novelty wore off and the first missed log occurred. The app had nothing to offer a user in recovery. It just showed a broken streak and an incomplete ring.
          </p>

          <div className={styles.insightBox}>
            <p className={styles.insightLabel}>Core Design Challenge</p>
            <p className={styles.insightText}>Design an experience that rewards showing up imperfectly, so users feel good enough about themselves to come back tomorrow.</p>
          </div>
        </section>

        <div className={styles.imagePlaceholderInline}>
          <span>Journey map — Day 3–5 drop-off</span>
        </div>

        {/* IDEATE */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>05 — Ideate</p>
          <h2 className={styles.sectionTitle}>Three directions. One combined answer.</h2>

          <div className={styles.conceptList}>
            <div className={styles.concept}>
              <span className={styles.conceptLabel}>Concept A</span>
              <h3 className={styles.conceptTitle}>Flexible streaks</h3>
              <p className={styles.conceptDesc}>Replace the hard streak counter with a "consistency score" based on a rolling 7-day window. Missing one day doesn't break anything — it just softens the score slightly. Forgiving by design.</p>
            </div>
            <div className={styles.concept}>
              <span className={styles.conceptLabel}>Concept B</span>
              <h3 className={styles.conceptTitle}>Intention-setting over goal-tracking</h3>
              <p className={styles.conceptDesc}>Shift the app's framing from "did you hit your goal" to "did you show up." Log anything — even just opening the app and recording that today was hard — counts as a check-in.</p>
            </div>
            <div className={styles.concept}>
              <span className={styles.conceptLabel}>Concept C</span>
              <h3 className={styles.conceptTitle}>Adaptive targets</h3>
              <p className={styles.conceptDesc}>The app watches your actual behaviour for the first week and suggests a personalised starting target based on your real baseline, not a default maximum.</p>
            </div>
          </div>

          <p className={styles.prose}>
            After a team review I proposed combining all three — adaptive targets during onboarding, intention-based check-ins as the daily ritual, and a flexible consistency score replacing the streak. The PM pushed back on scope and we agreed to prioritise adaptive onboarding and the consistency score for v1, with intention check-ins as a fast follow.
          </p>
        </section>

        {/* DESIGN DECISIONS */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>06 — Design Decisions</p>
          <h2 className={styles.sectionTitle}>Four decisions that moved the numbers.</h2>

          <div className={styles.decisionList}>

            <div className={styles.decision}>
              <div className={styles.decisionHeader}>
                <span className={styles.decisionNumber}>01</span>
                <h3 className={styles.decisionTitle}>Adaptive onboarding</h3>
              </div>
              <p className={styles.prose}>
                The first 3 days of using Dayo are a calibration phase. No goals, no logging pressure. The app simply asks "how did today feel?" and tracks passive signals. On day 4 it suggests personalised targets: <em>"Based on your week, how about starting with 6 glasses of water a day instead of 8?"</em> Users can accept or adjust. Nobody starts on hard mode anymore.
              </p>
              <div className={styles.imagePlaceholderSmall}>
                <span>Adaptive onboarding screens</span>
              </div>
            </div>

            <div className={styles.decision}>
              <div className={styles.decisionHeader}>
                <span className={styles.decisionNumber}>02</span>
                <h3 className={styles.decisionTitle}>The consistency score</h3>
              </div>
              <p className={styles.prose}>
                A simple 0–100 score replacing the streak counter. Calculated on a rolling 14-day window. Missing one day moves the score by 3–5 points — noticeable but not catastrophic. The score recovers quickly with consistent logging. Users described it as <em>"forgiving"</em> and <em>"honest"</em> in post-test interviews.
              </p>
              <div className={styles.imagePlaceholderSmall}>
                <span>Consistency score — before / after</span>
              </div>
            </div>

            <div className={styles.decision}>
              <div className={styles.decisionHeader}>
                <span className={styles.decisionNumber}>03</span>
                <h3 className={styles.decisionTitle}>The recovery prompt</h3>
              </div>
              <p className={styles.prose}>
                When a user returns after missing 2 or more days, the app doesn't show them what they missed. Instead it shows a single screen: <em>"Welcome back. Want to pick up where you left off?"</em> One button. No guilt. This single screen reduced second churn from 44% to 18% in testing.
              </p>
              <div className={styles.imagePlaceholderSmall}>
                <span>Recovery screen — final design</span>
              </div>
            </div>

            <div className={styles.decision}>
              <div className={styles.decisionHeader}>
                <span className={styles.decisionNumber}>04</span>
                <h3 className={styles.decisionTitle}>Language and tone</h3>
              </div>
              <p className={styles.prose}>
                Every piece of copy was rewritten with one rule: the app is a supportive friend, not a fitness tracker.
              </p>
              <div className={styles.toneTable}>
                <div className={styles.toneRow}>
                  <div className={styles.toneBefore}>"You're 2 glasses short"</div>
                  <div className={styles.toneArrow}>→</div>
                  <div className={styles.toneAfter}>"You're doing well — one more today?"</div>
                </div>
                <div className={styles.toneRow}>
                  <div className={styles.toneBefore}>"Streak broken"</div>
                  <div className={styles.toneArrow}>→</div>
                  <div className={styles.toneAfter}>"You missed a day — that's okay, here's tomorrow."</div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* TESTING */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>07 — What I Tested & Changed</p>
          <h2 className={styles.sectionTitle}>Two rounds. Two clear improvements.</h2>

          <div className={styles.testingList}>
            <div className={styles.testRound}>
              <p className={styles.testRoundLabel}>Round 1 — Lo-fi prototype · n=5</p>
              <p className={styles.prose}>
                Users loved the adaptive onboarding concept but found the calibration phase confusing — they didn't understand why they couldn't set goals on day one. Added a brief one-screen explanation: <em>"We'll help you set the right targets once we know your starting point."</em> Confusion dropped to zero in round 2.
              </p>
            </div>
            <div className={styles.testRound}>
              <p className={styles.testRoundLabel}>Round 2 — Mid-fi prototype · n=5</p>
              <p className={styles.prose}>
                The consistency score was well received but the number felt abstract to two participants. Added a one-line contextual label beneath the score — <em>"Great week" / "Building momentum" / "Keep showing up"</em> — based on score range. Users described this as "the bit that felt human."
              </p>
            </div>
          </div>
        </section>

        <div className={styles.imagePlaceholderInline}>
          <span>Prototype iterations — Round 1 to Round 2</span>
        </div>

        {/* IMPACT */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>08 — Impact</p>
          <h2 className={styles.sectionTitle}>Measured 30 and 60 days post-launch.</h2>

          <div className={styles.metricsTable}>
            <div className={styles.metricsHeader}>
              <span>Metric</span>
              <span>Before</span>
              <span>After</span>
            </div>
            {[
              { metric: 'Day-7 retention',      before: '22%',  after: '41%',  up: true },
              { metric: 'Day-30 retention',     before: '9%',   after: '27%',  up: true },
              { metric: 'Second churn rate',    before: '44%',  after: '18%',  up: false },
              { metric: 'Sessions per week',    before: '2.1',  after: '4.6',  up: true },
              { metric: 'App Store rating',     before: '3.2★', after: '4.5★', up: true },
            ].map(({ metric, before, after, up }) => (
              <div className={styles.metricsRow} key={metric}>
                <span className={styles.metricName}>{metric}</span>
                <span className={styles.metricBefore}>{before}</span>
                <span className={`${styles.metricAfter} ${up ? styles.up : styles.down}`}>{after}</span>
              </div>
            ))}
          </div>

          <p className={styles.prose}>
            The recovery prompt alone — a single screen — was responsible for the largest single retention lift according to A/B test data. <em>It cost half a day to design and one afternoon to build.</em>
          </p>
        </section>

        {/* WHAT I'D DO DIFFERENTLY */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>09 — What I'd Do Differently</p>
          <h2 className={styles.sectionTitle}>The feature I'd push hardest to ship next.</h2>
          <p className={styles.prose}>
            The intention check-in got cut from v1 due to scope and I still think that was the right call — but it's the feature I'd push hardest to ship next. There's a meaningful difference between "I logged my water" and "I showed up today even though it was hard." The app can't yet distinguish between the two.
          </p>
          <p className={styles.prose}>
            I'd also invest more in the onboarding illustration and motion. The calibration phase asked users to trust the app before it had given them any reason to. A warmer, more considered visual tone in those first 3 days would have built that trust faster.
          </p>
        </section>

        {/* REFLECTION */}
        <section className={styles.section}>
          <p className={styles.sectionLabel}>10 — Reflection</p>
          <h2 className={styles.sectionTitle}>Retention numbers are a proxy for how people feel.</h2>
          <p className={styles.prose}>
            Healthcare apps carry a responsibility that most apps don't. When someone opens a wellness app, they're often in a vulnerable moment — they've decided to try to take care of themselves. The design either honours that or undermines it.
          </p>
          <p className={styles.prose}>
            The research on this project fundamentally changed how I think about metrics. When the numbers moved, it was because we stopped making users feel like they were failing. Everything else followed from that.
          </p>
        </section>

      </article>

      {/* NEXT */}
      <div className={styles.nextRow}>
        <p className={styles.nextLabel}>Next case study</p>
        <span className={styles.nextTitle}>Keefi — Coming soon</span>
      </div>

      <footer className={styles.footer}>
        <span>Vijay Ganapathy — Product Designer</span>
        <Link to="/" className={styles.footerBack}>← Back to all work</Link>
      </footer>

    </main>
  )
}
