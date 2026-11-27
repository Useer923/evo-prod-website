import Gallery from '../components/sections/Gallery/Gallery'
import styles from './Pages.module.css'

function Portfolio() {
  return (
    <main id="contenu" className={styles.page}>
      <title>Portfolio · EVO PROD</title>
      <Gallery />
    </main>
  )
}

export default Portfolio
