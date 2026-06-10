import { useState } from 'react'
import Masonry from 'react-masonry-css'
import photos from '../../../data/photos.json'
import styles from './Gallery.module.css'

const CATEGORIES = ['Tous', 'Portrait', 'Event']

const BREAKPOINTS = {
  default: 3,
  1024: 2,
  640: 1
}

function Gallery() {
  const [activeFilter, setActiveFilter] = useState('Tous')
  const [lightbox, setLightbox] = useState(null)

  const filtered = activeFilter === 'Tous'
    ? photos
    : photos.filter(p => p.category === activeFilter)

  return (
    <section className={styles.section}>

      {/* Titre */}
      <div className={styles.header}>
        <p className={styles.eyebrow}>Portfolio</p>
        <h2 className={styles.title}>La Galerie</h2>
        <div className={styles.divider} />
      </div>

      {/* Filtres */}
      <div className={styles.filters}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`${styles.filter} ${activeFilter === cat ? styles.filterActive : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grille Masonry */}
      <Masonry
        breakpointCols={BREAKPOINTS}
        className={styles.grid}
        columnClassName={styles.column}
      >
        {filtered.map(photo => (
          <div
            key={photo.id}
            className={styles.item}
            onClick={() => setLightbox(photo)}
          >
            <img src={photo.src} alt={photo.alt} className={styles.img} />
            <div className={styles.itemOverlay}>
              <p className={styles.itemTitle}>{photo.title}</p>
              <p className={styles.itemCategory}>{photo.category}</p>
            </div>
          </div>
        ))}
      </Masonry>

      {/* Lightbox */}
      {lightbox && (
        <div className={styles.lightbox} onClick={() => setLightbox(null)}>
          <button className={styles.close} onClick={() => setLightbox(null)}>✕</button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className={styles.lightboxImg}
            onClick={e => e.stopPropagation()}
          />
          <p className={styles.lightboxTitle}>{lightbox.title}</p>
        </div>
      )}

    </section>
  )
}

export default Gallery