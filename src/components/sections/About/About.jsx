import styles from './About.module.css'

// Textes repris du livre de marque, chapitre 01 (manifeste et trois valeurs)
const VALUES = [
  { n: 'I', title: 'Le regard', text: "Voir ce que les autres ne voient pas : l'instant, le détail, la lumière juste." },
  { n: 'II', title: "L'exigence", text: 'Un rendu soigné à chaque étape, de la prise de vue à la livraison.' },
  { n: 'III', title: "L'élégance", text: 'Une présence discrète sur le terrain, un résultat qui marque.' },
]

function About() {
  return (
    <section className={styles.band} aria-labelledby="manifeste-title">
      <div className={styles.section}>
        <div className={styles.aside}>
          <p className={styles.label}>Le manifeste</p>
          <h2 id="manifeste-title" className={styles.title}>
            Capter<br />une image<br /><span className={styles.gold}>ne suffit plus.</span>
          </h2>
        </div>

        <div className={styles.content}>
          <p className={styles.statement}>
            Il faut saisir l'invisible, maîtriser l'ombre et sculpter la lumière.
            L'énergie brute d'un concert, l'émotion fugace d'un mariage, la précision
            d'un tournage : EVO PROD transforme une fraction de seconde en une image
            qui traverse le temps.
          </p>

          <ol className={styles.pillars}>
            {VALUES.map(v => (
              <li key={v.n} className={styles.pillar}>
                <span className={styles.pillarNumber}>{v.n}</span>
                <h3 className={styles.pillarTitle}>{v.title}</h3>
                <p className={styles.pillarText}>{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default About
