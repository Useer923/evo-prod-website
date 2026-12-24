import { useState, useEffect, useRef } from 'react'
import Masonry from 'react-masonry-css'
import { motion, AnimatePresence } from 'framer-motion'
import photos from '../../../data/photos.json'
import styles from './Gallery.module.css'

const CATEGORIES = ['Tous', 'Portraits', 'Groupes', 'Événements', 'Contenu']

import { srcSet } from '../../../utils/srcSet'
import { inCategory } from '../../../utils/inCategory'

const BREAKPOINTS = {
  default: 3,
  1024: 2,
  640: 1
}

// « Tous » répartit chaque catégorie régulièrement sur toute la grille (les 9 groupes ne sont
// pas tous en haut), y compris les clips, sans filtre tant qu'ils sont peu nombreux ; ordre fixe plutôt qu'aléatoire, pour que la grille ne change pas à chaque visite
const MIXED = [...new Set(photos.map(p => p.category))]
  .flatMap(c => {
    const list = photos.filter(p => p.category === c)
    return list.map((p, i) => ({ p, at: (i + 0.5) / list.length }))
  })
  .sort((a, b) => a.at - b.at)
  .map(x => x.p)

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('Tous')
  const [index, setIndex] = useState(null)

  const list = activeFilter === 'Tous' ? MIXED : photos.filter(p => inCategory(p, activeFilter))

  const current = index === null ? null : list[index]

  const dialogRef = useRef(null)
  const openerRef = useRef(null)
  const open = index !== null

  // À la fermeture, le clavier revient sur la vignette ouverte
  useEffect(() => {
    if (!open) return
    return () => openerRef.current?.focus()
  }, [open])

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      // Tab tourne entre les boutons de la visionneuse, sans sortir vers la page derrière
      if (e.key === 'Tab') {
        e.preventDefault()
        const buttons = [...dialogRef.current.querySelectorAll('button')]
        const at = buttons.indexOf(document.activeElement)
        buttons[(at + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus()
      }
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') setIndex(i => (i + 1) % list.length)
      if (e.key === 'ArrowLeft') setIndex(i => (i - 1 + list.length) % list.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [index, list.length])

  return (
    <section className={styles.section}>

      <div className={styles.header}>
        <div>
          <p className={styles.label}>Portfolio</p>
          <h1 className={styles.title}>Le <span className={styles.gold}>portfolio.</span></h1>
        </div>

        {/* Pastilles qui passent à la ligne : rien ne dépasse sur téléphone */}
        <div className={styles.filters} role="group" aria-label="Filtrer les photos">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              aria-pressed={activeFilter === cat}
              className={`${styles.filter} ${activeFilter === cat ? styles.filterActive : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <Masonry
        breakpointCols={BREAKPOINTS}
        className={styles.grid}
        columnClassName={styles.column}
      >
        {list.map((photo, i) => (
          <div key={photo.id}>
            <button className={styles.item} onClick={e => { openerRef.current = e.currentTarget; setIndex(i) }} aria-label={`Agrandir : ${photo.title}`}>
              <img
                src={photo.src}
                srcSet={srcSet(photo.src, photo.width)}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className={styles.img}
              />
              <span className={styles.itemOverlay}>
                <span className={styles.itemTitle}>{photo.title}</span>
                <span className={styles.itemCategory}>{photo.category}</span>
              </span>
            </button>
          </div>
        ))}
      </Masonry>

      <AnimatePresence>
        {current && (
          <motion.div
            ref={dialogRef}
            className={styles.lightbox}
            onClick={() => setIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button className={styles.close} onClick={() => setIndex(null)} aria-label="Fermer" autoFocus>✕</button>
            <button
              className={`${styles.arrow} ${styles.prev}`}
              onClick={e => { e.stopPropagation(); setIndex((index - 1 + list.length) % list.length) }}
              aria-label="Photo précédente"
            >‹</button>
            <motion.img
              key={current.id}
              src={current.src}
              alt={current.alt}
              className={styles.lightboxImg}
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
            <button
              className={`${styles.arrow} ${styles.next}`}
              onClick={e => { e.stopPropagation(); setIndex((index + 1) % list.length) }}
              aria-label="Photo suivante"
            >›</button>
            <p className={styles.lightboxTitle}>{current.title}</p>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  )
}

export default Gallery
