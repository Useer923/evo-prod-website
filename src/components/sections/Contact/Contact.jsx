import { useRef, useState } from 'react'
import styles from './Contact.module.css'

function Contact() {
  const formRef = useRef()
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      // Netlify Forms : reçu par Netlify, transmis par email (réglage dans Netlify, pas ici)
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(formRef.current)).toString(),
      })
      if (!res.ok) throw new Error(`Netlify Forms : ${res.status}`)
      setStatus('success')
      formRef.current.reset()
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrowLabel}>Contact</p>
          <h1 className={styles.title}>Parlons de<br /><span className={styles.gold}>votre projet.</span></h1>
        </div>
        <p className={styles.subtitle}>
          {"Mariage, concert, tournage ou séance sur mesure : décrivez votre idée, je vous réponds sous 48 h."}
        </p>
      </div>

      <div className={styles.wrapper}>
        <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
          <input type="hidden" name="form-name" value="contact" />
          <p hidden>
            <label>Ne pas remplir <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
          </p>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="name" className={styles.label}>Nom</label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                name="name"
                required
                placeholder="Votre nom"
                className={styles.input}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="email" className={styles.label}>Email</label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                spellCheck={false}
                name="email"
                required
                placeholder="votre@email.com"
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="message" className={styles.label}>Message</label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              placeholder={"Type de projet, date, lieu, nombre de personnes…"}
              className={styles.textarea}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className={styles.submit}
          >
            <span className={styles.submitIcon} aria-hidden="true">→</span>
            {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
          </button>

          {status === 'success' && (
            <p className={styles.success} role="status">
              {"Message envoyé. Je vous réponds très vite."}
            </p>
          )}
          {status === 'error' && (
            <p className={styles.error} role="alert">
              {"L'envoi n'a pas fonctionné. Écrivez-moi à contact@evoproductions.fr ou sur Instagram."}
            </p>
          )}
        </form>

        <dl className={styles.social}>
          <div>
            <dt>Email</dt>
            <dd><a href="mailto:contact@evoproductions.fr">contact@evoproductions.fr</a></dd>
          </div>
          <div>
            <dt>Instagram</dt>
            <dd><a href="https://instagram.com/e.v.o_prod" target="_blank" rel="noopener noreferrer">@e.v.o_prod</a></dd>
          </div>
          <div>
            <dt>Zone</dt>
            <dd>Hauts-de-Seine (92)</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export default Contact