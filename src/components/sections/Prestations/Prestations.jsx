import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import data from '../../../data/prestations.json'
import photos from '../../../data/photos.json'
import Reveal from '../../ui/Reveal'
import styles from './Prestations.module.css'

// Tant que la page SumUp Bookings n'existe pas (bookingUrl vide), les boutons mènent au formulaire de contact
function BookButton({ prestation }) {
  if (data.bookingUrl && !prestation.quote) {
    return (
      <a href={data.bookingUrl} target="_blank" rel="noopener noreferrer" className={styles.button}>
        Réserver et payer
      </a>
    )
  }
  return (
    <Link to="/contact" className={styles.button}>
      {prestation.quote ? 'Demander un devis' : 'Demander une date'}
    </Link>
  )
}

const slidesFor = category => photos.filter(ph => ph.category === category)

const AUDIENCES = [
  { id: 'particuliers', title: 'Particuliers' },
  { id: 'professionnels', title: 'Professionnels et marques' },
]

// Fondu enchaîné toutes les 4 s, en pause au survol / focus, désactivé si mouvement réduit
function Card({ p, i }) {
  const slides = slidesFor(p.category)
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (paused || reduce || slides.length < 2) return
    // En pause aussi quand le visiteur a cliqué « Mettre en pause les animations » (pied de page)
    const t = setInterval(() => {
      if (document.documentElement.dataset.motion !== 'paused') setCurrent(n => (n + 1) % slides.length)
    }, 4000)
    return () => clearInterval(t)
  }, [paused, reduce, slides.length])

  return (
    <Reveal className={styles.card} delay={0.1 * i}>
      <div
        className={styles.visual}
        tabIndex={0}
        role="group"
        aria-label={`Détail : ${p.title}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className={styles.slides}>
          {/* Pas encore de photo pour cette catégorie : l'emblème en attendant */}
          {slides.length === 0 && <img src="/brand/embleme.png" alt="" className={styles.placeholder} />}
          {slides.map((ph, k) => (
            <img
              key={ph.id}
              src={ph.src}
              alt=""
              loading="lazy"
              decoding="async"
              className={`${styles.img} ${k === current ? styles.imgOn : ''}`}
            />
          ))}
        </div>
        <div className={styles.details}>
          <p className={styles.detailsTitle}>Ce qui est inclus</p>
          <ul className={styles.includes}>
            {p.includes.map(item => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
      <div className={styles.body}>
        <h3 className={styles.cardTitle}>{p.title}</h3>
        <p className={styles.duration}>{p.duration}</p>
        <p className={styles.price}>{p.price}</p>
        <BookButton prestation={p} />
      </div>
    </Reveal>
  )
}

function Prestations() {
  return (
    <section className={styles.section}>

      <Reveal className={styles.header}>
        <p className={styles.eyebrow}>Réserver</p>
        <h1 className={styles.title}>Choisissez votre séance</h1>
        <div className={styles.divider} />
        <p className={styles.subtitle}>
          Particuliers ou professionnels, choisissez votre formule. Les prestations sur devis sont préparées avec vous.
        </p>
      </Reveal>

      {AUDIENCES.map(a => (
        <div key={a.id} className={styles.group}>
          <h2 className={styles.groupTitle}>{a.title}</h2>
          <div className={styles.grid}>
            {data.prestations.filter(p => p.audience === a.id).map((p, i) => (
              <Card key={p.id} p={p} i={i} />
            ))}
          </div>
        </div>
      ))}

      <Reveal className={styles.options}>
        <h2 className={styles.optionsTitle}>Options</h2>
        <p className={styles.optionsText}>À ajouter à n'importe quelle formule.</p>
        <ul className={styles.optionsList}>
          {data.options.map(o => (
            <li key={o.label}><span>{o.label}</span><span className={styles.optionPrice}>{o.price}</span></li>
          ))}
        </ul>
      </Reveal>

      {data.bookingUrl && (
        <p className={styles.note}>
          Paiement sécurisé par SumUp. Le solde se règle par carte le jour de la séance.
        </p>
      )}

    </section>
  )
}

export default Prestations
