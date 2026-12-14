import Contact from '../components/sections/Contact/Contact'
import styles from './Pages.module.css'
import seo from '../data/seo.json'

function ContactPage() {
  return (
    <main id="contenu" className={styles.page}>
      <title>{seo['/contact'].title}</title>
      <Contact />
    </main>
  )
}

export default ContactPage
