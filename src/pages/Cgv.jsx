import { Link } from 'react-router-dom'
import Todo from '../components/ui/Todo'
import styles from './Pages.module.css'

// Brouillon du 11/12/2026, à faire relire par un juriste (voir RESERVATION.md, partie rétractation)
function Cgv() {
  return (
    <main id="contenu" className={styles.page}>
      <title>Conditions générales de vente · EVO PROD</title>
      <article className={styles.legal}>
        <header className={styles.legalHeader}>
          <p className={styles.eyebrow}>Informations</p>
          <h1>Conditions générales <span className={styles.ctaGold}>de vente.</span></h1>
          <p>Version du 11 décembre 2026.</p>
        </header>

        <section>
          <h2>1. Qui vend</h2>
          <div>
            <p>
              Les prestations sont réalisées par EVO PROD, <Todo>prénom et nom</Todo>, entrepreneur individuel
              (micro-entreprise), SIRET <Todo>numéro SIRET</Todo>, <Todo>adresse postale</Todo>.
              Contact : <a href="mailto:contact@evoproductions.fr">contact@evoproductions.fr</a>.
            </p>
            <p>
              Ces conditions s'appliquent aux séances photo réservées par des particuliers, sur ce site ou par message.
              Les prestations sur devis (événements, clips, contenus pour les professionnels) suivent le devis signé,
              et ces conditions pour tout ce que le devis ne prévoit pas.
            </p>
          </div>
        </section>

        <section>
          <h2>2. Prestations et prix</h2>
          <div>
            <p>
              Le contenu de chaque séance (durée, nombre de photos retouchées, délai de livraison) est décrit sur la
              page <Link to="/reserver">Réserver</Link>. Les prix sont indiqués en euros.
              TVA non applicable, article 293 B du code général des impôts.
            </p>
            <p>
              Les options (photos supplémentaires, livraison express, vidéo courte) se commandent pendant ou après la
              séance, au prix affiché le jour de la commande. Elles se règlent le jour de la séance, avec le solde. Une séance en extérieur peut entraîner un supplément selon
              le lieu, annoncé avant la confirmation de la réservation.
            </p>
          </div>
        </section>

        <section>
          <h2>3. Réservation</h2>
          <div>
            <p>
              Vous choisissez un créneau dans le calendrier de la page Réserver, ou vous en convenez avec moi par
              message. La réservation est d'abord en attente. Elle devient ferme à réception de l'acompte, et je vous
              la confirme alors par e-mail.
            </p>
            <p>
              L'acompte doit être réglé dans les 24 heures qui suivent la réservation. Passé ce délai, le créneau est
              libéré sans frais.
            </p>
          </div>
        </section>

        <section>
          <h2>4. Paiement : acompte et solde</h2>
          <div>
            <p>
              La somme versée à la réservation est un <strong>acompte</strong>, et non des arrhes. Elle est déduite du
              prix de la séance. Elle s'élève à 20 € pour une séance portrait et à 30 € pour une séance duo, famille
              ou groupe.
            </p>
            <p>
              L'acompte se règle par carte bancaire, par un lien de paiement sécurisé SumUp. Le solde se règle le jour
              de la séance, par carte bancaire ou en espèces. Une facture vous est remise pour l'acompte et pour le solde.
            </p>
          </div>
        </section>

        <section>
          <h2>5. Droit de rétractation</h2>
          <div>
            <p>
              Lorsque vous réservez à distance, vous disposez d'un délai de 14 jours à compter de la réservation pour
              vous rétracter, sans avoir à donner de motif. Il suffit de me l'écrire à{' '}
              <a href="mailto:contact@evoproductions.fr">contact@evoproductions.fr</a>, par exemple avec le modèle
              ci-dessous. L'acompte vous est alors remboursé dans les 14 jours, par le même moyen de paiement.
            </p>
            <p>
              Si la séance a lieu avant la fin de ce délai, je vous demande à la réservation de confirmer que vous
              souhaitez qu'elle soit réalisée avant la fin du délai. Si vous vous rétractez une fois la séance
              commencée, vous devez le prix de la partie déjà réalisée. Une fois la prestation entièrement exécutée
              (photos livrées), vous ne pouvez plus vous rétracter.
            </p>
            <p>Modèle de formulaire de rétractation :</p>
            <blockquote>
              À l'attention d'EVO PROD, <Todo>adresse postale</Todo>, contact@evoproductions.fr :
              je vous notifie par la présente ma rétractation du contrat portant sur la prestation ci-dessous.
              Réservée le : … Nom : … Adresse : … Date : … Signature (si envoi papier) : …
            </blockquote>
          </div>
        </section>

        <section>
          <h2>6. Report et annulation</h2>
          <div>
            <p>En dehors du délai de rétractation :</p>
            <ul>
              <li>
                <strong>Plus de 48 heures avant la séance</strong>, vous pouvez la reporter une fois sans frais, ou
                l'annuler : l'acompte vous est alors remboursé.
              </li>
              <li>
                <strong>Moins de 48 heures avant la séance</strong>, ou en cas d'absence, l'acompte est conservé.
              </li>
              <li>
                <strong>Si j'annule</strong> (maladie, empêchement, météo défavorable pour une séance en extérieur),
                je vous propose une nouvelle date. Si elle ne vous convient pas, l'acompte vous est remboursé en entier.
              </li>
              <li>
                <strong>En cas de retard</strong>, la séance se termine à l'heure prévue, au même prix.
              </li>
            </ul>
          </div>
        </section>

        <section>
          <h2>7. Livraison des photos</h2>
          <div>
            <p>
              Après la séance, je vous envoie une sélection en ligne. Vous choisissez les photos à retoucher, dans la
              limite prévue par votre formule. Les photos retouchées sont livrées par un lien de téléchargement, dans
              le délai indiqué pour votre séance, à compter de votre choix.
            </p>
            <p>
              Les fichiers sont conservés 3 mois après la livraison. Pensez à les enregistrer : passé ce délai, je ne
              peux plus garantir de les renvoyer.
            </p>
          </div>
        </section>

        <section>
          <h2>8. Droits sur les photos</h2>
          <div>
            <p>
              Je reste l'auteur des photos. Vous pouvez les utiliser librement pour un usage personnel et non commercial :
              impression, partage avec vos proches et sur vos réseaux sociaux personnels, en citant EVO PROD si
              possible. Toute utilisation commerciale demande mon accord écrit.
            </p>
            <p>
              Je n'utilise vos photos pour mon portfolio, mon site ou mes réseaux qu'avec votre accord, que je vous
              demande par écrit le jour de la séance. Vous pouvez le retirer à tout moment.
            </p>
            <p>
              Pour photographier un mineur, l'accord écrit d'un parent ou du représentant légal est nécessaire, et
              sa présence pendant la séance.
            </p>
          </div>
        </section>

        <section>
          <h2>9. Données personnelles</h2>
          <div>
            <p>
              Les informations données à la réservation servent uniquement à organiser la séance et à établir les
              factures. Le détail figure dans la page{' '}
              <Link to="/mentions-legales">Mentions légales et confidentialité</Link>.
            </p>
          </div>
        </section>

        <section>
          <h2>10. Réclamation et médiation</h2>
          <div>
            <p>
              Pour toute réclamation, écrivez-moi d'abord à{' '}
              <a href="mailto:contact@evoproductions.fr">contact@evoproductions.fr</a>. Si nous ne trouvons pas de
              solution, vous pouvez saisir gratuitement le médiateur de la consommation : <Todo>nom, adresse et site du
              médiateur</Todo>.
            </p>
            <p>Ces conditions sont soumises au droit français.</p>
          </div>
        </section>
      </article>
    </main>
  )
}

export default Cgv
