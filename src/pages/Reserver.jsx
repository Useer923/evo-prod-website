import Prestations from '../components/sections/Prestations/Prestations'
import styles from './Pages.module.css'
import seo from '../data/seo.json'

function Reserver() {
  return (
    <main id="contenu" className={styles.page}>
      <title>{seo['/reserver'].title}</title>
      <Prestations />
    </main>
  )
}

export default Reserver
