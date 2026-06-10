import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import styles from './Contact.module.css'

function Contact() {
  const formRef = useRef()
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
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
        <p className={styles.eyebrow}>Me contacter</p>
        <h2 className={styles.title}>Travaillons ensemble</h2>
        <div className={styles.divider} />
        <p className={styles.subtitle}>
          {"Un projet en tête ? Décrivez-moi votre idée, je vous réponds rapidement."}
        </p>
      </div>

      <div className={styles.wrapper}>
        <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Nom</label>
              <input
                type="text"
                name="from_name"
                required
                placeholder="Votre nom"
                className={styles.input}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Email</label>
              <input
                type="email"
                name="from_email"
                required
                placeholder="votre@email.com"
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Message</label>
            <textarea
              name="message"
              required
              rows={6}
              placeholder={"Décrivez votre projet..."}
              className={styles.textarea}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className={styles.submit}
          >
            {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message'}
          </button>

          {status === 'success' && (
            <p className={styles.success}>
              {"Message envoyé ! Je vous réponds tres vite."}
            </p>
          )}
          {status === 'error' && (
            <p className={styles.error}>
              {"Une erreur. Contactez-moi sur Instagram."}
            </p>
          )}
        </form>

        <div className={styles.social}>
          <p className={styles.socialLabel}>{"Où retrouvez-moi sur"}</p>
          <a
            href="https://instagram.com/e.v.o_prod"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.instagram}
          >
            @e.v.o_prod
          </a>
          <p className={styles.socialSub}>
            {"Réponse rapide garantie via Instagram"}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact