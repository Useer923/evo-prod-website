import Gallery from '../components/sections/Gallery/Gallery'
import styles from './Pages.module.css'
import seo from '../data/seo.json'

function Portfolio() {
  return (
    <main id="contenu" className={styles.page}>
      <title>{seo['/portfolio'].title}</title>
      <Gallery />
    </main>
  )
}

export default Portfolio
