import { NavLink, Link, useLocation } from 'react-router-dom'
import { LINKS } from '../../../data/links'
import { useState, useEffect, useRef } from 'react'
import styles from './Navbar.module.css'

// « Réserver » devient le bouton d'action ; les autres liens restent du texte
const NAV = LINKS.filter(l => l.to !== '/reserver')

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  // Faux tant que le bouton « Réserver » du premier écran (accueil) n'a pas été dépassé
  const [pastHeroCta, setPastHeroCta] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const cta = document.querySelector('[data-hero-cta]')
      setPastHeroCta(!cta || cta.getBoundingClientRect().bottom < 0)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  const burgerRef = useRef(null)
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setMenuOpen(false)
      burgerRef.current.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const linkClass =({ isActive }) => isActive ? styles.active : ''

  return (
    <>
      <a href="#contenu" className={styles.skip}>Aller au contenu</a>
      <header className={`${styles.header} ${scrolled || menuOpen ? styles.scrolled : ''}`}>
        <nav className={styles.nav} aria-label="Navigation principale">

          <NavLink to="/" className={styles.logo}>
            <img src="/brand/logo-principal-or.png" alt="EVO PROD, accueil" width="640" height="225" />
          </NavLink>

          <div className={styles.right}>
            <ul className={styles.links}>
              {NAV.map(l => (
                <li key={l.to}><NavLink to={l.to} end className={linkClass}>{l.label}</NavLink></li>
              ))}
            </ul>

            <NavLink to="/reserver" className={({ isActive }) => `${styles.book} ${isActive ? styles.bookActive : ''}`}>
              Réserver
            </NavLink>

            <button
              ref={burgerRef}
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
          </div>

        </nav>

        <div id="menu-mobile" className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
          <ul className={styles.mobileLinks}>
            {LINKS.map(l => (
              <li key={l.to}><NavLink to={l.to} end className={linkClass} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>{l.label}</NavLink></li>
            ))}
          </ul>
        </div>
      </header>

      {/* Barre fixe en bas sur téléphone, sauf sur Réserver (déjà là) et Contact (elle cacherait le formulaire).
          Sur l'accueil, elle attend que le bouton du premier écran soit passé, pour ne pas le doubler. */}
      {pastHeroCta && pathname !== '/reserver' && pathname !== '/contact' && (
        <Link to="/reserver" className={styles.stickyBook}>
          <span aria-hidden="true">→</span> Réserver une séance
        </Link>
      )}
    </>
  )
}

export default Navbar
