import { NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.nav}>

        <NavLink to="/" className={styles.logo}>
          E.V.O <span>Prod</span>
        </NavLink>

        {/* Liens desktop */}
        <ul className={styles.links}>
          <li><NavLink to="/" className={({ isActive }) => isActive ? styles.active : ''}>Accueil</NavLink></li>
          <li><NavLink to="/galerie" className={({ isActive }) => isActive ? styles.active : ''}>Galerie</NavLink></li>
          <li><NavLink to="/a-propos" className={({ isActive }) => isActive ? styles.active : ''}>À propos</NavLink></li>
          <li><NavLink to="/contact" className={({ isActive }) => isActive ? styles.active : ''}>Contact</NavLink></li>
        </ul>

        {/* Bouton hamburger */}
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`${styles.bar} ${menuOpen ? styles.bar1Open : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.bar2Open : ''}`} />
          <span className={`${styles.bar} ${menuOpen ? styles.bar3Open : ''}`} />
        </button>

      </nav>

      {/* Menu mobile */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}>
        <ul className={styles.mobileLinks}>
          <li><NavLink to="/" onClick={() => setMenuOpen(false)}>Accueil</NavLink></li>
          <li><NavLink to="/galerie" onClick={() => setMenuOpen(false)}>Galerie</NavLink></li>
          <li><NavLink to="/a-propos" onClick={() => setMenuOpen(false)}>À propos</NavLink></li>
          <li><NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink></li>
        </ul>
      </div>

    </header>
  )
}

export default Navbar