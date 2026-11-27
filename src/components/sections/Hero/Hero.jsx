import { useState } from 'react'
import { Link } from 'react-router-dom'
import data from '../../../data/prestations.json'
import Pill from '../../ui/Pill'
import Price from '../../ui/Price'
import styles from './Hero.module.css'

const byId = id => data.prestations.find(p => p.id === id)

// Les 3 prix du premier écran viennent de prestations.json : ils suivent la grille sans retouche ici
const PRICES = [
  { n: '01', title: 'Séance portrait', price: byId('portrait').price, detail: byId('portrait').duration },
  { n: '02', title: 'Duo, famille, groupe', price: byId('groupe').price, detail: byId('groupe').duration },
  { n: '03', title: 'Événement', price: byId('evenement').price },
]

// Tirés des offres visibles de prestations.json (mode et food masqués)
const SECTORS = ['Portraits', 'Duos', 'Familles', 'Groupes', 'Événements', 'Clips', 'Artisans', 'Prestataires', 'Studio', 'Extérieur']
// Chaque moitié de la bande doit être plus large que l'écran, sinon un vide apparaît : 2 tours par moitié, 4 en tout
const BAND = Array(4).fill(SECTORS).flat()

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

      <ul className={styles.prices}>
        {PRICES.map(p => (
          <li key={p.n}>
            <Link to="/reserver" className={styles.price}>
              <small>{p.n}</small>
              <strong>{p.title}</strong>
              <Price value={p.price} className={styles.priceValue} />
              {p.detail && <span>{p.detail}</span>}
            </Link>
          </li>
        ))}
      </ul>

      {/* Bande qui défile (choix de l'utilisateur) ; la copie est cachée aux lecteurs d'écran */}
      <div className={styles.band}>
        <div className={styles.bandTrack}>
          {BAND.map((s, i) => (
            <span key={i} aria-hidden={i >= SECTORS.length || undefined}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
