import { Link } from 'react-router-dom'
import Todo from '../components/ui/Todo'
import styles from './Pages.module.css'

const MAIL = <a href="mailto:contact@evoproductions.fr">contact@evoproductions.fr</a>

function MentionsLegales() {
  return (
    <main id="contenu" className={styles.page}>
      <title>Mentions légales · EVO PROD</title>
      <article className={styles.legal}>
        <header className={styles.legalHeader}>
          <p className={styles.eyebrow}>Informations</p>
          <h1>Mentions légales <span className={styles.ctaGold}>et confidentialité.</span></h1>
          <p>Mise à jour le 11 décembre 2026.</p>
        </header>

        <section>
          <h2>Éditeur du site</h2>
          <div>
            <p>
              EVO PROD, <Todo>prénom et nom</Todo>, entrepreneur individuel (micro-entreprise).<br />
              SIRET : <Todo>numéro SIRET</Todo><br />
              Adresse : <Todo>adresse postale ou de domiciliation</Todo><br />
              Contact : {MAIL}
            </p>
            <p>Directeur de la publication : <Todo>prénom et nom</Todo>.</p>
            <p>
              Médiateur de la consommation : <Todo>nom, adresse et site du médiateur</Todo>. Les conditions de vente
              sont détaillées dans les <Link to="/cgv">conditions générales de vente</Link>.
            </p>
          </div>
        </section>

        <section>
          <h2>Hébergement</h2>
          <div>
            {/* à vérifier sur netlify.com avant mise en ligne (adresse tirée de leur contrat Enterprise) */}
            <p>
              Netlify, Inc., 101 2nd Street, Suite 575, San Francisco, CA 94105, États-Unis.
              Site : <a href="https://www.netlify.com" target="_blank" rel="noopener noreferrer">netlify.com</a>.
              Téléphone : <Todo>numéro de téléphone de l'hébergeur</Todo>
            </p>
          </div>
        </section>

        <section>
          <h2>Propriété des contenus</h2>
          <div>
            <p>
              Les photographies, vidéos, textes et logos de ce site appartiennent à EVO PROD.
              Toute reproduction sans autorisation écrite est interdite.
            </p>
            <p>Pour demander le retrait d'une photo, écrivez à {MAIL}.</p>
          </div>
        </section>

        <section>
          <h2>Données personnelles</h2>
          <div>
            <p>
              Le responsable du traitement est EVO PROD, <Todo>prénom et nom</Todo>, joignable à {MAIL}.
              Vos données ne sont jamais vendues. Elles ne servent qu'aux usages ci-dessous.
            </p>
            <ul>
              <li>
                <strong>Formulaire de contact</strong> : nom, e-mail et message, pour vous répondre. Le message passe
                par le service d'envoi EmailJS. Conservés 3 ans au plus après le dernier contact.
              </li>
              <li>
                <strong>Réservation</strong> : nom, e-mail, créneau et réponses aux questions, pour organiser la séance.
                Le calendrier est fourni par Cal.com, qui héberge ces données aux États-Unis. Conservés 3 ans après
                la séance.
              </li>
              <li>
                <strong>Paiement</strong> : l'acompte est réglé par SumUp, qui traite vos données de paiement selon sa
                propre politique de confidentialité. EVO PROD n'a jamais accès à vos coordonnées bancaires.
              </li>
              <li>
                <strong>Factures</strong> : nom, prestation et montants, conservés 10 ans, comme l'exige la loi.
              </li>
              <li>
                <strong>Photos de votre séance</strong> : conservées au moins 3 mois après la livraison. Elles
                ne sont utilisées dans le portfolio, sur le site ou sur les réseaux qu'avec votre accord, que vous
                pouvez retirer à tout moment.
              </li>
              <li>
                <strong>Messages Instagram</strong> : si vous m'écrivez sur Instagram, vos messages sont traités par
                Meta selon sa propre politique de confidentialité.
              </li>
            </ul>
            <p>
              Ces traitements reposent sur votre demande (contact, réservation), sur le contrat (séance, paiement),
              sur une obligation légale (factures) ou sur votre accord (portfolio).
            </p>
            <p>
              Certains prestataires sont situés hors de l'Union européenne : aux États-Unis (Cal.com, Netlify) et
              à Singapour (EmailJS). Ces transferts sont encadrés par l'accord de protection des données entre l'Union européenne
              et les États-Unis, ou par les clauses types de la Commission européenne.
            </p>
            <p>
              Vous pouvez accéder à vos données, les corriger, les supprimer, en limiter l'usage, vous opposer à leur
              utilisation ou les récupérer, en écrivant à {MAIL}. Vous pouvez aussi adresser une réclamation à la
              CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>).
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
            <p>
              Le calendrier de réservation ne se charge que si vous cliquez sur « Choisir un créneau ». Cal.com peut
              alors déposer ses propres cookies.
            </p>
          </div>
        </section>
      </article>
    </main>
  )
}

export default MentionsLegales
