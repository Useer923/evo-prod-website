import { Link } from 'react-router-dom'
import photos from '../../../data/photos.json'
import Pill from '../../ui/Pill'
import { srcSet } from '../../../utils/srcSet'
import styles from './FavStrip.module.css'

// Les favoris sont marqués « fav » dans photos.json (copies dans photos/favoris/)
const FAVS = photos.filter(p => p.fav)

function FavStrip() {
  return (
    <section className={styles.section} aria-labelledby="selection-title">
      <div className={styles.header}>
        <p className={styles.label}>Le portfolio</p>
        <h2 id="selection-title" className={styles.title}>
          La <span className={styles.gold}>sélection</span>
        </h2>
      </div>

      <div className={styles.strip}>
        {/* Liste doublée pour un défilement sans fin ; la copie est cachée aux lecteurs d'écran */}
        <div className={styles.track}>
          {[...FAVS, ...FAVS].map((p, i) => {
            const copy = i >= FAVS.length
            return (
              <Link
                key={i}
                to="/portfolio"
                className={styles.item}
                tabIndex={copy ? -1 : undefined}
                aria-hidden={copy || undefined}
              >
                <img src={p.src} srcSet={srcSet(p.src, p.width)} sizes="260px" alt={copy ? '' : p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
              </Link>
            )
          })}
        </div>
      </div>

      <div className={styles.more}>
        <Pill to="/portfolio">Voir tout le portfolio</Pill>
      </div>
    </section>
  )
}

export default FavStrip
