import Contact from '../components/sections/Contact/Contact'
import styles from './Pages.module.css'

function ContactPage() {
  return (
    <main id="contenu" className={styles.page}>
      <title>Contact · EVO PROD</title>
      <Contact />
    </main>
  )
}

export default ContactPage
