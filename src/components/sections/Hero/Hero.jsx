import styles from './Hero.module.css'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className={styles.hero}>

      {/* Overlay sombre sur la photo */}
      <div className={styles.overlay} />

      {/* Contenu centré */}
      <div className={styles.content}>

        <p className={styles.eyebrow}>Photographe & Vidéaste</p>

        <h1 className={styles.title}>
          E.V.O <span className={styles.titleGold}>Prod</span>
        </h1>

        <p className={styles.tagline}>L'art de figer ce qui compte</p>

        <div className={styles.divider} />

        <Link to="/galerie" className={styles.cta}>
          Voir la galerie
        </Link>

      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
      </div>

    </section>
  )
}

export default Hero