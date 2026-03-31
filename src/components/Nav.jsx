import { Link, useLocation } from 'react-router-dom'
import styles from './Nav.module.css'

export default function Nav() {
  const location = useLocation()

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>Vijay Ganapathy</Link>
      <ul className={styles.links}>
        <li><a href="#work">Work</a></li>
        <li><Link to="/#about">About</Link></li>
        <li><a href="mailto:vijay@example.com">Contact</a></li>
      </ul>
    </nav>
  )
}
