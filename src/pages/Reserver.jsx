import Prestations from '../components/sections/Prestations/Prestations'
import styles from './Pages.module.css'

function Reserver() {
  return (
    <main id="contenu" className={styles.page}>
      <title>Réserver une séance · EVO PROD</title>
      <Prestations />
    </main>
  )
}

export default Reserver
