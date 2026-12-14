import { Link } from 'react-router-dom'
import Hero from '../components/sections/Hero/Hero'
import About from '../components/sections/About/About'
import FavStrip from '../components/sections/FavStrip/FavStrip'
import Pill from '../components/ui/Pill'
import styles from './Pages.module.css'
import seo from '../data/seo.json'

function Home() {
  return (
    <main id="contenu">
      <title>{seo['/'].title}</title>
      <Hero />
      <FavStrip />
      <About />
      <section className={styles.cta} aria-labelledby="cta-title">
        <div className={styles.ctaInner}>
          <h2 id="cta-title" className={styles.ctaTitle}>
            Votre prochaine image<br /><span className={styles.ctaGold}>commence par une date.</span>
          </h2>
          <div className={styles.ctaActions}>
            <Pill to="/reserver">Réserver une séance</Pill>
            <Link to="/contact" className={styles.ctaLink}>Ou décrire votre projet →</Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
