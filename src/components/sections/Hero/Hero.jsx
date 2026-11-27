import { useState } from 'react'
import { Link } from 'react-router-dom'
import Pill from '../../ui/Pill'
import styles from './Hero.module.css'

const SECTORS = ['Portraits', 'Familles', 'Événements', 'Clips', 'Artisans']

function Hero() {
  const [color, setColor] = useState(false)

  return (
    <section className={styles.hero}>
      <div className={styles.grid}>
        <div className={styles.content}>
          <p className={styles.label}><span>Photographe et vidéaste · <span className={styles.nowrap}>Hauts-de-Seine (92)</span></span></p>

          <h1 className={styles.title}>
            Saisir<br />l'invisible,<br />
            <span className={styles.titleGold}>sculpter la lumière.</span>
          </h1>

          {/* La signature ne s'écrit jamais en capitales */}
          <p className={styles.tagline}>L'art de figer ce qui compte</p>

          <p className={styles.lead}>
            Portraits en studio ou en extérieur, familles, événements, clips et images pour les artisans.
          </p>

          <div className={styles.actions}>
            <Pill to="/reserver">Réserver une séance</Pill>
            <Link to="/portfolio" className={styles.link}>Voir le portfolio →</Link>
          </div>
        </div>

        <figure className={styles.visual}>
          <img
            src="/photos/38_dsc01222.webp"
            srcSet="/photos/38_dsc01222-640.webp 640w, /photos/38_dsc01222.webp 1100w"
            sizes="(max-width: 900px) 100vw, 40vw"
            alt="Portrait en studio, regard à travers les doigts sous un halo de lumière"
            width="1100"
            height="1600"
            fetchPriority="high"
            className={color ? '' : styles.bw}
          />
          <figcaption className={styles.fig}>
            <span>Fig. 01 — Portrait studio</span>
            <span className={styles.toggle}>
              <button type="button" aria-pressed={!color} onClick={() => setColor(false)}>N&amp;B</button>
              <button type="button" aria-pressed={color} onClick={() => setColor(true)}>Couleur</button>
            </span>
          </figcaption>
        </figure>
      </div>

      {/* Bande qui défile (choix de l'utilisateur) ; la copie est cachée aux lecteurs d'écran */}
      <div className={styles.band}>
        <div className={styles.bandTrack}>
          {[...SECTORS, ...SECTORS].map((s, i) => (
            <span key={i} aria-hidden={i >= SECTORS.length || undefined}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
