import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Cal, { getCalApi } from '@calcom/embed-react'
import styles from './Prestations.module.css'

// Monté seulement après le clic sur « Choisir un créneau » : aucun script ni cookie Cal.com avant
function Booking({ p, onClose }) {
  const [booked, setBooked] = useState(false)
  const ref = useRef(null)

  // Le calendrier s'ouvre sous les cartes : on y amène le visiteur
  // À l'ouverture puis après la réservation : la page se raccourcit et laisserait le visiteur sur les Options
  useEffect(() => { ref.current.scrollIntoView({ block: 'start' }) }, [booked])

  useEffect(() => {
    getCalApi({ namespace: p.id }).then(cal => {
      cal('ui', { theme: 'dark', cssVarsPerTheme: { dark: { 'cal-brand': '#C9A45C' } } })
      // shortcut: les deux noms d'événement selon la version de Cal.com, garder le seul utile après le test T1
      cal('on', { action: 'bookingSuccessfulV2', callback: () => setBooked(true) })
      cal('on', { action: 'bookingSuccessful', callback: () => setBooked(true) })
    })
  }, [p.id])

  return (
    <section ref={ref} className={styles.booking} aria-labelledby="booking-title">
      <div className={styles.bookingHead}>
        <h2 id="booking-title" className={styles.optionsTitle}>{p.title}</h2>
        <button type="button" className={styles.bookingClose} onClick={onClose}>Fermer le calendrier</button>
      </div>

      {booked ? (
        <div className={styles.bookingDone} role="status">
          <p className={styles.bookingStep}>Dernière étape</p>
          <p>
            Votre créneau est réservé pour vous. Il sera confirmé à réception de l'acompte de <strong>{p.deposit}</strong>,
            à régler <strong>sous 24 h</strong>. Sans acompte passé ce délai, le créneau est libéré.
          </p>
          {p.depositUrl ? (
            <>
              <a href={p.depositUrl} target="_blank" rel="noopener noreferrer" className={styles.button}>
                Régler l'acompte de {p.deposit}
              </a>
              <p className={styles.note}>Paiement par carte sécurisé par SumUp. Le reste ({p.balance}) se règle le jour de la séance, par carte ou en espèces.</p>
            </>
          ) : (
            <p>Je vous envoie le lien de paiement de l'acompte par email, avec la confirmation.</p>
          )}
        </div>
      ) : (
        <>
          <ul className={styles.bookingRecap}>
            <li><span>Prix de la séance</span><span>{p.price}</span></li>
            <li><span>Acompte, à régler sous 24 h</span><span>{p.deposit}</span></li>
            <li><span>Reste à payer le jour de la séance</span><span>{p.balance}</span></li>
          </ul>
          <p className={styles.note}>
            Choisissez votre créneau ci-dessous. En réservant, vous acceptez les <Link to="/cgv">conditions générales de vente</Link>.
          </p>
          <Cal
            namespace={p.id}
            calLink={p.calLink}
            config={{ layout: 'month_view', theme: 'dark' }}
            className={styles.calendar}
          />
        </>
      )}
    </section>
  )
}

export default Booking
