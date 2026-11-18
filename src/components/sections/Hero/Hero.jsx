import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import styles from './Hero.module.css'

const ease = [0.22, 1, 0.36, 1]
const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, delay, ease },
})

function Hero() {
  const { scrollY } = useScroll()
  const reduce = useReducedMotion()
  const imageY = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 120])

  return (
    <section className={styles.hero}>

      <div className={styles.content}>
        <motion.p className={styles.eyebrow} {...rise(0.2)}>
          Photographie · Vidéographie · Événementiel
        </motion.p>

        <motion.h1 className={styles.title} {...rise(0.35)}>
          Saisir l'invisible,<br />
          <span className={styles.titleGold}>sculpter la lumière.</span>
        </motion.h1>

        <motion.p className={styles.tagline} {...rise(0.55)}>
          L'art de figer ce qui compte
        </motion.p>

        <motion.div className={styles.actions} {...rise(0.7)}>
          <Link to="/reserver" className={styles.cta}>Réserver une séance</Link>
          <Link to="/portfolio" className={styles.ctaGhost}>Voir le portfolio</Link>
        </motion.div>
      </div>

      <motion.div
        className={styles.visual}
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease }}
      >
        <motion.img
          src="/photos/38_dsc01222.jpg"
          alt="Portrait en studio, regard à travers les doigts sous un halo de lumière"
          width="1100"
          height="1600"
          fetchPriority="high"
          style={{ y: imageY }}
        />
        <div className={styles.light} aria-hidden="true" />
      </motion.div>

    </section>
  )
}

export default Hero
