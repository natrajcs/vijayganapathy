import CaseStudyCard from '../components/CaseStudyCard'
import styles from './Home.module.css'

const caseStudies = [
  {
    number: '01',
    industry: 'Healthcare · B2C · iOS',
    project: 'Dayo',
    title: 'Designing a wellness app that stops feeling like a chore',
    tagline: 'When users kept quitting a habit-tracking app, the instinct was to fix the notifications. The real problem was the app was making people feel bad about themselves.',
    cta: 'Read case study',
    href: '/work/dayo',
    available: true,
    thumbnail: '/thumbnails/Daya.png',
  },
  {
    number: '02',
    industry: 'Fintech · B2B · Web',
    project: 'Keefi',
    title: 'Simplifying expense tracking for small business owners',
    tagline: 'SMB owners were spending hours every week logging expenses across spreadsheets, bank apps, and email receipts. The fix wasn\'t more features — it was a 30-second capture experience.',
    cta: 'Coming soon',
    href: null,
    available: false,
    thumbnail: '/thumbnails/Keefi.png',
  },
  {
    number: '03',
    industry: 'E-commerce · B2C · Web & Mobile',
    project: 'Drape',
    title: 'Cutting checkout friction for a fashion marketplace',
    tagline: 'A 7-step checkout funnel was quietly bleeding conversions on one of India\'s fastest-growing fashion platforms. Fixing it meant rethinking not just the flow — but the trust signals and error states.',
    cta: 'Coming soon',
    href: null,
    available: false,
    thumbnail: '/thumbnails/Drape.png',
  },
  {
    number: '04',
    industry: 'EdTech · B2C · Web',
    project: 'Pathways',
    title: 'Building an onboarding system that matches learners to the right content',
    tagline: 'Most online learning platforms lose their users in week one — not because the content is bad, but because the path to it is.',
    cta: 'Coming soon',
    href: null,
    available: false,
    thumbnail: '/thumbnails/Proptech.png',
  },
]

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <p className={styles.heroLabel}>Product Designer</p>
          <h1 className={styles.heroName}>
            Vijay<br /><em>Ganapathy</em>
          </h1>
        </div>
        <div className={styles.heroRight}>
          <p className={styles.heroQuote}>
            Designing products people actually want to use — from enterprise dashboards to consumer apps, across industries, time zones, and{' '}
            <em>problem spaces.</em>
          </p>
          <div className={styles.heroBottom}>
            <p className={styles.heroTagline}>
              Chennai-based product designer with 4 years of experience turning complex problems into interfaces that feel obvious in hindsight.
            </p>
            <div className={styles.heroMeta}>
              <span className={styles.metaTag}>4 Years Experience</span>
              <span className={styles.metaTag}>Chennai, India</span>
              <span className={styles.metaTag}>Design Systems</span>
              <span className={styles.metaTag}>DesignOps</span>
            </div>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className={styles.work} id="work">
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionLabel}>Selected Work</h2>
          <span className={styles.sectionCount}>04 Case Studies</span>
        </div>
        <div className={styles.grid}>
          {caseStudies.map((cs) => (
            <CaseStudyCard key={cs.number} {...cs} />
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <span className={styles.footerLeft}>Vijay Ganapathy — Product Designer</span>
        <div className={styles.footerRight}>
          <a href="mailto:vijayganapathy@gmail.com" className={styles.footerEmail}>vijayganapathy@gmail.com</a>
          <span>Chennai · India · © 2024</span>
        </div>
      </footer>
    </main>
  )
}
