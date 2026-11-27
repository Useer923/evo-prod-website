import { Link } from 'react-router-dom'
import photos from '../../../data/photos.json'
import styles from './FavStrip.module.css'

// Les favoris sont marqués « fav » dans photos.json (copies dans photos/favoris/)
const FAVS = photos.filter(p => p.fav)

function FavStrip() {
  return (
    <section className={styles.strip} aria-label="Photos à la une">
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
              <img src={p.src} alt={copy ? '' : p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
            </Link>
          )
        })}
      </div>
      <div className={styles.more}>
        <Link to="/portfolio">Voir tout le portfolio</Link>
      </div>
    </section>
  )
}

export default FavStrip
