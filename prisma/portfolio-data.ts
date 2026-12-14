type Category =
  | "PROJET_ARTISTIQUE"
  | "EXPOSITION"
  | "MEDIATION_EAC"
  | "SPECTACLE_VIVANT";

export type ProjectSeed = {
  slug: string;
  title: string;
  subtitle?: string;
  categories: Category[];
  period?: string;
  year?: number;
  /** Une ligne vide = un paragraphe, un simple retour = un retour à la ligne */
  description?: string;
  works?: { title: string; subtitle?: string; description?: string }[];
  /** Chemins dans /public. Chaque photo devient une tuile. */
  images?: string[];
};

export type ExperienceSeed = {
  kind: "EXPERIENCE" | "STAGE";
  title: string;
  structure: string;
  place?: string;
  period: string;
  role: string;
};

export const projects: ProjectSeed[] = [
  {
    slug: "le-pholque",
    title: "Le Pholque",
    subtitle:
      "Performance, installation de 3 structures de bois, vert, marron, gris et élastiques noirs.",
    categories: ["PROJET_ARTISTIQUE"],
    description: `Dans cette performance, il s'agit de l'incarnation du pholque qui vit chez moi, par le dispositif sur trois plans (le souterrain, la surface, l'aérien). Cette installation me permet de transformer ma perception du corps dans l'espace vis-à-vis d'un autre être qui y habite différemment. Les deux perceptions s'entrechoquent pour laisser place à une nouvelle version du quotidien dans ce territoire commun.`,
    images: [
        "/images/portfolio/projets_artistiques/le-pholque/le-pholque-1.JPG",
        "/images/portfolio/projets_artistiques/le-pholque/le-pholque-2.JPG",
        "/images/portfolio/projets_artistiques/le-pholque/le-pholque-3.JPG",
    ],
  },
  {
    slug: "une-peau-pour-deux",
    title: "Une peau pour deux",
    subtitle:
      "Performance 6'09 au Mont Saint Quentin, juin 2023, cocon en tissu et fil de fer.",
    categories: ["PROJET_ARTISTIQUE"],
    description: `Quelle posture rencontrer dans un espace outre que soi ? Comment apprivoiser de nouvelle
                  forme de notation chorégraphique du corps dans un autre corps ? Ce dispositif me contraint à
                  adopter des postures qui ne font pas partie de mon habitus. Dans ma pratique, je m’intéresse à
                  l'adaptabilité des corps pour que la rencontre avec autrui ait lieu. Dans cette performance, il
                  s'agissait de se mettre dans la peau d'un cocon pour se familiariser à de nouveaux gestes.`,
    images: [
        "/images/portfolio/projets_artistiques/une-peau-pour-deux/une-peau-pour-deux.jpg",
    ],
  },
  {
    slug: "thigmomorphogenese",
    title: "Thigmomorphogénèse",
    subtitle:
      "Série de 4 photographies contrecollées sur plaque d’aluminium.",
    categories: ["PROJET_ARTISTIQUE"],
    description: `Le terme scientifique et botaniste thigmomorphogénèse désigne les variations de la croissance
                  des végétaux dues à des éléments de cause à effet (le vent, le courant d'une rivière, le
                  piétinement, l'arrachement, la neige...). Dans cette série photographique, le mouvement de ces
                  éléments changeants provoque de nouveaux territoires, de nouveaux paysages, de nouvelles
                  dimensions et donc un nouveau seuil.`,
    images: [
      "/images/portfolio/projets_artistiques/thigmomorphogenese/THIGMOMORPHOGENESE_2_2.jpg",
      "/images/portfolio/projets_artistiques/thigmomorphogenese/THIGMOMORPHOGENESE_2_3.jpg",
      "/images/portfolio/projets_artistiques/thigmomorphogenese/THIGMOMORPHOGENESE_2_4.jpg",
      "/images/portfolio/projets_artistiques/thigmomorphogenese/THIGMOMORPHOGENESE_2_5.jpg",
      "/images/portfolio/projets_artistiques/thigmomorphogenese/THIGMOMORPHOGENESE_2_6.jpg",
    ],
  },
  {
    slug: "aux-4-points",
    title: "Aux 4 points",
    subtitle:
      "Spatialisation et installation sonore activée par la performance, capuche en lin et fil de fer, écriture.",
    categories: ["PROJET_ARTISTIQUE"],
    description: `Géolocalisation, L'autre jour, tu m'as géolocalisée.
                  Je l'ai compris par tes cris aux quatre points de la croix, aux quatre points cardinaux.
                  Hypnotisée par ton chant croissant, j'ai suivi ta mélodie grinçante et grasse, gracieusement.
                  Me voilà devant toi.

                  D'une pirouette rythmique par quart de tour, tu continues ta musique en libérant ta parole aux quatre coins du cimetière.
                  Est, Nord, le Sud et l'Ouest, tu les as faits avant pour m'attirer jusqu'à toi.
                  Saisir ce mouvement, tu m'y as autorisé par un regard éphémère. L'œil numérique n'y a pas eu droit. Alors c'est un envol figé que j'ai obtenu de toi et un chant quadrillé dans ma mémoire.`,
    images: [
      "/images/portfolio/projets_artistiques/aux-4-points/aux-4-points.jpg",
    ],
  },
  {
    slug: "jai-donne-rendez-vous-au-vent",
    title: "J'ai donné rendez-vous au vent",
    subtitle: "Série de prélèvements de l'écriture du vent, de ses diverses puissances d’écriture, par le mouvement déclenché de la branche, prélèvements sur papier carbone puis transferts sur plaque de bois, pyrogravure.",
    categories: ["PROJET_ARTISTIQUE"],
    description: `J'ai donné rendez-vous au vent hier,
                  J'ai donné rendez-vous au vent,
                  Pour qu'il me livre son plus beau discours,
                  Pour qu'il m'écrive sa plus grande histoire.
                  Pour qu'il me dessine son meilleur portrait.
                  Mais de quel portrait s'agit.il ?
                  Quelle est son humeur aujourd'hui ?
                  Quelle danse va-t-il me montrer ?
                  J'ai donné rendez-vous au vent mercredi matin,
                  J'ai donné rendez-vous au vent.
                  Pour qu'il m'apprenne ses pas de danse.
                  Pour qu'il me joue sa mélodie du jour
                  Ou bien ce qu'il a récolté cette nuit.
                  Pour qu'il vive à travers les feuilles, mes cheveux, entre mes doigts, mes jambes, dans mon dos.
                  Je donne rendez-vous au vent aujourd'hui,
                  Pour lui dire ce qu'il m'inspire,
                  Pour lui faire écouter ce que j’ai capté de lui.
                  Pour lui danser son langage chorégraphique.`,
    images: [
      "/images/portfolio/projets_artistiques/jai-donne-rendez-vous-au-vent/jai-donne-rendez-vous-au-vent-1.jpg",
      "/images/portfolio/projets_artistiques/jai-donne-rendez-vous-au-vent/jai-donne-rendez-vous-au-vent-2.jpg",
      "/images/portfolio/projets_artistiques/jai-donne-rendez-vous-au-vent/jai-donne-rendez-vous-au-vent-3.jpg",
    ],
  },
  {
    slug: "marcher-dans-loreille-de-la-foret",
    title: "Marcher dans l'oreille de la forêt",
    subtitle: "Dessin sur 20 plaques de bois, mine de plomb et criterium O.5mm, 100 x 120cm.",
    categories: ["PROJET_ARTISTIQUE"],
    description: `Cette pièce rend compte de l'usage des mots pour le dessin et le geste de l'écriture, pour imager.
                  Il y a une relation entre la lecture des mots et la transformation visuelle. Il est question du
                  déploiement du Sker {gratter en grec) en nouveau signe par un même geste, celui de l'écriture.
                  Cela crée ure hybridation de l'acte de dessiner cat l'image s'est construite par le geste écrit et
                  dessiné.`,
    images: [
      "/images/portfolio/projets_artistiques/marcher-dans-loreille-de-la-foret/marcher-dans-loreille-de-la-foret.jpg",
      "/images/portfolio/projets_artistiques/marcher-dans-loreille-de-la-foret/OREILLE-3.png",
    ],
  },
  {
    slug: "notations-sonores",
    title: "Notations sonores",
    subtitle: "14 paysages sonores dont 1 réalisé lors du diplôme DNSEP art afin de laisser trace du paysage de mon parcours.",
    categories: ["PROJET_ARTISTIQUE"],
    description: `Dessins réalises in situ, permettant de rendre le paysage sonore de chaque lieu, une identité
                  prélevée afin de me sentir en contact avec l'environnement où je me situe.`,
    images: [
      "/images/portfolio/projets_artistiques/notations-sonores/notations-sonores-DNSEP.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-1-salle-A5.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-2-patio-279-O.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-3-escaliers-arsenal.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-3-escaliers-arsenal.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-4-angle-ecole.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-5-fox-coffee.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-6-st-pierre-aux-nonnains.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-7-tribunal.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-8-salle-A5-324-NO.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-9-jardin-botanique.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-10-garage-saint-julien.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-11-balcon-vincent-raspail-la-garde.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-12-la-gueriniere-ile-de-noirmoutier.jpg",
      "/images/portfolio/projets_artistiques/notations-sonores/paysage-sonore-13-le-pholque.jpg",
    ],
  },
  {
    slug: "objet-de-seduction",
    title: "Objet de séduction",
    subtitle: "Exposition ÉSAL mars 2023, performance de 2h15, filet de pêche, récupération de déchets plastiques.",
    categories: ["PROJET_ARTISTIQUE"],
    description: `Performance d’une mise en situation qui nous est invisible. Remonter à la surface les conditions
                  de vies marines à cause du 7e continent de plastique. Ramper, traîner, s'étouffer, être ralentie,
                  souffrir, s'épuiser sont des verbes qui se sont transcrits dans mon déplacement au sein de la
                  galerie d'exposition de l’ÉSAL.`,
    images: [
      "/images/portfolio/projets_artistiques/objet-de-seduction/objet-de-seduction-1.jpg",
      "/images/portfolio/projets_artistiques/objet-de-seduction/objet-de-seduction-2.jpg",
      "/images/portfolio/projets_artistiques/objet-de-seduction/objet-de-seduction-3.jpg",
      "/images/portfolio/projets_artistiques/objet-de-seduction/objet-de-seduction-4.jpg",
      "/images/portfolio/projets_artistiques/objet-de-seduction/objet-de-seduction-5.jpg",
      "/images/portfolio/projets_artistiques/objet-de-seduction/objet-de-seduction-6.jpg",
    ],
  },
  {
    slug: "extension-corporelle",
    title: "Extension corporelle",
    subtitle:
      "Création en tissu, bambous et bois.",
    categories: ["PROJET_ARTISTIQUE"],
    description: `Comment rencontrer le vent ? Sa puissance, ses gestes, son langage. Par ce dispositif, je tente de
                  me connecter au vent en devenant vent moi- même.
                  La déambulation dans différents milieux me permet de le rencontrer sous ses formes diverses.
                  Invisible, il est pourtant bien présent même lorsque nous ne le ressentons pas mais influe sur le
                  comportement d'autres espèces.`,
    images: [
        "/images/portfolio/projets_artistiques/extension-corporelle/extension-corporelle.JPG",
    ],
  },
  {
    slug: "rencontre-avec-le-souffle",
    title: "Rencontre avec le souffle (avec l’œuvre de Sarah Brahim, Biennale de Lyon Novembre 2022, Usines Fagor)",
    subtitle: "Performance dansée in situ improvisée avec l’œuvre vidéo.",
    categories: ["PROJET_ARTISTIQUE"],
    description: `Lorsque la tension du geste de l'autre vous saisit, le corps répond à ce ressenti par une action
                  pour transformer le paysage vu en un paysage vécu. Avec l'œuvre de Sarah Brahim Le souffle c'est
                  ce que j’ai ressenti, et la rencontre de nos deux mondes s'est réalisée.`,
    images: [],
  },
  {
    slug: "dissonances",
    title: "Dissonances",
    subtitle:
      "Exposition du Collectif Liminal 4 à la Maison de la Culture et des Loisirs (MCL) de Metz",
    categories: ["EXPOSITION"],
    period: "Novembre 2024", // d'après l'affiche de ta maquette
    year: 2024,
    works: [
      {
        title: "Safe-Place",
        subtitle: "Série photographique format 59,4 x 42, en noir et blanc.",
      },
      {
        title: "Wassata",
        subtitle: "Avec l'artiste Sam Hrawy",
        description:
          "Performance autour de la langue arabe et la traduction du corps dansé.",
      },
    ],
    images: [
      "/images/portfolio/expositions/dissonances/affiche-exposition-dissonances-liminal-4.jpg",
      "/images/portfolio/expositions/dissonances/safe-place/safe-place.JPG",
      "/images/portfolio/expositions/dissonances/WASSATA/wassata.jpg",
      "/images/portfolio/expositions/dissonances/WASSATA/wassata-2.jpg",
    ],
  },
  {
    slug: "motion-of-silence",
    title: "Motion of silence (Exposition de Sam Hrawy du Collectif Liminal 4 au Rainbow center à Luxembourg).",
    subtitle: "Performance durant le vernissage de l’exposition, encre noir, installation papier en triangle blanc.",
    categories: ["EXPOSITION"],
    description: `La motion du silence est une performance dansée in situ improvisée, où le corps réagit à la tension du geste de l'autre pour transformer le paysage vu en un paysage vécu.`,
    images: [
      "/images/portfolio/expositions/motion-of-silence/final-poster-FR.png",
      "/images/portfolio/expositions/motion-of-silence/wassata-2/wassata-2-1.JPG",
      "/images/portfolio/expositions/motion-of-silence/wassata-2/wassata-2-2.JPG",
      "/images/portfolio/expositions/motion-of-silence/wassata-2/wassata-2-3.JPG",
      "/images/portfolio/expositions/motion-of-silence/wassata-2/wassata-2-4.JPG",
      "/images/portfolio/expositions/motion-of-silence/wassata-2/wassata-2-5.JPG",
      "/images/portfolio/expositions/motion-of-silence/wassata-2/wassata-2-6.JPG",
    ],
  },
  {
    slug: "suivre-en-retour",
    title: "Suivre en retour",
    subtitle: "Atelier de création artistique autour de la notion de mémoire et de transmission.",
    categories: ["EXPOSITION"],
    description: `Suivre en retour est un atelier de création artistique qui explore la mémoire et la transmission à travers des pratiques de danse et de performance.`,
    images: [
      "/images/portfolio/expositions/suivre-en-retour/affiche-soiree-de-lancement-officielle-impression-1-aplati.jpg",
      "/images/portfolio/expositions/suivre-en-retour/riviere-avec-un-s.jpg",
      "/images/portfolio/expositions/suivre-en-retour/riviere-avec-un-s-2.jpg",
      "/images/portfolio/expositions/suivre-en-retour/riviere-avec-un-s-3.jpg",
      "/images/portfolio/expositions/suivre-en-retour/riviere-avec-un-s-4.jpg",
      "/images/portfolio/expositions/suivre-en-retour/riviere-avec-un-s-5.jpg",
      "/images/portfolio/expositions/suivre-en-retour/riviere-avec-un-s-6.jpg",
      "/images/portfolio/expositions/suivre-en-retour/riviere-avec-un-s-7.jpg",
      "/images/portfolio/expositions/suivre-en-retour/riviere-avec-un-s-8.jpg",
      "/images/portfolio/expositions/suivre-en-retour/riviere-avec-un-s-9.jpg",
    ],
  },
  {
    slug: "a-la-rencontre-de-territoires-communs-de-territoires-danses",
    title: "À la rencontre des territoires communs : des territoires dansés",
    subtitle: "Atelier réalisé et conçu pour des classes de 1ères et Terminales option Art Danse du Lycée Marquette de Pont-à-Mousson au Centre Pompidou de Metz. 2h",
    categories: ["MEDIATION_EAC"],
    description: `
                  À travers la manière d'être, la manière d’habiter un territoire, nous sommes en constants
                  déplacements, en constants changements de posture, de perception. Dans cet atelier, par la
                  danse, il s'agit d'expérimenter nos postures du corps pour se rapprocher le plus de son
                  environnement. Comment interagir avec l'architecture, la matière, le son ? En modelant, tel un
                  matériau, notre perception. Cela passe par l'utilisation de nos sens, autres que la vue. À
                  l'aveugle, laissez-vous transporter dans un nouvel espace, habitez votre corps d'une manière non
                  quotidienne pour provoquer des déplacements, et passer d'un territoire commun - où les êtres
                  sont côte à côte - à un Territoire dansé - où les émotions prennent vie, s'activent, pour
                  transformer nos architectures corporelles et celles de notre environnement.
                  À partir des Notations sonores que j'ai réalisé dans le cadre de mon diplôme, j'ai voulu faire
                  expérimenter mon processus de création et de recherche au groupe. Durant cet atelier, il
                  s'agissait de les faire se questionner sur leur rapport à l'espace en ne passant pas par la vue mais
                  par l'ouïe. Elles sont passées d'une sensation de vertige, la première fois où elles ont rencontré
                  l'œuvre "Déplacer les étoiles" de Katharina Grosse, à une sensation de proximité avec leur
                  environnement, une certaine intimité avec l'œuvre. Elles ont saisi la notion de perception comme
                  matériau malléable.
                  `,
    images: [
      "/images/portfolio/projets_eac_mediation/a-la-rencontre-de-territoires-communs-de-territoires-danses/a-la-rencontre-de-territoires-communs-de-territoires-danses.jpg",
    ],
  },
  {
    slug: "fresque-murale-foret",
    title: "Projet de fresque murale de forêt",
    subtitle: "IME La Roseraie, Jussy",
    categories: ["MEDIATION_EAC"],
    description: `Cette fresque est un projet participatif construit de plusieurs objectifs : rendre ce couloir plus vivant et joyeux pour les jeunes et le personnel, faire participer les jeunes en peinture, avoir un accompagnement pédagogique et adapté à leurs besoins sensibles.`,
    images: [
      "/images/portfolio/projets_eac_mediation/Projet-Fresque-murale-de-la-foret-IME/projet-fresque-murale-de-la-foret-IME-8.jpg",
      "/images/portfolio/projets_eac_mediation/Projet-Fresque-murale-de-la-foret-IME/projet-fresque-murale-de-la-foret-IME-1.jpg",
      "/images/portfolio/projets_eac_mediation/Projet-Fresque-murale-de-la-foret-IME/projet-fresque-murale-de-la-foret-IME-2.jpg",
      "/images/portfolio/projets_eac_mediation/Projet-Fresque-murale-de-la-foret-IME/projet-fresque-murale-de-la-foret-IME-3.jpg",
      "/images/portfolio/projets_eac_mediation/Projet-Fresque-murale-de-la-foret-IME/projet-fresque-murale-de-la-foret-IME-4.jpg",
      "/images/portfolio/projets_eac_mediation/Projet-Fresque-murale-de-la-foret-IME/projet-fresque-murale-de-la-foret-IME-5.jpg",
      "/images/portfolio/projets_eac_mediation/Projet-Fresque-murale-de-la-foret-IME/projet-fresque-murale-de-la-foret-IME-6.jpg",
      "/images/portfolio/projets_eac_mediation/Projet-Fresque-murale-de-la-foret-IME/projet-fresque-murale-de-la-foret-IME-7.jpg",
      "/images/portfolio/projets_eac_mediation/Projet-Fresque-murale-de-la-foret-IME/projet-fresque-murale-de-la-foret-IME-9.jpg",
      "/images/portfolio/projets_eac_mediation/Projet-Fresque-murale-de-la-foret-IME/projet-fresque-murale-de-la-foret-IME-10.jpg",
    ],
  },
  {
    slug: "projet-TER-ma-foret-argonne",
    title: "Projet Terre Ma Forêt d'Argonne. EAC",
    subtitle: " (Les Hauts-de-Chée, Meuse, avec les écoles de Clermont-en- Argonne, Varennes, Montfaucon, Génicourt)",
    categories: ["MEDIATION_EAC"],
    description: `
                  Ces ateliers photographiques en forêt ont mené à plusieurs excursions sur site avec les élèves
                  afin de réaliser une exposition pérenne sur le parcours de la GTA (Grande Traversée de
                  l'Argonne). Ces interventions ont permis aux enfants d'expérimenter les différentes notions que
                  constituent la photographie mais aussi l'expérience du terrain, à savoir, quel comportement
                  adopter en forêt afin de ne pas avoir un impact négatif sur le vivant.`,
    images: [
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-1.jpeg",
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-2.jpeg",
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-3.jpeg",
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-4.jpeg",
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-5.jpeg",
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-6.jpeg",
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-7.jpeg",
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-8.jpeg",
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-9.jpeg",
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-10.jpeg",
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-11.jpeg",
      "/images/portfolio/projets_eac_mediation/projet-TER-ma-foret-argonne/projet-TER-ma-foret-argonne-12.jpeg",
    ],
  },
  {
    slug: "tetracorps",
    title: "Tétracorps",
    subtitle: "(Création par notre future Compagnie MAJ avec Julie Schmidt, Marieke Declerck et moi-même)",
    categories: ["SPECTACLE_VIVANT"],
    description: `
                  Spectacle créé en 2025-2026, dans le cadre du dispositif Premières scènes, soutenu par le Pôle musique et
                  danse de l'École Supérieure d'Art de Lorraine et de la ville de Metz, puis par l'association Art Misto dans le
                  cadre du Festival Mosaïque pour le tremplin chorégraphique. Aujourd’hui, ce spectacle est toujours en cours
                  de création et se jouera à Trèves en Allemagne le 21 avril 2027.
                  Tétracorps est un spectacle jeune public à huis clos, dans un appartement en deux dimensions,
                  dont l’univers est illustré par le décor en bois et en carton, en compagnie de trois personnages
                  dont les rôles évoluent au travers de trois pièces musicales et gestuelles : Chaconne Opus 107
                  n°30 de Karg-Ellert (1918), In Freundschaft de Karlheinz Stockhausen (1977) et un chant en
                  cours de création.
                  La conception s’est faite à trois et pour trois : Marieke DECLERCK à la flûte, au chant et à la
                  danse, Alicia CHARRIER, au chant et à la danse, Julie SCHMIDT, au chant et à la danse. La
                  scénographie, du fait d’être majoritairement en carton est adaptable à une majorité d’espace.
                  Elle requiert une surface idéale de 8 mètres de long pour 7 mètres de profondeur, ainsi qu’un
                  espace sec. Elle a été conçue et créée par moi-même.`,
    images: [
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-1.jpeg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-2.jpeg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-3.jpeg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-4.jpeg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-5.jpeg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-6.jpeg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-7.jpeg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-8.jpg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-9.jpg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-10.jpg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-11.jpg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-12.jpg",
      "/images/portfolio/spectacles_vivants/tetracorps/tetracorps-13.jpg",
    ],
  },
];

