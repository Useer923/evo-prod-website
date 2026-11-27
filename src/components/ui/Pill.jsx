import { Link } from 'react-router-dom'
import styles from './Pill.module.css'

// Bouton d'action principale de la direction D : pilule or pleine avec flèche
function Pill({ to, children }) {
  return (
    <Link to={to} className={styles.pill}>
      <span className={styles.icon} aria-hidden="true">→</span>
      {children}
    </Link>
  )
}

export default Pill
