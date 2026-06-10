import { NavLink } from 'react-router-dom'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrapper}>

        {/* Logo */}
        <div className={styles.brand}>
          <p className={styles.logo}>E.V.O <span>Prod</span></p>
          <p className={styles.tagline}>L'art de figer ce qui compte</p>
        </div>

        {/* Liens */}
        <ul className={styles.links}>
          <li><NavLink to="/">Accueil</NavLink></li>
          <li><NavLink to="/galerie">Galerie</NavLink></li>
          <li><NavLink to="/a-propos">À propos</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>

        {/* Instagram */}
        <div className={styles.social}>
          <a
            href="https://instagram.com/e.v.o_prod"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.insta}
          >
            Instagram
          </a>
        </div>

      </div>

      {/* Copyright */}
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} E.V.O Prod — Tous droits réservés</p>
      </div>

    </footer>
  )
}

export default Footer