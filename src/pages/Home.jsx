import { Link } from 'react-router-dom'
import Hero from '../components/sections/Hero/Hero'
import About from '../components/sections/About/About'
import FavStrip from '../components/sections/FavStrip/FavStrip'
import Reveal from '../components/ui/Reveal'
import styles from './Pages.module.css'

function Home() {
  return (
    <main>
      <title>EVO PROD · Photographie et vidéographie</title>
      <Hero />
      <FavStrip />
      <About />
      <Reveal className={styles.cta}>
        <p className={styles.ctaQuote}>Votre prochaine image commence par une date.</p>
        <Link to="/reserver" className={styles.ctaButton}>Réserver une séance</Link>
      </Reveal>
    </main>
  )
}

export default Home
