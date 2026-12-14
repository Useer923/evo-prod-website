import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { LINKS } from '../../../data/links'
import styles from './Footer.module.css'

function Footer() {
  // Arrête tout ce qui défile seul (critère WCAG 2.2.2) ; lu aussi par le carrousel de Réserver
  const [paused, setPaused] = useState(false)
  const toggleMotion = () => {
    const next = !paused
    setPaused(next)
    if (next) document.documentElement.dataset.motion = 'paused'
    else delete document.documentElement.dataset.motion
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.wrapper}>

        <div className={styles.brand}>
          <img src="/brand/logo-principal-or.png" alt="EVO PROD, l'art de figer ce qui compte" width="640" height="225" loading="lazy" decoding="async" className={styles.logo} />
        </div>

        <dl className={styles.info}>
          <div>
            <dt>Email</dt>
            <dd><a href="mailto:contact@evoproductions.fr">contact@evoproductions.fr</a></dd>
            <dd className={styles.note}>Réponse sous 48 h</dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd><a href="https://instagram.com/e.v.o_prod" target="_blank" rel="noopener noreferrer">@e.v.o_prod</a></dd>
          </div>
          <div>
            <dt>Zone</dt>
            <dd>Hauts-de-Seine (92)</dd>
          </div>
        </dl>

        <ul className={styles.links}>
          {LINKS.map(l => <li key={l.to}><NavLink to={l.to} end>{l.label}</NavLink></li>)}
        </ul>

      </div>

      <div className={styles.bottom}>
        {/* L'année du build peut avoir un an de retard sur celle du visiteur */}
        <p suppressHydrationWarning>© {new Date().getFullYear()} EVO PROD</p>
        <Link to="/mentions-legales">Mentions légales et confidentialité</Link>
        <Link to="/cgv">Conditions générales de vente</Link>
        <button type="button" className={styles.motion} aria-pressed={paused} onClick={toggleMotion}>
          {paused ? 'Relancer les animations' : 'Mettre en pause les animations'}
        </button>
      </div>

    </footer>
  )
}

export default Footer
