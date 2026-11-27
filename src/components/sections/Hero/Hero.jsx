import { Link } from 'react-router-dom'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero}>

      <div className={styles.content}>
        <p className={styles.eyebrow}>
          Photographie · Vidéographie · Événementiel
        </p>

        <h1 className={styles.title}>
          Saisir l'invisible,<br />
          <span className={styles.titleGold}>sculpter la lumière.</span>
        </h1>

        <p className={styles.tagline}>
          L'art de figer ce qui compte
        </p>

        <div className={styles.actions}>
          <Link to="/reserver" className={styles.cta}>Réserver une séance</Link>
          <Link to="/portfolio" className={styles.ctaGhost}>Voir le portfolio</Link>
        </div>
      </div>

      <div className={styles.visual}>
        <img
          src="/photos/38_dsc01222.jpg"
          alt="Portrait en studio, regard à travers les doigts sous un halo de lumière"
          width="1100"
          height="1600"
          fetchPriority="high"
        />
      </div>

    </section>
  )
}

export default Hero
