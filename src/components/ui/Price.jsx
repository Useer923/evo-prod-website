import styles from './Price.module.css'

// Prix affiché « à partir de » partout : l'extérieur coûte plus cher (décision du 2026-11-27).
// Accepte « 70 € », « À partir de 180 € » ou un nombre : seul le montant est gardé.
// Sans montant (« Sur devis »), le texte s'affiche tel quel.
function Price({ value, className = '' }) {
  const digits = String(value).match(/\d+/)
  if (!digits) {
    return (
      <span className={`${styles.price} ${className}`}>
        <strong>{value}</strong>
      </span>
    )
  }
  const amount = Number(digits[0])
  return (
    <span className={`${styles.price} ${className}`}>
      <small>à partir de</small>
      <strong>{amount} €</strong>
    </span>
  )
}

export default Price
