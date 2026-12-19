import type { Metadata } from "next";
import LegalPage, { Fill, Section, Ul } from "@/components/LegalPage";
import { SELLER } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Politique de confidentialité · AliciaChr",
};

export default function ConfidentialitePage() {
  return (
    <LegalPage title="Politique de confidentialité">
      <Section title="Qui est responsable de vos données ?">
        <p>
          Le responsable du traitement est <Fill value={SELLER.name} />,{" "}
          <Fill value={SELLER.status} />, <Fill value={SELLER.address} />. Pour
          toute question sur vos données :{" "}
          <Fill value={SELLER.email} />.
        </p>
      </Section>

      <Section title="Quelles données, pourquoi et combien de temps ?">
        <Ul>
          <li>
            <strong>Commande</strong> : nom, adresse e-mail, téléphone, adresses
            de facturation et de livraison, contenu et montant de la commande.
            Finalité : traiter, expédier et facturer votre commande, vous
            informer de son suivi. Base légale : exécution du contrat.
            Conservation : 10 ans, au titre des obligations comptables [à faire
            valider par le comptable].
          </li>
          <li>
            <strong>Formulaire de contact</strong> : prénom, nom, adresse
            e-mail, objet et contenu du message. Finalité : répondre à votre
            demande. Base légale : intérêt légitime. Conservation :{" "}
            <Fill value={SELLER.contactMessagesRetention} />.
          </li>
          <li>
            <strong>Données techniques</strong> (adresse IP, journaux de
            connexion) : collectées par l&apos;hébergeur pour assurer la
            sécurité et le bon fonctionnement du site, pendant une durée limitée.
          </li>
        </Ul>
        <p>
          Vos données de carte bancaire sont saisies directement sur la page de
          paiement de Stripe : elles ne transitent pas par ce site et ne sont
          pas conservées par l&apos;éditeur.
        </p>
      </Section>

      <Section title="Qui reçoit vos données ?">
        <p>
          Vos données sont réservées à l&apos;éditeur et aux prestataires qui
          interviennent pour son compte :
        </p>
        <Ul>
          <li>Stripe : paiement en ligne et prévention de la fraude.</li>
          <li>Resend : envoi des e-mails de confirmation et de contact.</li>
          <li>
            <Fill value={SELLER.host} /> : hébergement du site.
          </li>
          <li>
            <Fill value={SELLER.database} /> : stockage de la base de données.
          </li>
          <li>
            Le transporteur{" "}
            <Fill value={SELLER.carrier} /> : nom et adresse de livraison, pour
            acheminer votre colis.
          </li>
        </Ul>
        <p>
          Aucune donnée n&apos;est vendue ni utilisée à des fins publicitaires.
        </p>
      </Section>

      <Section title="Transferts hors de l'Union européenne">
        <p>
          Certains prestataires peuvent traiter des données hors de l&apos;Union
          européenne, notamment aux États-Unis. Ces transferts sont encadrés par
          les garanties prévues par le RGPD (par exemple des clauses
          contractuelles types) [à vérifier auprès de chaque prestataire au
          moment du choix final].
        </p>
      </Section>

      <Section title="Cookies et stockage local">
        <p>
          Ce site n&apos;utilise ni cookie publicitaire, ni outil de mesure
          d&apos;audience. Le contenu de votre panier est conservé dans le
          stockage local de votre navigateur : il est strictement nécessaire au
          fonctionnement de la boutique et reste sur votre appareil. La page de
          paiement de Stripe, qui n&apos;appartient pas à ce site, peut déposer
          ses propres cookies.
        </p>
      </Section>

      <Section title="Vos droits">
        <p>
          Vous pouvez demander l&apos;accès à vos données, leur rectification,
          leur effacement, la limitation de leur traitement, leur portabilité,
          ou vous opposer à leur traitement, en écrivant à{" "}
          <Fill value={SELLER.email} />. Certaines données de commande doivent
          toutefois être conservées pour respecter la loi.
        </p>
        <p>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez
          adresser une réclamation à la CNIL (cnil.fr).
        </p>
      </Section>
    </LegalPage>
  );
}