import type { Metadata } from "next";
import LegalPage, { Fill, Section } from "@/components/LegalPage";
import { SELLER } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Mentions légales · AliciaChr",
};

export default function MentionsLegalesPage() {
  return (
    <LegalPage title="Mentions légales">
      <Section title="Éditeur du site">
        <p>Le site {SELLER.brand} est édité par :</p>
        <p>
          <Fill value={SELLER.name} />, <Fill value={SELLER.status} />
          <br />
          Adresse : <Fill value={SELLER.address} />
          <br />
          E-mail : <Fill value={SELLER.email} />
          <br />
          Téléphone : <Fill value={SELLER.phone} />
          <br />
          SIRET : <Fill value={SELLER.siret} />
          <br />
          <Fill value={SELLER.vatMention} />
        </p>
      </Section>

      <Section title="Directeur de la publication">
        <p>
          <Fill value={SELLER.publicationDirector} />
        </p>
      </Section>

      <Section title="Hébergement">
        <p>
          Le site est hébergé par : <Fill value={SELLER.host} />
        </p>
        <p>
          Les données sont stockées par : <Fill value={SELLER.database} />
        </p>
      </Section>

      <Section title="Conception du site">
        <p>
          Conception et développement : <Fill value={SELLER.developer} />
        </p>
      </Section>

      <Section title="Propriété intellectuelle">
        <p>
          L&apos;ensemble des illustrations, dessins, photographies et textes
          présents sur ce site sont la propriété de {SELLER.name} (©{" "}
          {SELLER.name}, tous droits réservés), sauf mention contraire. Toute
          reproduction, représentation, modification ou exploitation, totale ou
          partielle, sans autorisation écrite préalable est interdite.
        </p>
      </Section>

      <Section title="Responsabilité">
        <p>
          {SELLER.brand} s&apos;efforce de fournir des informations exactes et
          à jour, mais ne peut garantir l&apos;absence d&apos;erreur. Le site
          peut contenir des liens vers des sites tiers, dont le contenu
          n&apos;engage pas son éditeur.
        </p>
      </Section>

      <Section title="Données personnelles">
        <p>
          Le traitement de vos données personnelles est décrit dans la{" "}
          <a href="/confidentialite" className="underline underline-offset-4">
            politique de confidentialité
          </a>
          .
        </p>
      </Section>

      <Section title="Médiation de la consommation">
        <p>
          En cas de litige, le consommateur peut recourir gratuitement au
          médiateur de la consommation suivant : <Fill value={SELLER.mediator} />
        </p>
      </Section>
    </LegalPage>
  );
}