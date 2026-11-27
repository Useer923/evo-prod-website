import { useState } from 'react'
import { Link } from 'react-router-dom'
import data from '../../../data/prestations.json'
import Pill from '../../ui/Pill'
import styles from './Hero.module.css'

const byId = id => data.prestations.find(p => p.id === id)
const euros = p => Number(p.price.match(/\d+/)[0])
const proMin = Math.min(...data.prestations.filter(p => p.audience === 'professionnels').map(euros))

// Les 3 prix du premier écran viennent de prestations.json : ils suivent la grille sans retouche ici
const PRICES = [
  { n: '01', title: 'Séance portrait', price: byId('portrait').price, detail: byId('portrait').duration },
  { n: '02', title: 'Duo, famille, groupe', price: byId('groupe').price, detail: byId('groupe').includes[0] },
  { n: '03', title: 'Pros et marques', price: `dès ${proMin} €`, detail: 'Sur devis, droits commerciaux inclus' },
]

const SECTORS = ['Portraits', 'Familles', 'Événements', 'Clips', 'Marques', 'Restaurants', 'Artisans']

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
            Portraits en studio, familles, événements et images pour les marques, restaurants et artisans.
          </p>

          <div className={styles.actions}>
            <Pill to="/reserver">Réserver une séance</Pill>
            <Link to="/portfolio" className={styles.link}>Voir le portfolio →</Link>
          </div>
        </div>

        <figure className={styles.visual}>
          <img
            src="/photos/38_dsc01222.jpg"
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
              <em>{p.price}</em>
              <span>{p.detail}</span>
            </Link>
          </li>
        ))}
      </ul>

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
