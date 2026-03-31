import { Link } from 'react-router-dom'
import styles from './CaseStudyCard.module.css'

export default function CaseStudyCard({ number, industry, project, title, tagline, cta, href, available, thumbnail }) {
  const Wrapper = available ? Link : 'div'
  const wrapperProps = available ? { to: href } : {}

  return (
    <Wrapper className={styles.card} {...wrapperProps}>
      <div className={styles.top}>
        <span className={styles.industry}>{industry}</span>
        <span className={styles.number}>{number}</span>
      </div>
      {thumbnail ? (
        <img src={thumbnail} alt={project} className={styles.thumbnail} />
      ) : (
        <div className={styles.placeholder} data-label={project} />
      )}
      <p className={styles.project}>{project}</p>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.tagline}>{tagline}</p>
      <span className={`${styles.cta} ${!available ? styles.soon : ''}`}>
        {cta} <span className={styles.arrow} />
      </span>
    </Wrapper>
  )
}
