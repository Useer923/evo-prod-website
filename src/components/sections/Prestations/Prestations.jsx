import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import data from '../../../data/prestations.json'
import photos from '../../../data/photos.json'
import Price from '../../ui/Price'
import { srcSet } from '../../../utils/srcSet'
import { inCategory } from '../../../utils/inCategory'
import Booking from './Booking'
import styles from './Prestations.module.css'

// Sans lien Cal.com (calLink vide), le bouton mène au formulaire de contact
function BookButton({ prestation, onBook }) {
  if (prestation.calLink && !prestation.quote) {
    return (
      <button type="button" className={styles.button} onClick={() => onBook(prestation)}>
        Choisir un créneau
      </button>
    )
  }
  return (
    <Link to="/contact" className={styles.button}>
      {prestation.quote ? 'Demander un devis' : 'Demander une date'}
    </Link>
  )
}

const slidesFor = category => photos.filter(ph => inCategory(ph, category))

// Fondu enchaîné toutes les 4 s, en pause au survol, désactivé si mouvement réduit
function Card({ p, onBook }) {
  const slides = slidesFor(p.category)
  // Compteur qui ne fait que monter : la photo affichée et le nombre de photos à charger en découlent
  const [step, setStep] = useState(0)
  const current = slides.length ? step % slides.length : 0
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (paused || reduce || slides.length < 2) return
    // En pause aussi quand le visiteur a cliqué « Mettre en pause les animations » (pied de page)
    const t = setInterval(() => {
      if (document.documentElement.dataset.motion !== 'paused') setStep(n => n + 1)
    }, 4000)
    return () => clearInterval(t)
  }, [paused, reduce, slides.length])

  return (
    <article className={styles.card}>
      <div
        className={styles.visual}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className={styles.slides}>
          {/* Pas encore de photo pour cette catégorie : l'emblème en attendant */}
          {slides.length === 0 && <img src="/brand/embleme-192.png" alt="" className={styles.placeholder} />}
          {/* Photos empilées : le chargement différé les prendrait toutes. On ne rend que celles déjà vues et la suivante */}
          {slides.slice(0, step + 2).map((ph, k) => (
            <img
              key={ph.id}
              src={ph.src}
              srcSet={srcSet(ph.src, ph.width)}
              sizes="(max-width: 900px) 90vw, 30vw"
              alt=""
              // Les photos sont empilées dans la carte : la 1re passe avant les autres, qui chargent ensuite
              loading={k === 0 ? 'eager' : 'lazy'}
              fetchPriority={k === 0 ? 'high' : 'low'}
              decoding="async"
              className={`${styles.img} ${k === current ? styles.imgOn : ''}`}
            />
          ))}
        </div>
        <span className={styles.tag}>{[p.media, p.duration].filter(Boolean).join(' · ')}</span>
      </div>
      <div className={styles.body}>
        <div className={styles.head}>
          <h3 className={styles.cardTitle}>{p.title}</h3>
          <Price value={p.price} />
        </div>
        {/* Détail repliable, visible au clic ou au doigt (pas seulement au survol) */}
        <details className={styles.details}>
          <summary>Ce qui est inclus</summary>
          <ul className={styles.includes}>
            {p.includes.map(item => <li key={item}>{item}</li>)}
          </ul>
        </details>
        <BookButton prestation={p} onBook={onBook} />
      </div>
    </article>
  )
}

function Prestations() {
  const [booking, setBooking] = useState(null)

  return (
    <section className={styles.section}>

      <div className={styles.header}>
        <div>
          <p className={styles.label}>Réserver</p>
          <h1 className={styles.title}>Choisissez<br /><span className={styles.gold}>votre séance.</span></h1>
        </div>
        <p className={styles.subtitle}>
          Photo ou vidéo, pour vous ou pour votre activité : choisissez votre formule. Les prestations sur devis sont préparées avec vous.
        </p>
      </div>

      {/* Une seule liste : photo comme vidéo, chaque formule est ouverte à tous */}
      <div className={styles.grid}>
        {data.prestations.filter(p => !p.hidden).map(p => (
          <Card key={p.id} p={p} onBook={setBooking} />
        ))}
      </div>

      {booking && <Booking key={booking.id} p={booking} onClose={() => setBooking(null)} />}

      <p className={styles.note}>
        Vous préférez écrire ? <a href="https://instagram.com/e.v.o_prod" target="_blank" rel="noopener noreferrer">Écrivez-moi sur Instagram</a>.
      </p>

      <div className={styles.options}>
        <div>
          <h2 className={styles.optionsTitle}><span className={styles.gold}>Options</span></h2>
          <p className={styles.optionsText}>À ajouter à une séance photo. Pour les prestations sur devis, les options sont prévues dans le devis.</p>
        </div>
        <ul className={styles.optionsList}>
          {data.options.map(o => (
            <li key={o.label}><span>{o.label}</span><span className={styles.optionPrice}>{o.price}</span></li>
          ))}
        </ul>
      </div>

    </section>
  )
}

export default Prestations
