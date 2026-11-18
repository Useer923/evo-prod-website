import { NavLink, Link } from 'react-router-dom'
import { LINKS } from '../../../data/links'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrapper}>

        <div className={styles.brand}>
          <img src="/brand/logo-principal-or.png" alt="EVO PROD, l'art de figer ce qui compte" width="640" height="225" className={styles.logo} />
          <p className={styles.tagline}>Photographie · Vidéographie · Événementiel</p>
        </div>

        <ul className={styles.links}>
          {LINKS.map(l => <li key={l.to}><NavLink to={l.to}>{l.label}</NavLink></li>)}
        </ul>

        <div className={styles.social}>
          <a href="mailto:contact@evoproduction.fr" className={styles.insta}>contact@evoproduction.fr</a>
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

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} EVO PROD · Tous droits réservés</p> 
        <Link to="/mentions-legales">Mentions légales et confidentialité</Link>
      </div>

    </footer>
  )
}

export default Footer
