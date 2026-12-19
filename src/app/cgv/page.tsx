import type { Metadata } from "next";
import LegalPage, { Fill, Section, Ul } from "@/components/LegalPage";
import { SELLER } from "@/lib/legal";
import { SHIPPING, formatPrice } from "@/lib/shop";

export const metadata: Metadata = {
  title: "Conditions générales de vente · AliciaChr",
};

export default function CgvPage() {
  return (
    <LegalPage title="Conditions générales de vente">
      <Section title="Article 1 – Vendeur et champ d'application">
        <p>
          Les présentes conditions régissent les ventes conclues sur le site{" "}
          {SELLER.brand} entre <Fill value={SELLER.name} />,{" "}
          <Fill value={SELLER.status} />, SIRET <Fill value={SELLER.siret} />,{" "}
          <Fill value={SELLER.address} /> (le « Vendeur »), et toute personne
          physique agissant à des fins qui n&apos;entrent pas dans le cadre de
          son activité professionnelle (le « Client »). Contact :{" "}
          <Fill value={SELLER.email} />, <Fill value={SELLER.phone} />.
        </p>
        <p>
          <Fill value={SELLER.vatMention} />
        </p>
        <p>
          Passer commande implique l&apos;acceptation sans réserve des présentes
          conditions, dont la version applicable est celle en vigueur au moment
          de la commande.
        </p>
      </Section>

      <Section title="Article 2 – Produits">
        <p>
          Le Vendeur propose des illustrations imprimées, des cartes et un livre
          de coloriage. Les caractéristiques essentielles de chaque produit
          (format, prix, stock) figurent sur sa fiche.
        </p>
        <p>
          Les illustrations sont des séries limitées : une fois la série
          épuisée, elle n&apos;est plus réimprimée. Les cartes, lorsqu&apos;elles
          sont indiquées comme non numérotées, sont proposées en nombre non
          limité. Les couleurs affichées à l&apos;écran peuvent légèrement
          différer du rendu imprimé.
        </p>
      </Section>

      <Section title="Article 3 – Prix">
        <p>
          Les prix sont indiqués en euros. Les frais de livraison, de{" "}
          {formatPrice(SHIPPING.cents)} pour la France métropolitaine, sont
          précisés avant la validation de la commande. Le prix applicable est
          celui affiché au moment de la commande.
        </p>
      </Section>

      <Section title="Article 4 – Commande">
        <Ul>
          <li>Le Client ajoute les produits à son panier, puis le valide.</li>
          <li>
            Il renseigne ses coordonnées et ses adresses de facturation et de
            livraison sur la page de paiement.
          </li>
          <li>
            Il accepte les présentes conditions, puis confirme sa commande, qui
            emporte obligation de paiement.
          </li>
          <li>
            Le Vendeur confirme la commande par e-mail. Cette confirmation vaut
            acceptation de la commande.
          </li>
        </Ul>
        <p>
          Les exemplaires des séries limitées sont réservés pendant la durée du
          paiement (30 minutes). Sans paiement dans ce délai, la commande est
          annulée et les exemplaires sont remis en vente. Le Vendeur peut
          refuser ou annuler une commande en cas de litige existant avec le
          Client, de demande anormale ou d&apos;indisponibilité d&apos;un
          produit ; le Client est alors remboursé.
        </p>
      </Section>

      <Section title="Article 5 – Paiement">
        <p>
          Le paiement, exigible immédiatement, s&apos;effectue en ligne par
          carte bancaire (ou autre moyen proposé sur la page de paiement) via
          la plateforme sécurisée Stripe. Le Vendeur n&apos;a pas accès aux
          données de carte du Client.
        </p>
      </Section>

      <Section title="Article 6 – Livraison">
        <p>
          Les produits sont livrés en France métropolitaine, à l&apos;adresse
          indiquée par le Client, par <Fill value={SELLER.carrier} />. Les
          commandes sont préparées sous <Fill value={SELLER.processingDelay} />{" "}
          à compter de la confirmation du paiement.
        </p>
        <p>
          Sauf accord contraire, la livraison intervient au plus tard 30 jours
          après la commande. En cas de retard, le Client peut contacter le
          Vendeur ; il dispose des recours prévus par le Code de la
          consommation.
        </p>
        <p>
          À la réception, le Client vérifie l&apos;état du colis. En cas de
          produit endommagé ou manquant, il formule ses réserves auprès du
          transporteur et en informe le Vendeur sans délai, de préférence avec
          photographies.
        </p>
      </Section>

      <Section title="Article 7 – Droit de rétractation">
        <p>
          Conformément au Code de la consommation, le Client dispose de{" "}
          <strong>14 jours</strong> à compter de la réception du produit pour
          exercer son droit de rétractation, sans avoir à justifier de motif ni
          à payer de pénalité.
        </p>
        <p>Pour l&apos;exercer, le Client peut, au choix :</p>
        <Ul>
          <li>
            utiliser la fonction de rétractation en ligne disponible sur la page{" "}
            <a href="/retractation" className="underline underline-offset-4">
              Rétractation
            </a>{" "}
            du site ;
          </li>
          <li>
            envoyer le formulaire type ci-dessous, ou toute déclaration non
            ambiguë, à <Fill value={SELLER.email} /> ou à{" "}
            <Fill value={SELLER.address} />.
          </li>
        </Ul>
        <p>
          Le Client renvoie le produit au plus tard 14 jours après avoir
          communiqué sa décision, à ses frais, à l&apos;adresse du Vendeur
          indiquée ci-dessus, dans un emballage protégeant les illustrations,
          en bon état et complet. Le Vendeur rembourse le Client de
          l&apos;intégralité des sommes versées, y compris les frais de livraison
          standard initiaux, au plus tard 14 jours après avoir été informé de la
          décision de se rétracter, par le même moyen de paiement. Le Vendeur
          peut différer le remboursement jusqu&apos;à la récupération du produit
          ou la preuve de son expédition. Toute dépréciation du produit résultant
          de manipulations autres que celles nécessaires pour en établir la
          nature et le bon fonctionnement engage la responsabilité du Client.
        </p>
      </Section>

      <Section title="Article 8 – Garanties légales">
        <p>
          Le Vendeur est tenu de la garantie légale de conformité (articles
          L.217-3 et suivants du Code de la consommation) et de la garantie des
          vices cachés (articles 1641 et suivants du Code civil). En cas de
          défaut de conformité, le Client peut demander la réparation ou le
          remplacement du bien, puis, à défaut, la réduction du prix ou
          l&apos;annulation de la vente. Il dispose de deux ans à compter de la
          délivrance du bien pour agir. Ces garanties s&apos;appliquent sans
          frais pour le Client.
        </p>
      </Section>

      <Section title="Article 9 – Propriété intellectuelle">
        <p>
          Les œuvres vendues sont protégées par le droit d&apos;auteur.
          L&apos;achat d&apos;un tirage ou d&apos;un livre ne confère au Client
          qu&apos;un droit de propriété sur l&apos;exemplaire acquis, et non un
          droit de reproduction ou de représentation de l&apos;œuvre.
        </p>
      </Section>

      <Section title="Article 10 – Données personnelles">
        <p>
          Le traitement des données du Client est décrit dans la{" "}
          <a href="/confidentialite" className="underline underline-offset-4">
            politique de confidentialité
          </a>
          .
        </p>
      </Section>

      <Section title="Article 11 – Réclamations et médiation">
        <p>
          Toute réclamation peut être adressée au Vendeur par e-mail à{" "}
          <Fill value={SELLER.email} />. À défaut de solution amiable, le Client
          peut recourir gratuitement au médiateur de la consommation :{" "}
          <Fill value={SELLER.mediator} />
        </p>
      </Section>

      <Section title="Article 12 – Droit applicable">
        <p>
          Les présentes conditions sont soumises au droit français. Les
          tribunaux compétents sont déterminés selon les règles applicables aux
          litiges avec les consommateurs.
        </p>
      </Section>

      <Section title="Annexe – Formulaire type de rétractation">
        <p className="italic">
          (À compléter et renvoyer uniquement si vous souhaitez vous rétracter
          du contrat.)
        </p>
        <p>
          À l&apos;attention de <Fill value={SELLER.name} />,{" "}
          <Fill value={SELLER.address} />, <Fill value={SELLER.email} /> :
        </p>
        <p>
          Je vous notifie par la présente ma rétractation du contrat portant sur
          la vente du bien ci-dessous :
        </p>
        <Ul>
          <li>Commandé le / reçu le (*) : ……………</li>
          <li>Numéro de commande : ……………</li>
          <li>Nom du ou des consommateurs : ……………</li>
          <li>Adresse du ou des consommateurs : ……………</li>
          <li>
            Signature du ou des consommateurs (uniquement en cas de notification
            du présent formulaire sur papier) : ……………
          </li>
          <li>Date : ……………</li>
        </Ul>
        <p className="text-base">(*) Rayez la mention inutile.</p>
      </Section>
    </LegalPage>
  );
}