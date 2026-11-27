import { Link } from 'react-router-dom'
import photos from '../../../data/photos.json'
import styles from './FavStrip.module.css'

// Les favoris sont marqués « fav » dans photos.json (copies dans photos/favoris/)
const FAVS = photos.filter(p => p.fav)

function FavStrip() {
  return (
    <section className={styles.strip} aria-label="Photos à la une">
      {/* Rangée qui défile à la main seulement (astuce ui-tips : rien ne bouge seul) */}
      <div className={styles.track}>
        {FAVS.map(p => (
          <Link key={p.id} to="/portfolio" className={styles.item}>
            <img src={p.src} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" />
          </Link>
        ))}
      </div>
      <div className={styles.more}>
        <Link to="/portfolio">Voir tout le portfolio</Link>
      </div>
    </section>
  )
}

export default FavStrip