export const experiences: ExperienceSeed[] = [
  { kind: "EXPERIENCE", title: "L'Île aux pirates", structure: "Cie des Miracles", place: "Gorze", period: "Août 2023", role: "Cheffe accessoiriste et assistante scénographie" },
  { kind: "EXPERIENCE", title: "La Bohème", structure: "Opéra-Théâtre de Metz", period: "Septembre et octobre 2023", role: "Intermittente accessoiriste" },
  { kind: "EXPERIENCE", title: "Titanic", structure: "Opéra-Théâtre de Metz", period: "Octobre et novembre 2023", role: "Intermittente menuiserie" },
  { kind: "EXPERIENCE", title: "Aïda", structure: "Opéra-Théâtre de Metz", period: "Mai et juin 2025", role: "Intermittente accessoiriste" },
  { kind: "STAGE", title: "Songe d'une nuit d'été", structure: "Cie des Miracles", place: "Gorze", period: "Août 2022", role: "Accessoiriste et assistante scénographie" },
  { kind: "STAGE", title: "Devenir", structure: "Cie La Bande Passante", place: "Laval", period: "Novembre 2022", role: "Création et assistante scénographie" },
  { kind: "STAGE", title: "Rusalka", structure: "Opéra-Théâtre de Metz", period: "Mars et avril 2023", role: "Menuiserie" },
];