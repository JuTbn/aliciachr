import Image from "next/image";
import Hero from "@/components/Hero";
import { ButtonLink } from "@/components/Button";
import CategoryStack from "@/components/CategoryStack";
import ContactForm from "@/components/ContactForm";
import TextureTitle from "@/components/TextureTitle";

const CONTACT_EMAIL = "aliciadanse2@hotmail.fr";
const CONTACT_HANDLE = "@aliciachr_";

export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      {/* 1. Bannière */}
      <Hero />

      {/* 2. Présentation */}
      <section className="py-16 md:py-24">
        <div className="mx-auto grid items-center gap-10 md:grid-cols-[2fr_1fr]">
          <div className="px-6 md:pl-24 md:pr-6 lg:pl-54">
            <TextureTitle
              as="h1"
              className="font-serif text-4xl font-semibold leading-tight sm:text-5xl md:text-7xl"
            >
              Bonjour ! Je suis Alicia Charrier
            </TextureTitle>
            <h2 className="mt-4 font-serif text-2xl font-normal leading-tight sm:text-3xl md:text-5xl">
              <span className="font-light">
                Artiste danseuse-plasticienne,{" "}
                <br className="hidden sm:inline" />
                illustratrice et photographe.
              </span>
            </h2>
            <p className="mt-10 font-serif text-lg font-normal leading-relaxed sm:text-2xl md:mt-20 md:text-3xl">
              Je travaille sur les questions de cohabitation entre tous les êtres
              de notre planète (animaux, végétaux et humains). Afin de
              sensibiliser petits et grands à la préservation de chaque espèce,
              je dessine des végétaux humanoïdes, des animaux
              “environnementés”, qui sont constitués de leur habitat naturel dont
              l’objectif est d’allier poésie, sensibilité et pédagogie. Aussi,
              je crée des projets qui prennent la forme de performance, d’écrit,
              d’installations sonores, que vous pouvez découvrir dans mon
              portfolio.
            </p>
            <div className="mt-10 flex justify-end md:mt-20">
              <ButtonLink
                href="/portfolio"
                backgroundImage="/images/boutons/btn-1.jpg"
                className="font-serif text-2xl font-bold sm:text-4xl"
              >
                Portfolio
              </ButtonLink>
            </div>
          </div>

          <div className="overflow-x-clip px-6 py-8 md:px-0 md:py-24">
            <Image
              src="/images/site/tournesol-nb.png"
              alt="Personnage à tête de tournesol en salopette"
              width={1000}
              height={840}
              className="img-fourmi h-auto w-full md:translate-x-16"
            />
          </div>
        </div>
      </section>

      {/* 3. Aperçu des catégories */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <TextureTitle
          as="h1"
          className="font-serif text-4xl font-semibold leading-tight sm:text-5xl md:text-7xl"
        >
          Illustrations
        </TextureTitle>
        <p className="py-5 font-serif text-lg font-normal sm:text-2xl">
          Vous pouvez retrouver tous mes dessins en vente ici ! Ces dessins sont
          des séries limitées. Une fois la série complétement vendue,
          <br className="hidden md:inline" />
          elle ne sera plus réimprimée. En ce qui concerne les cartes, elles ne
          sont pas numérotées, donc en nombre illimité.
        </p>
        <div className="mt-6">
          <ButtonLink
            href="/catalogue"
            backgroundImage="/images/boutons/btn-2.jpg"
            className="font-serif text-2xl font-bold sm:text-4xl"
          >
            Mes créations
          </ButtonLink>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 py-5 md:grid-cols-3 md:gap-0">
          <CategoryStack
            href="/catalogue?categorie=cartes"
            label="Cartes"
            backSrc="/images/cartes/cerf-de-noel.jpg"
            frontSrc="/images/cartes/chouette-de-noel.jpg"
          />
          <CategoryStack
            href="/catalogue?categorie=illustrations-couleurs"
            label="Illustrations couleur"
            backSrc="/images/illustrations_couleur/affiche-inka-v.jpg"
            frontSrc="/images/illustrations_couleur/dahlia.jpg"
          />
          <CategoryStack
            href="/catalogue?categorie=illustrations-noir-et-blanc"
            label="Illustrations noir & blanc"
            backSrc="/images/illustrations_nb/la-chouette-effraie.jpg"
            frontSrc="/images/illustrations_nb/le-corbeau-chrysantheme.jpg"
          />
        </div>
      </section>

      {/* 4. Livre de coloriage */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-[3fr_2fr] md:py-44">
        <Image
          src="/images/livre-de-coloriage/les-animaux-de-la-foret/couverture-alicia.jpeg"
          alt="Couverture ouverte du livre de coloriage avec Alicia cachée derrière"
          width={1200}
          height={840}
          className="h-auto w-full"
        />

        <div className="flex h-full flex-col justify-between">
          <TextureTitle
            as="h1"
            className="font-serif text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl"
          >
            Livre de coloriage
          </TextureTitle>

          <div className="flex justify-between gap-4 py-7 font-serif text-xl sm:text-2xl">
            <p>LES ANIMAUX DE LA FORÊT</p>
            <p className="shrink-0">30€</p>
          </div>

          <p className="font-serif text-lg sm:text-xl">
            Ce livre de coloriage à visée ludique et pédagogique permettra aux
            petits comme aux grands d’en apprendre davantage sur les animaux à
            colorier. Il contient 10 animaux : chouette effraie, hérisson, cerf,
            renard, ours, loup, lièvre, pic épeiche, lynx et mésange bleue.
            <br />
            <br />
            25 x 21 cm
          </p>

          <div className="mt-8 text-right">
            <ButtonLink
              href="/catalogue/les-animaux-de-la-foret"
              backgroundImage="/images/boutons/btn-3.jpg"
              className="font-serif text-2xl font-bold sm:text-4xl"
            >
              Voir le livre
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 5. Contact */}
      <section
        id="contact"
        className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-2"
      >
        <div className="font-serif">
          <TextureTitle
            as="h1"
            className="mb-10 font-serif text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl"
          >
            Contact
          </TextureTitle>

          <ContactForm />
          <p className="mt-12 break-all text-right text-base sm:break-normal">
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
              {CONTACT_EMAIL}
            </a>
            <br />
            {CONTACT_HANDLE}
          </p>
        </div>
        <Image
          src="/images/site/fourmi.png"
          alt="Fourmi photographe en salopette"
          width={1200}
          height={840}
          className="h-auto w-full"
        />
      </section>
    </main>
  );
}