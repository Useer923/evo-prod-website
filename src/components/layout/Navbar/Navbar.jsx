import { NavLink } from 'react-router-dom'
import { LINKS } from '../../../data/links'
import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const linkClass = ({ isActive }) => isActive ? styles.active : ''

  return (
    <header className={`${styles.header} ${scrolled || menuOpen ? styles.scrolled : ''}`}>
      <nav className={styles.nav} aria-label="Navigation principale">

        <NavLink to="/" className={styles.logo}>
          <img src="/brand/logo-principal-or.png" alt="EVO PROD, accueil" width="640" height="225" />
        </NavLink>

        <ul className={styles.links}>
          {LINKS.map(l => (
            <li key={l.to}><NavLink to={l.to} end className={linkClass}>{l.label}</NavLink></li>
          ))}
        </ul>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
        >
          <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ''}`} />
        </button>

      </nav>

      <div id="menu-mobile" className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        <ul className={styles.mobileLinks}>
          {LINKS.map(l => (
            <li key={l.to}><NavLink to={l.to} end className={linkClass} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>{l.label}</NavLink></li>
          ))}
        </ul>
      </div>

    </header>
  )
}

export default Navbar
