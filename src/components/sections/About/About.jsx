import Reveal from '../../ui/Reveal'
import styles from './About.module.css'

const VALUES = [
  { n: 'I', title: 'Le regard', text: "Voir ce que les autres ne voient pas : l'instant, le détail, la lumière juste." },
  { n: 'II', title: "L'exigence", text: 'Un rendu soigné à chaque étape, de la prise de vue à la livraison.' },
  { n: 'III', title: "L'élégance", text: 'Une présence discrète sur le terrain, un résultat qui marque.' },
]

function About() {
  return (
    <section className={styles.band}>
    <div className={styles.section}>

      <Reveal className={styles.header}>
        <p className={styles.eyebrow}>Le manifeste</p>
        <h2 className={styles.title}>Capter une image ne suffit plus.</h2>
        <div className={styles.divider} />
      </Reveal>

      <div className={styles.content}>
        <Reveal className={styles.statement} delay={0.1}>
          <p>
            Il faut saisir l'invisible, maîtriser l'ombre et sculpter la lumière.
            L'énergie brute d'un concert, l'émotion fugace d'un mariage, la précision
            d'un tournage : EVO PROD transforme une fraction de seconde en une image
            qui traverse le temps.
          </p>
        </Reveal>

        <div className={styles.pillars}>
          {VALUES.map((v, i) => (
            <Reveal key={v.n} className={styles.pillar} delay={0.1 * i}>
              <span className={styles.pillarNumber}>{v.n}</span>
              <h3 className={styles.pillarTitle}>{v.title}</h3>
              <p className={styles.pillarText}>{v.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
    </section>
  )
}

export default About
