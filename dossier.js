// TOUT LE TEXTE DU DOSSIER SE MODIFIE ICI.
// Gardez les guillemets "..." et les virgules en fin de ligne.
//
// AJOUTER UNE PREUVE :
//   1. Copiez votre fichier (jpg, png, webp, mp4, webm) dans le dossier "preuves".
//   2. Copiez une ligne { ... }, de la liste "preuves" ci-dessous et changez "fichier".
//   Pour un clip Medal, collez son lien de partage https:// dans "fichier" et gardez type: "video" :
//   il se lit dans le dossier une fois le site en ligne (en double-clic : un bouton vers Medal). Les autres liens (YouTube, Streamable) ouvrent un nouvel onglet.

const DOSSIER = {
  operation: "Opération Égide",
  resume:
    "Descente de police ordonnée par le Gouvernement de Los Santos contre le gang Marabunta, après l'attaque au couteau d'un agent de sécurité du Gouvernement et la tentative de meurtre d'un second agent.",
  reference: "GLS-2026-0417",
  classification: "Confidentiel",
  date: "xx xx xx 2027, xxhxx",
  lieu: "Angle d'Innocence Blvd et d'El Rancho Blvd, Los Santos",
  service: "Los Santos Police Department",

  ordre: {
    emetteur: "Gouvernement de Los Santos, Secrétariat à la Sécurité",
    destinataire:
      "À l'attention du Capitaine Franklin Brooks, SASP Mission Row",
    date: "Dimanche 27 décembre 2026",
    texte: [
      "Le 22 décembre 2026, le gouverneur a reçu par SMS des menaces visant les agents du SASP. L'auteur leur interdit l'entrée de son quartier d'El Burro, prévient que ni leurs armes ni leur tenue ne les protégeront, et donne rendez-vous dans le quartier de la Marabunta (preuve P-06).",
      "Lors d'une visite officielle de la vice-gouverneure, des membres du gang Marabunta s'en sont pris à sa protection. Un agent de sécurité du Gouvernement a été poignardé. Un second agent a été visé par une tentative de meurtre.",
      "S'attaquer à des agents qui protègent une élue, c'est s'attaquer au Gouvernement lui-même. Ces actes ne resteront pas sans réponse.",
      "Le gang Marabunta, reconnaissable à ses couleurs bleues, est implanté à El Burro, à l'angle d'Innocence Boulevard et d'El Rancho Boulevard, au nord d'Amarillo Vista. En conséquence, le Gouvernement de Los Santos ordonne ce qui suit.",
      "Article 1 : Une descente de police est menée dans le secteur tenu par le gang Marabunta, à la date et à l'heure fixées par le présent dossier.",
      "Article 2 : Les unités engagées interpellent les auteurs des menaces et des deux attaques, leurs complices et toute personne qui s'oppose à l'opération par la force.",
      "Article 3 : Les lieux occupés par le gang sont perquisitionnés. Les armes, l'argent, les stupéfiants et tout élément lié aux attaques sont saisis et placés sous scellés.",
      "Article 4 : La force employée reste proportionnée à la menace. La sécurité des habitants du quartier passe avant toute interpellation.",
      "Article 5 : Toute personne interpellée est informée de ses droits, puis présentée à un procureur.",
      "Le présent ordre prend effet dès sa signature.",
    ],
    signataire: "Sixtine McKinley",
    fonction: "Vice Gouverneur de Los Santos",
  },

  faits: [
    {
      date: "Menaces par SMS",
      texte:
        "Le 22 décembre, le gouverneur reçoit des menaces contre les agents du SASP, liées au quartier de la Marabunta à El Burro.",
    },
    {
      date: "Visite officielle",
      texte:
        "La vice-gouverneure se déplace à Los Santos sous la protection des agents de sécurité du Gouvernement.",
    },
    {
      date: "Agent poignardé",
      texte:
        "Un agent de sécurité du Gouvernement est poignardé par le gang Marabunta.",
    },
    {
      date: "Tentative de meurtre",
      texte: "Le gang tente de tuer un second agent pendant la même visite.",
    },
    {
      date: "Territoire identifié",
      texte:
        "Le gang, aux couleurs bleues, est localisé à l'angle d'Innocence Blvd et d'El Rancho Blvd.",
    },
  ],

  // "vignette" est facultatif : c'est l'image montrée dans la liste pour une vidéo en ligne.
  preuves: [
    {
      numero: "P-01",
      type: "video",
      fichier: "https://medal.tv/games/gta-v/clips/1BYwh8BruwlaAjUOEQY",
      vignette: "preuves/clip-mara.jpg",
      titre: "Affrontement avec la Marabunta",
      date: "27 décembre 2026",
      source: "Enregistrement remis au Gouvernement",
      description:
        "Un groupe est rassemblé devant une maison du quartier. Des tirs éclatent et une personne reste à terre.",
    },
    {
      numero: "P-02",
      type: "video",
      fichier: "https://medal.tv/games/gta-v/clips/1BYyCqkE3f3ip7KXtib",
      vignette: "preuves/clip-tirs-1.jpg",
      titre: "Fusillade sur Prosperity Street, première partie",
      date: "27 décembre 2026",
      source: "Enregistrement remis au Gouvernement",
      description:
        "La personne qui filme se met à couvert et tire depuis le trottoir, avant d'être touchée.",
    },
    {
      numero: "P-03",
      type: "video",
      fichier: "https://medal.tv/games/gta-v/clips/1BYyJdaom17othHOvfq",
      vignette: "preuves/clip-tirs-2.jpg",
      titre: "Fusillade sur Prosperity Street, seconde partie",
      date: "27 décembre 2026",
      source: "Enregistrement remis au Gouvernement",
      description:
        "L'échange de tirs vu depuis des bennes. Une voiture violette passe pendant l'échange.",
    },
    {
      numero: "P-04",
      type: "photo",
      fichier: "preuves/tweet-photo.png",
      titre: "Message accompagné de la photo d'un homme à terre",
      date: "Relevé le 27 décembre 2026",
      source: "Compte @lameurte",
      description:
        "Le compte publie « Bonne nuit le gouvenement » avec la photo d'un homme en uniforme noir, étendu au sol.",
    },
    {
      numero: "P-05",
      type: "photo",
      fichier: "preuves/tweet-menace.png",
      titre: "Message adressé au Gouvernement",
      date: "Relevé le 27 décembre 2026",
      source: "Compte @lameurte",
      description:
        "L'auteur insulte le Gouvernement et affirme que son quartier a ses propres règles, dont l'interdiction d'y venir armé.",
    },
    {
      numero: "P-06",
      type: "photo",
      fichier: "preuves/sms-menace.png",
      titre: "Menaces par SMS contre les agents du SASP",
      date: "22 décembre 2026",
      source: "Messages reçus du numéro 459-188",
      description:
        "L'auteur demande au gouverneur de tenir les agents du SASP à l'écart de son quartier d'El Burro. Il prévient que ni leurs armes ni leur tenue ne les protégeront. Interrogé sur son identité, il donne rendez-vous à 21 h dans le quartier de la Marabunta.",
    },
  ],

  // "photo" est facultatif, par exemple photo: "preuves/varga.jpg"
  suspects: [
    {
      nom: "Rico Salvatore",
      alias: "",
      role: "Chef présumé du Gang",
      motif: "Tentative de meurtre sur agent du gouvernement",
      danger: "Élevé",
      photo: "preuves/rico-salvatore.webp",
    },
    {
      nom: "Lucia Salvatore",
      alias: "",
      role: "Femme de Rico Salvatore",
      motif: "Participe aux crimes de son concubin",
      danger: "Modéré",
      photo: "preuves/lucia-salvatore.webp",
    },
  ],

  deroule: [
    {
      heure: "xxhxx",
      titre: "Briefing",
      texte:
        "Rappel des ordres, des visages et des règles d'engagement au poste central.",
    },
    {
      heure: "xxhxx",
      titre: "Bouclage",
      texte:
        "Les patrouilles ferment Innocence Blvd et El Rancho Blvd autour du secteur.",
    },
    {
      heure: "xxhxx",
      titre: "Entrée",
      texte:
        "Annonce « Police ! », puis entrée dans les lieux tenus par le gang.",
    },
    {
      heure: "xxhxx",
      titre: "Interpellations",
      texte: "Les suspects sont menottés, informés de leurs droits et séparés.",
    },
    {
      heure: "xxhxx",
      titre: "Perquisition",
      texte:
        "Chaque pièce saisie est photographiée, numérotée et placée sous scellés.",
    },
  ],

  unites: [
    { nom: "SWAT", mission: "Entrée et sécurisation des lieux" },
    {
      nom: "Patrouilles LSPD",
      mission: "Bouclage d'Innocence Blvd et d'El Rancho Blvd",
    },
    { nom: "Division des enquêtes", mission: "Perquisition et scellés" },
    { nom: "Secours (EMS)", mission: "En attente hors du périmètre" },
  ],

  mention:
    "Document fictif créé pour un jeu de rôle. Personnes, faits et preuves sont inventés.",
};
