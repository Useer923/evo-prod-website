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
        <p className={styles.eyebrow}>Contact</p>
        <h1 className={styles.title}>Parlons de votre projet</h1>
        <div className={styles.divider} />
        <p className={styles.subtitle}>
          {"Mariage, concert, tournage ou séance sur mesure : décrivez votre idée, je vous réponds sous 48 h."}
        </p>
      </div>

      <div className={styles.wrapper}>
        <form ref={formRef} onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="from_name" className={styles.label}>Nom</label>
              <input
                id="from_name"
                type="text"
                autoComplete="name"
                name="from_name"
                required
                placeholder="Votre nom"
                className={styles.input}
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="from_email" className={styles.label}>Email</label>
              <input
                id="from_email"
                type="email"
                autoComplete="email"
                name="from_email"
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
            {status === 'sending' ? 'Envoi en cours…' : 'Envoyer le message'}
          </button>

          {status === 'success' && (
            <p className={styles.success} role="status">
              {"Message envoyé. Je vous réponds très vite."}
            </p>
          )}
          {status === 'error' && (
            <p className={styles.error} role="alert">
              {"L'envoi n'a pas fonctionné. Écrivez-moi à contact@evoproduction.fr ou sur Instagram."}
            </p>
          )}
        </form>

        <div className={styles.social}>
          <p className={styles.socialLabel}>{"Retrouvez-moi sur"}</p>
          <a
            href="https://instagram.com/e.v.o_prod"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.instagram}
          >
            @e.v.o_prod
          </a>
          <p className={styles.socialSub}>
            {"Ou par mail : contact@evoproduction.fr"}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact