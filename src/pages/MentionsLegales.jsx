import Todo from '../components/ui/Todo'
import styles from './Pages.module.css'

function MentionsLegales() {
  return (
    <main id="contenu" className={styles.page}>
      <title>Mentions légales · EVO PROD</title>
      <article className={styles.legal}>
        <header className={styles.legalHeader}>
          <p className={styles.eyebrow}>Informations</p>
          <h1>Mentions légales <span className={styles.ctaGold}>et confidentialité.</span></h1>
        </header>

        <section>
          <h2>Éditeur du site</h2>
          <div>
            <p>
              EVO PROD, <Todo>prénom et nom</Todo>, <Todo>statut, par exemple entrepreneur individuel</Todo>.<br />
              SIRET : <Todo>numéro SIRET</Todo><br />
              Adresse : <Todo>adresse postale</Todo><br />
              Contact : <a href="mailto:contact@evoproductions.fr">contact@evoproductions.fr</a>
            </p>
            <p>Directeur de la publication : <Todo>prénom et nom</Todo>.</p>
          </div>
        </section>

        <section>
          <h2>Hébergement</h2>
          <div>
            <p><Todo>nom, adresse et téléphone de l'hébergeur</Todo></p>
          </div>
        </section>

        <section>
          <h2>Propriété des contenus</h2>
          <div>
            <p>
              Les photographies, vidéos, textes et logos de ce site appartiennent à EVO PROD.
              Toute reproduction sans autorisation écrite est interdite.
            </p>
            <p>
              Les personnes photographiées ont donné leur accord pour la diffusion de leur image.
              Pour demander le retrait d'une photo, écrivez à{' '}
              <a href="mailto:contact@evoproductions.fr">contact@evoproductions.fr</a>.
            </p>
          </div>
        </section>

        <section>
          <h2>Données personnelles</h2>
          <div>
            <p>
              Le formulaire de contact recueille votre nom, votre adresse e-mail et votre message.
              Ces données servent uniquement à répondre à votre demande. Elles ne sont ni vendues ni
              transmises à des tiers, sauf au service d'envoi d'e-mails EmailJS, qui achemine le message.
            </p>
            <p>
              Les échanges sont conservés 3 ans au plus après le dernier contact, puis supprimés.
            </p>
            <p>
              La réservation en ligne est gérée par Cal.com, qui héberge vos nom, e-mail et réponses
              aux États-Unis, dans le cadre de l'accord de protection des données entre l'Union européenne
              et les États-Unis. Le calendrier ne se charge que si vous cliquez sur « Choisir un créneau ».
            </p>
            <p>
              Le paiement de l'acompte est géré par SumUp, qui traite vos données de paiement selon sa
              propre politique de confidentialité. EVO PROD n'a jamais accès à vos coordonnées bancaires.
            </p>
            <p>
              Vous pouvez accéder à vos données, les corriger, les supprimer ou vous opposer à leur
              utilisation en écrivant à <a href="mailto:contact@evoproductions.fr">contact@evoproductions.fr</a>.
              Vous pouvez aussi adresser une réclamation à la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>).
            </p>
          </div>
        </section>

        <section>
          <h2>Cookies</h2>
          <div>
            <p>
              Ce site ne dépose aucun cookie de suivi ni de publicité. Les polices de caractères sont
              chargées depuis Google Fonts, ce qui transmet votre adresse IP à Google.
            </p>
          </div>
        </section>
      </article>
    </main>
  )
}

export default MentionsLegales
