import styles from './About.module.css'

function About() {
  return (
    <section className={styles.section}>

      {/* Header */}
      <div className={styles.header}>
        <p className={styles.eyebrow}>À propos</p>
        <h2 className={styles.title}>La vision derrière l'objectif</h2>
        <div className={styles.divider} />
      </div>

      {/* Contenu principal */}
      <div className={styles.content}>
        <div className={styles.statement}>
          <p>
            Chaque image est une décision. Un cadre choisi, une lumière attendue, 
            un instant anticipé. Chez E.V.O Prod, rien n'est laissé au hasard — 
            chaque projet est abordé avec la même exigence : celle de livrer 
            un travail qui dure.
          </p>
          <p>
            La photographie et la vidéo sont des langages. Je les parle avec 
            rigueur et avec passion — pour transformer vos idées en images 
            qui racontent, qui touchent, qui restent.
          </p>
        </div>

        {/* Les 3 piliers */}
        <div className={styles.pillars}>
          <div className={styles.pillar}>
            <span className={styles.pillarNumber}>01</span>
            <h3 className={styles.pillarTitle}>Rigueur</h3>
            <p className={styles.pillarText}>
              Chaque détail compte. De la préparation du shooting à la 
              livraison finale, j'applique une méthodologie précise pour 
              garantir un résultat à la hauteur de vos attentes.
            </p>
          </div>

          <div className={styles.pillar}>
            <span className={styles.pillarNumber}>02</span>
            <h3 className={styles.pillarTitle}>Professionnalisme</h3>
            <p className={styles.pillarText}>
              Respect des délais, communication claire, livrables soignés. 
              Travailler avec E.V.O Prod c'est choisir un partenaire fiable 
              autant qu'un artiste exigeant.
            </p>
          </div>

          <div className={styles.pillar}>
            <span className={styles.pillarNumber}>03</span>
            <h3 className={styles.pillarTitle}>Vision artistique</h3>
            <p className={styles.pillarText}>
              Au-delà de la technique, c'est un regard. Une sensibilité 
              développée pour capturer non pas ce qui est visible, 
              mais ce qui est ressenti.
            </p>
          </div>
        </div>

        {/* Citation */}
        <div className={styles.quote}>
          <p className={styles.quoteText}>
            "Je ne fige pas des moments — je construis des souvenirs."
          </p>
          <span className={styles.quoteAuthor}>— E.V.O Prod</span>
        </div>

      </div>
    </section>
  )
}

export default About