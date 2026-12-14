import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  X,
  Check,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Send,
  Loader2,
  HelpCircle,
  PenTool,
  Timer,
  RefreshCw,
  Key,
  Wifi,
  Share2,
  Download,
  Copy,
  ShieldCheck,
  Smartphone,
  Map,
  GraduationCap,
  Trash2,
  LayoutGrid
} from 'lucide-react';

// ============================================================================
// 1. RÉFÉRENTIEL RIGOREUX DES 10 NATURES (TERMINOLOGIE MODERNE)
// ============================================================================

// ============================================================================
// ConteMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// ConteMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// ConteMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// ConteMaître — Données lexique (morphologie lexicale)
// Même schémas que GrammaMaître. Contenu fidèle au cours de Marie Camara
// (ISFEC Bretagne) et aux fiches 16 et 41.
// ============================================================================
// ConteMaître — données : phonèmes et phonologie / système orthographique
// ============================================================================
// ConteMaître — données : le conte, genre et structure / auteurs et classe
// Renforcement court pour le partiel de français, savoir de référence disciplinaire.
// ============================================================================
// ConteMaître — données : le conte, genre et structure / auteurs et classe
// Renforcement court pour le partiel de français, savoir de référence disciplinaire.
// ============================================================================

const NATURES_SHEETS = [
  {
    "id": "conte_definition",
    "name": "Définir le conte",
    "shortName": "Définition",
    "category": "variable",
    "summary": "Récit bref, souvent d'origine orale, où le merveilleux est accepté sans explication.",
    "pitfalls": "Le conte n'est pas un récit réaliste : le merveilleux y est normal, personne ne s'en étonne.",
    "items": [
      {
        "title": "Récit bref",
        "desc": "Une histoire courte, une intrigue simple",
        "words": "un héros, une quête",
        "example": "Le Petit Poucet"
      },
      {
        "title": "Tradition orale",
        "desc": "Transmis de bouche à oreille avant d'être écrit",
        "words": "conteurs, collectage",
        "example": "Les Grimm collectent des contes oraux"
      },
      {
        "title": "Merveilleux",
        "desc": "Le surnaturel est accepté comme normal",
        "words": "fées, ogres, objets magiques",
        "example": "Une citrouille devient carrosse"
      },
      {
        "title": "Personnages typés",
        "desc": "Des figures reconnaissables, peu de psychologie",
        "words": "héros, méchant, adjuvant",
        "example": "La marâtre, le prince"
      }
    ],
    "cours": "Définition. Le conte est un récit bref, le plus souvent issu de la tradition orale, transmis de génération en génération avant d'être fixé par écrit. Il met en scène des personnages typés, facilement reconnaissables, dans une intrigue simple centrée sur une quête ou une épreuve. Sa brièveté le distingue du roman : tout y est resserré autour de l'action, sans longues descriptions ni analyse psychologique approfondie des personnages.\n\nLe merveilleux. Le trait le plus caractéristique du conte est l'acceptation du merveilleux. Fées, ogres, animaux qui parlent, objets magiques : le surnaturel y est normal, ni expliqué ni justifié, et les personnages ne s'en étonnent pas. C'est ce qui le sépare du récit fantastique, où le surnaturel fait irruption dans un monde réel et provoque le doute ou la peur. Dans le conte, le lecteur entre d'emblée dans un autre monde, avec ses propres règles.\n\nFormules et morale. Le conte s'ouvre et se ferme souvent par des formules rituelles : « Il était une fois » au début, « Ils vécurent heureux » à la fin. Ces formules signalent l'entrée et la sortie du monde du conte. Le récit porte fréquemment une morale, explicite chez Perrault qui ajoute des moralités en vers, ou implicite quand la fin heureuse récompense le héros et punit le méchant.\n\nÀ retenir. Conte : récit bref d'origine orale, merveilleux accepté sans explication, personnages typés, intrigue simple, formules d'ouverture et de clôture, morale explicite ou implicite."
  },
  {
    "id": "conte_distinctions",
    "name": "Conte et genres voisins",
    "shortName": "Distinctions",
    "category": "variable",
    "summary": "Fable, nouvelle, mythe, légende : des récits brefs à ne pas confondre avec le conte.",
    "pitfalls": "La fable a une morale explicite et des animaux ; le mythe explique le monde et le sacré.",
    "items": [
      {
        "title": "Fable",
        "desc": "Récit bref, souvent en vers, morale explicite",
        "words": "La Fontaine, animaux",
        "example": "Le Corbeau et le Renard"
      },
      {
        "title": "Nouvelle",
        "desc": "Récit bref réaliste, chute souvent marquante",
        "words": "un événement, une chute",
        "example": "Pas de merveilleux en général"
      },
      {
        "title": "Mythe",
        "desc": "Récit sacré qui explique l'origine du monde",
        "words": "dieux, héros fondateurs",
        "example": "Prométhée"
      },
      {
        "title": "Légende",
        "desc": "Récit lié à un lieu ou un personnage réel",
        "words": "ancrage local, déformation",
        "example": "Une légende de village"
      }
    ],
    "cours": "Des récits brefs voisins. Le conte se distingue d'abord de la fable : celle-ci est un récit bref, souvent en vers, mettant fréquemment en scène des animaux, et elle se termine par une morale explicite. La Fontaine en est le modèle. Le conte, lui, est en prose, plus développé qu'une fable, et sa morale peut rester implicite. La nouvelle est aussi un récit bref, mais réaliste : elle raconte un événement, souvent avec une chute marquante, sans merveilleux.\n\nMythe et légende. Le mythe est un récit sacré qui explique l'origine du monde, des dieux ou des phénomènes naturels, comme Prométhée apportant le feu aux hommes. Il a une dimension religieuse et fondatrice que le conte n'a pas. La légende, elle, s'ancre dans un lieu ou un personnage réel, dont l'histoire a été déformée et embellie par la transmission. Le conte, au contraire, ne prétend ni expliquer le monde ni raconter un fait réel : son temps et son lieu sont indéterminés.\n\nLes sous-genres du conte. On distingue le conte merveilleux ou conte de fées, avec fées et objets magiques ; le conte étiologique, dit conte du pourquoi, qui explique l'origine d'un phénomène, comme pourquoi le lapin a de grandes oreilles ; le conte randonnée, construit sur une répétition cumulative, comme Roule galette ; et le conte d'avertissement, qui met en garde contre un danger, comme Le Petit Chaperon rouge.\n\nÀ retenir. Fable : morale explicite, animaux. Nouvelle : bref et réaliste. Mythe : sacré et fondateur. Légende : ancrage réel déformé. Conte : merveilleux, temps et lieu indéterminés."
  },
  {
    "id": "conte_schema",
    "name": "Le schéma narratif",
    "shortName": "Schéma narratif",
    "category": "variable",
    "summary": "Cinq temps : situation initiale, élément perturbateur, péripéties, résolution, situation finale.",
    "pitfalls": "Ne confonds pas élément perturbateur, qui lance l'action, et résolution, qui la dénoue.",
    "items": [
      {
        "title": "Situation initiale",
        "desc": "Équilibre de départ, présentation",
        "words": "Il était une fois",
        "example": "Un bûcheron et ses enfants"
      },
      {
        "title": "Élément perturbateur",
        "desc": "Événement qui rompt l'équilibre",
        "words": "mais, un jour, soudain",
        "example": "La famine arrive"
      },
      {
        "title": "Péripéties",
        "desc": "Actions et épreuves du héros",
        "words": "rencontres, épreuves",
        "example": "Le Petit Poucet chez l'ogre"
      },
      {
        "title": "Résolution et finale",
        "desc": "Dénouement puis nouvel équilibre",
        "words": "grâce à, enfin",
        "example": "Retour à la maison, richesse"
      }
    ],
    "cours": "Cinq temps. Le schéma narratif décrit la structure de la plupart des contes en cinq temps. La situation initiale présente les personnages et un équilibre de départ, souvent à l'imparfait. L'élément perturbateur est l'événement qui rompt cet équilibre et lance l'action : une famine, une interdiction transgressée, un départ. Les péripéties forment le cœur du récit : le héros agit, rencontre des aides et des obstacles, traverse des épreuves. L'élément de résolution dénoue l'intrigue, par exemple grâce à un objet magique ou à la ruse du héros. La situation finale instaure un nouvel équilibre, le plus souvent heureux.\n\nUn exemple. Dans Le Petit Poucet, la situation initiale présente une famille pauvre de bûcheron. L'élément perturbateur est la famine qui pousse les parents à abandonner leurs enfants. Les péripéties enchaînent l'abandon, la maison de l'ogre, la fuite. La résolution vient de la ruse du Petit Poucet qui s'empare des bottes de sept lieues. La situation finale voit la famille réunie et enrichie.\n\nRepères de lecture. Les connecteurs aident à repérer les temps : « il était une fois » pour l'ouverture, « mais » ou « un jour » pour la perturbation, « alors » et « ensuite » pour les péripéties, « enfin » pour le dénouement. L'imparfait décrit le décor et les habitudes, le passé simple fait avancer les actions. C'est un outil central pour enseigner la compréhension du récit à l'école primaire.\n\nÀ retenir. Situation initiale, élément perturbateur, péripéties, élément de résolution, situation finale : cinq temps, un équilibre rompu puis rétabli."
  },
  {
    "id": "conte_actantiel",
    "name": "Schéma actantiel et Propp",
    "shortName": "Actantiel, Propp",
    "category": "variable",
    "summary": "Greimas : six actants. Propp : trente et une fonctions et sept sphères d'action.",
    "pitfalls": "Adjuvant aide le sujet, opposant le gêne : ne les inverse pas.",
    "items": [
      {
        "title": "Sujet et objet",
        "desc": "Le héros cherche quelque chose",
        "words": "quête",
        "example": "Le prince cherche la princesse"
      },
      {
        "title": "Destinateur, destinataire",
        "desc": "Qui envoie, qui bénéficie",
        "words": "mission, récompense",
        "example": "Le roi envoie, le royaume profite"
      },
      {
        "title": "Adjuvant, opposant",
        "desc": "Qui aide, qui fait obstacle",
        "words": "fée contre marâtre",
        "example": "La bonne fée aide Cendrillon"
      },
      {
        "title": "Propp",
        "desc": "Morphologie du conte, 1928",
        "words": "31 fonctions, 7 sphères",
        "example": "Héros, donateur, agresseur"
      }
    ],
    "cours": "Le schéma actantiel. Algirdas Julien Greimas propose de décrire tout récit par six actants, c'est-à-dire six rôles, qu'un même personnage peut cumuler. Le sujet est le héros qui poursuit un objet, ce qu'il cherche ou veut obtenir. Le destinateur est celui qui envoie le sujet en mission ou lui donne une raison d'agir ; le destinataire est celui qui bénéficie de la quête accomplie. L'adjuvant aide le sujet, l'opposant lui fait obstacle. Dans Cendrillon, le sujet cherche à aller au bal, la bonne fée est l'adjuvant, la marâtre et les sœurs sont les opposants.\n\nPropp et les fonctions. Le folkloriste russe Vladimir Propp, dans Morphologie du conte en 1928, étudie les contes merveilleux russes et y repère trente et une fonctions, c'est-à-dire des actions récurrentes comme l'interdiction, la transgression, le départ, l'épreuve, la réception d'un objet magique, le combat, la victoire et le mariage. Ces fonctions se succèdent dans un ordre globalement constant, même si toutes ne sont pas présentes dans chaque conte.\n\nLes sept sphères d'action. Propp regroupe aussi les personnages en sept sphères d'action : l'agresseur, le donateur qui remet l'objet magique, l'auxiliaire, la princesse ou le personnage recherché, le mandateur qui envoie le héros, le héros lui-même, et le faux héros qui usurpe ses mérites. Ces deux modèles montrent que les contes, sous leur diversité, partagent une structure profonde commune.\n\nÀ retenir. Greimas : sujet, objet, destinateur, destinataire, adjuvant, opposant. Propp, 1928 : 31 fonctions, 7 sphères d'action."
  },
  {
    "id": "conte_personnages",
    "name": "Personnages et motifs",
    "shortName": "Personnages",
    "category": "invariable",
    "summary": "Héros, adjuvant, opposant, donateur, objets magiques, épreuves, répétition par trois.",
    "pitfalls": "Le donateur remet l'objet magique après une épreuve : ce n'est pas toujours l'adjuvant.",
    "items": [
      {
        "title": "Héros",
        "desc": "Souvent humble, rusé ou courageux",
        "words": "cadet, orphelin, petit",
        "example": "Le Petit Poucet, Cendrillon"
      },
      {
        "title": "Donateur",
        "desc": "Remet l'objet magique après épreuve",
        "words": "vieille femme, fée",
        "example": "La bonne fée de Cendrillon"
      },
      {
        "title": "Objets magiques",
        "desc": "Aident le héros à réussir",
        "words": "bottes de sept lieues",
        "example": "Baguette, pantoufle de verre"
      },
      {
        "title": "Répétition par trois",
        "desc": "Trois épreuves, trois frères, trois essais",
        "words": "rythme oral",
        "example": "Les trois petits cochons"
      }
    ],
    "cours": "Des personnages types. Les personnages du conte sont typés : on les reconnaît à leur fonction plutôt qu'à leur psychologie. Le héros est souvent humble, cadet, orphelin ou petit, et il triomphe par la ruse ou le courage plus que par la force, comme le Petit Poucet. L'opposant concentre le mal : ogre, marâtre, loup, sorcière. L'adjuvant aide le héros, et le donateur, souvent une vieille femme ou une fée rencontrée en chemin, lui remet un objet magique après l'avoir éprouvé, par exemple en testant sa politesse ou sa générosité.\n\nObjets magiques et épreuves. Bottes de sept lieues, baguette, pantoufle de verre, haricots magiques : les objets magiques compensent la faiblesse du héros et permettent la résolution. Les épreuves jalonnent son parcours et prouvent sa valeur avant la récompense. Elles suivent souvent la répétition par trois, motif hérité de l'oralité : trois frères, trois maisons, trois essais, le troisième étant le bon. Cette répétition crée un rythme, aide la mémorisation et prépare l'attente de l'auditeur.\n\nTemps, lieu et langue. Le conte se déroule dans un temps et un lieu indéterminés : « il était une fois », un royaume lointain, une forêt. L'imparfait pose le décor et les habitudes, le passé simple enchaîne les actions. Les formules d'ouverture et de clôture encadrent le récit et signalent qu'on entre dans un monde où le merveilleux est la règle.\n\nÀ retenir. Héros humble et rusé, opposant, adjuvant, donateur, objet magique, épreuves, répétition par trois, temps et lieu indéterminés."
  },
  {
    "id": "conte_versions",
    "name": "Versions et réécritures",
    "shortName": "Versions",
    "category": "invariable",
    "summary": "Un même conte existe en plusieurs versions : Perrault et Grimm ne racontent pas la même fin.",
    "pitfalls": "Chez Perrault, le Chaperon rouge meurt ; chez Grimm, le chasseur la sauve.",
    "items": [
      {
        "title": "Perrault, 1697",
        "desc": "Fin tragique, moralité en vers",
        "words": "Le Petit Chaperon rouge mangé",
        "example": "Mise en garde aux jeunes filles"
      },
      {
        "title": "Grimm, 1812",
        "desc": "Sauvetage par le chasseur",
        "words": "Le loup éventré, grand-mère sauvée",
        "example": "Fin heureuse"
      },
      {
        "title": "Transmission orale",
        "desc": "Chaque conteur adapte le récit",
        "words": "variantes régionales",
        "example": "Pas de version unique"
      },
      {
        "title": "Réécritures",
        "desc": "Détournements et parodies modernes",
        "words": "inversions, humour",
        "example": "Le loup devient gentil"
      }
    ],
    "cours": "Pas de version unique. Parce que le conte vient de la tradition orale, il n'existe pas en une version unique et définitive : chaque conteur, chaque région, chaque époque l'adapte. Quand les auteurs le fixent par écrit, ils choisissent, édulcorent ou accentuent certains traits selon leur public. Comparer les versions est donc un travail littéraire à part entière, très fécond en classe.\n\nLe Petit Chaperon rouge. Charles Perrault publie sa version en 1697 : le loup mange la grand-mère puis la fillette, et le conte se termine sur cette fin tragique, suivie d'une moralité en vers qui met en garde les jeunes filles contre les « loups doucereux ». Plus d'un siècle plus tard, les frères Grimm donnent une autre fin : un chasseur éventre le loup endormi, en sort vivantes la grand-mère et l'enfant, et le loup meurt. Le même récit devient un conte d'avertissement à fin heureuse, plus adapté à un jeune public.\n\nRéécritures et détournements. La littérature de jeunesse contemporaine multiplie les réécritures : inversion des rôles, loup gentil, princesse qui se sauve seule, parodie des formules. Ces détournements ne fonctionnent que si le lecteur connaît le conte d'origine : ils supposent une culture commune, ce qui justifie de faire connaître les versions de référence aux élèves. Ils permettent aussi d'interroger les stéréotypes, notamment sur les rôles des filles et des garçons.\n\nÀ retenir. Un conte, plusieurs versions. Perrault 1697 : fin tragique et moralité. Grimm : sauvetage par le chasseur. Les détournements supposent la connaissance de l'original."
  }
];

const CLASSIC_PITFALLS_MEMO = [
  {
    "word": "conte / fable",
    "caseA": "Conte : prose, merveilleux, morale souvent implicite",
    "caseB": "Fable : souvent en vers, animaux, morale explicite"
  },
  {
    "word": "conte / nouvelle",
    "caseA": "Conte : merveilleux accepté, temps indéterminé",
    "caseB": "Nouvelle : récit bref réaliste, chute marquante"
  },
  {
    "word": "conte / mythe",
    "caseA": "Conte : divertir et transmettre, pas de sacré",
    "caseB": "Mythe : récit sacré, origine du monde"
  },
  {
    "word": "conte / légende",
    "caseA": "Conte : lieu et temps indéterminés",
    "caseB": "Légende : lieu ou personnage réel déformé"
  },
  {
    "word": "adjuvant / opposant",
    "caseA": "Adjuvant : aide le sujet",
    "caseB": "Opposant : fait obstacle au sujet"
  },
  {
    "word": "donateur / adjuvant",
    "caseA": "Donateur : remet l'objet magique après épreuve",
    "caseB": "Adjuvant : aide le héros dans sa quête"
  },
  {
    "word": "perturbateur / résolution",
    "caseA": "Élément perturbateur : rompt l'équilibre, lance l'action",
    "caseB": "Résolution : dénoue l'intrigue"
  },
  {
    "word": "Perrault / Grimm",
    "caseA": "Perrault 1697 : Chaperon rouge mangé, moralité",
    "caseB": "Grimm 1812 : chasseur, sauvetage, fin heureuse"
  }
];

const STEPS_DATA = [
  {
    "id": 1,
    "title": "Définir le conte",
    "subtitle": "Récit bref, oral, merveilleux",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Ce qu'est un conte",
        "body": "Un conte, c'est une histoire courte où le merveilleux est normal.\n\n• Récit bref : une intrigue simple, centrée sur l'action.\n• Origine orale : transmis de bouche à oreille avant d'être écrit.\n• Merveilleux accepté : fées, ogres, objets magiques.\n• Personne ne s'en étonne, rien n'est expliqué.\n• Personnages typés : le héros, le méchant, l'adjuvant.\n• On les reconnaît tout de suite, avec peu de psychologie.\n• Formules rituelles : « Il était une fois » pour ouvrir,\n« Ils vécurent heureux » pour fermer.\n• Morale explicite, comme chez Perrault,\nou implicite dans la fin heureuse.\n\nÀ retenir : bref, oral, merveilleux accepté, personnages typés.",
        "tip": "Bref, oral, merveilleux, typé : les quatre mots du conte."
      },
      {
        "type": "qcm",
        "natureId": "conte_definition",
        "prompt": "Le conte est d'abord un récit...",
        "options": [
          "Long et réaliste",
          "Bref, souvent d'origine orale",
          "Toujours en vers"
        ],
        "answer": 1,
        "hint": "Pense à sa transmission.",
        "explanationRight": "Exact ! Bref et d'origine orale, transmis avant d'être écrit.",
        "explanationWrong": "Long et réaliste, c'est le roman ; en vers, c'est plutôt la fable.",
        "testTip": "Conte : bref et oral."
      },
      {
        "type": "qcm",
        "natureId": "conte_definition",
        "prompt": "Dans un conte, le merveilleux est...",
        "options": [
          "Expliqué scientifiquement",
          "Accepté sans étonnement",
          "Toujours effrayant"
        ],
        "answer": 1,
        "hint": "Une citrouille devient carrosse.",
        "explanationRight": "Exact ! Personne ne s'étonne du surnaturel dans un conte.",
        "explanationWrong": "Expliqué ou effrayant, ce serait un autre genre. Ici, le merveilleux est normal.",
        "testTip": "Merveilleux = normal."
      },
      {
        "type": "clickword",
        "natureId": "conte_definition",
        "prompt": "Clique sur la formule d'ouverture du conte :",
        "tokens": [
          "Un jour de pluie",
          "Il était une fois",
          "Chère grand-mère",
          "Fin"
        ],
        "correctIndex": 1,
        "hint": "Elle ouvre la porte du conte.",
        "explanationRight": "Bien vu ! « Il était une fois » signale l'entrée dans le conte.",
        "explanationWrong": "La formule rituelle d'ouverture, c'est « Il était une fois ».",
        "testTip": "Il était une fois."
      },
      {
        "type": "duel",
        "natureId": "conte_definition",
        "word": "merveilleux",
        "sentenceA": "La citrouille devient un carrosse, Cendrillon monte dedans.",
        "sentenceB": "Une citrouille pousse lentement dans le potager tout l'été.",
        "prompt": "Dans quelle phrase le merveilleux est-il accepté sans étonnement ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Surnaturel normal, sans explication.",
        "explanationRight": "Exact ! Phrase A : la transformation magique est normale dans le conte.",
        "explanationWrong": "Phrase B est réaliste. Le merveilleux accepté est en phrase A.",
        "testTip": "Merveilleux accepté."
      },
      {
        "type": "axes",
        "natureId": "conte_definition",
        "sentence": "Un conte de fées classique.",
        "prompt": "Pour chaque trait, est-il typique du conte ?",
        "axes": [
          {
            "label": "Longues analyses psychologiques",
            "options": [
              "Typique",
              "Non typique"
            ],
            "answer": 1
          },
          {
            "label": "Objets magiques",
            "options": [
              "Typique",
              "Non typique"
            ],
            "answer": 0
          },
          {
            "label": "Personnages typés",
            "options": [
              "Typique",
              "Non typique"
            ],
            "answer": 0
          }
        ],
        "hint": "Bref et resserré sur l'action.",
        "explanationRight": "Parfait ! Personnages typés et objets magiques, pas d'analyse psychologique.",
        "explanationWrong": "Le conte est bref : personnages typés, objets magiques, peu de psychologie.",
        "testTip": "Typé, bref, magique."
      },
      {
        "type": "qcm",
        "natureId": "conte_definition",
        "prompt": "Les personnages du conte sont surtout...",
        "options": [
          "Complexes et ambigus",
          "Typés et reconnaissables",
          "Toujours des animaux"
        ],
        "answer": 1,
        "hint": "Héros, méchant, adjuvant.",
        "explanationRight": "Exact ! Des figures typées, reconnaissables à leur fonction.",
        "explanationWrong": "Complexes, c'est le roman ; animaux, c'est la fable. Ici, personnages typés.",
        "testTip": "Personnages typés."
      },
      {
        "type": "ardoise",
        "natureId": "conte_definition",
        "title": "Exercice sur ardoise — Définir le conte",
        "prompt": "Sur ton ardoise, définis le conte de mémoire, en 4 points : 1) sa forme et son origine ; 2) la place du merveilleux ; 3) ses personnages et son intrigue ; 4) ses formules et sa morale.",
        "checklist": [
          "1. Récit bref, souvent d'origine orale",
          "2. Merveilleux accepté sans explication, personne ne s'en étonne",
          "3. Personnages typés (héros, méchant, adjuvant), intrigue simple",
          "4. Formules d'ouverture et de clôture, morale explicite ou implicite"
        ],
        "tip": "Quatre points, dans l'ordre du mémo : forme, merveilleux, personnages, formules."
      }
    ]
  },
  {
    "id": 2,
    "title": "Conte et genres voisins",
    "subtitle": "Fable, nouvelle, mythe, légende",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Conte et genres voisins : ne pas confondre",
        "body": "Chaque genre voisin a un trait qui le sépare du conte.\n\n• Fable : récit bref, souvent en vers, avec des animaux.\n• Sa morale est explicite. Exemple : La Fontaine.\n• Nouvelle : récit bref et réaliste, un seul événement,\nsouvent une chute à la fin.\n• Mythe : récit sacré, origine du monde et des dieux.\nExemple : Prométhée.\n• Légende : un lieu ou un personnage réel,\ndont l'histoire est déformée par la transmission.\n\nLes sous-genres du conte, eux :\n• Merveilleux, ou conte de fées.\n• Étiologique, ou conte du pourquoi : il explique une origine.\n• Randonnée : répétition cumulative, les éléments s'accumulent.\n• Avertissement : il met en garde contre un danger.\n\nÀ retenir : fable = morale, nouvelle = réaliste, mythe = sacré, légende = ancrée dans le réel.",
        "tip": "Fable morale, nouvelle réaliste, mythe sacré, légende ancrée."
      },
      {
        "type": "qcm",
        "natureId": "conte_distinctions",
        "prompt": "La fable se distingue du conte par...",
        "options": [
          "Sa morale explicite, souvent en vers",
          "Son merveilleux",
          "Sa longueur"
        ],
        "answer": 0,
        "hint": "Pense à La Fontaine.",
        "explanationRight": "Exact ! Fable : morale explicite, souvent en vers, animaux.",
        "explanationWrong": "Le merveilleux, c'est le conte. La fable a une morale explicite.",
        "testTip": "Fable = morale explicite."
      },
      {
        "type": "qcm",
        "natureId": "conte_distinctions",
        "prompt": "Un récit sacré qui explique l'origine du monde est...",
        "options": [
          "Une légende",
          "Un mythe",
          "Une nouvelle"
        ],
        "answer": 1,
        "hint": "Prométhée, les dieux.",
        "explanationRight": "Exact ! Le mythe est sacré et fondateur.",
        "explanationWrong": "Légende : ancrage réel. Nouvelle : réaliste. Origine du monde : mythe.",
        "testTip": "Mythe = sacré, origine."
      },
      {
        "type": "clickword",
        "natureId": "conte_distinctions",
        "prompt": "Clique sur le conte étiologique, dit conte du pourquoi :",
        "tokens": [
          "Pourquoi le lapin a de grandes oreilles",
          "Le Petit Poucet",
          "Cendrillon",
          "Barbe bleue"
        ],
        "correctIndex": 0,
        "hint": "Il explique une origine.",
        "explanationRight": "Bien vu ! Il explique l'origine d'un phénomène.",
        "explanationWrong": "Le conte du pourquoi explique une origine : ici, les oreilles du lapin.",
        "testTip": "Étiologique = pourquoi."
      },
      {
        "type": "duel",
        "natureId": "conte_distinctions",
        "word": "genre",
        "sentenceA": "Le Corbeau et le Renard se termine par une morale en vers.",
        "sentenceB": "Il était une fois une princesse endormie dans un château.",
        "prompt": "Dans quelle phrase s'agit-il d'une fable ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Animaux, vers, morale.",
        "explanationRight": "Exact ! Phrase A : animaux et morale explicite, c'est la fable.",
        "explanationWrong": "Phrase B est un conte merveilleux. La fable est en phrase A.",
        "testTip": "Fable : morale explicite."
      },
      {
        "type": "axes",
        "natureId": "conte_distinctions",
        "sentence": "Quatre récits brefs.",
        "prompt": "Pour chaque récit, de quel genre s'agit-il ?",
        "axes": [
          {
            "label": "Prométhée apporte le feu aux hommes",
            "options": [
              "Conte randonnée",
              "Mythe"
            ],
            "answer": 1
          },
          {
            "label": "Le Petit Chaperon rouge met en garde",
            "options": [
              "Conte d'avertissement",
              "Nouvelle réaliste"
            ],
            "answer": 0
          },
          {
            "label": "Roule galette, répétition cumulative",
            "options": [
              "Conte randonnée",
              "Mythe"
            ],
            "answer": 0
          }
        ],
        "hint": "Répétition, sacré, mise en garde.",
        "explanationRight": "Parfait ! Randonnée, mythe, avertissement.",
        "explanationWrong": "Roule galette : randonnée. Prométhée : mythe. Chaperon rouge : avertissement.",
        "testTip": "Randonnée, mythe, avertissement."
      },
      {
        "type": "qcm",
        "natureId": "conte_distinctions",
        "prompt": "La légende se distingue du conte parce qu'elle...",
        "options": [
          "Est toujours en vers",
          "S'ancre dans un lieu ou un personnage réel",
          "N'a pas de personnages"
        ],
        "answer": 1,
        "hint": "Ancrage réel déformé.",
        "explanationRight": "Exact ! La légende part d'un lieu ou d'un personnage réel, déformé par la transmission.",
        "explanationWrong": "En vers, c'est la fable. La légende s'ancre dans le réel.",
        "testTip": "Légende = ancrage réel."
      },
      {
        "type": "ardoise",
        "natureId": "conte_distinctions",
        "title": "Exercice sur ardoise — Genres voisins",
        "prompt": "Sur ton ardoise, écris de mémoire, en 4 points, le trait qui distingue chaque genre du conte : 1) la fable ; 2) la nouvelle ; 3) le mythe ; 4) la légende. Un trait par genre, pas davantage.",
        "checklist": [
          "1. Fable : morale explicite, souvent en vers, animaux (La Fontaine)",
          "2. Nouvelle : récit bref et réaliste, souvent une chute",
          "3. Mythe : récit sacré, origine du monde et des dieux",
          "4. Légende : lieu ou personnage réel, histoire déformée par la transmission"
        ],
        "tip": "Un seul trait distinctif par genre : morale, réaliste, sacré, réel déformé."
      }
    ]
  },
  {
    "id": 3,
    "title": "Le schéma narratif",
    "subtitle": "Cinq temps, un équilibre rompu puis rétabli",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "Les cinq temps du schéma narratif",
        "body": "Un conte avance en cinq temps, toujours dans le même ordre.\n\n• 1. Situation initiale : l'équilibre de départ.\nOn présente les personnages, souvent à l'imparfait.\n• 2. Élément perturbateur : un événement rompt l'équilibre.\nC'est lui qui lance l'action.\n• 3. Péripéties : les actions, rencontres et épreuves du héros.\n• 4. Élément de résolution : ce qui dénoue l'intrigue,\npar exemple une ruse ou un objet magique.\n• 5. Situation finale : un nouvel équilibre,\nle plus souvent heureux.\n\n• Mots-repères : « il était une fois », « mais, un jour »,\n« alors », « enfin ».\n\nÀ retenir : initiale, perturbateur, péripéties, résolution, finale.",
        "tip": "Initiale, perturbateur, péripéties, résolution, finale."
      },
      {
        "type": "qcm",
        "natureId": "conte_schema",
        "prompt": "L'élément perturbateur sert à...",
        "options": [
          "Présenter le décor",
          "Rompre l'équilibre et lancer l'action",
          "Conclure le récit"
        ],
        "answer": 1,
        "hint": "Mais, un jour, soudain.",
        "explanationRight": "Exact ! Il rompt l'équilibre initial et lance l'action.",
        "explanationWrong": "Présenter, c'est la situation initiale ; conclure, la finale. Le perturbateur lance l'action.",
        "testTip": "Perturbateur = rupture."
      },
      {
        "type": "qcm",
        "natureId": "conte_schema",
        "prompt": "Dans Le Petit Poucet, la famine qui pousse à abandonner les enfants est...",
        "options": [
          "La situation finale",
          "L'élément perturbateur",
          "La résolution"
        ],
        "answer": 1,
        "hint": "Elle lance toute l'action.",
        "explanationRight": "Exact ! La famine rompt l'équilibre et lance le récit.",
        "explanationWrong": "La résolution, c'est la ruse des bottes de sept lieues. La famine est le perturbateur.",
        "testTip": "Famine = perturbateur."
      },
      {
        "type": "clickword",
        "natureId": "conte_schema",
        "prompt": "Clique sur l'élément de résolution du Petit Poucet :",
        "tokens": [
          "La famine",
          "La maison de l'ogre",
          "Les bottes de sept lieues volées à l'ogre",
          "La forêt"
        ],
        "correctIndex": 2,
        "hint": "Ce qui dénoue l'intrigue.",
        "explanationRight": "Bien vu ! La ruse des bottes dénoue l'intrigue.",
        "explanationWrong": "Famine : perturbateur. Maison de l'ogre : péripétie. Bottes : résolution.",
        "testTip": "Résolution = dénouement."
      },
      {
        "type": "duel",
        "natureId": "conte_schema",
        "word": "temps du récit",
        "sentenceA": "Il était une fois un bûcheron qui vivait avec ses enfants.",
        "sentenceB": "Grâce aux bottes, la famille retrouva enfin la richesse.",
        "prompt": "Dans quelle phrase est-on dans la situation initiale ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Équilibre de départ, imparfait.",
        "explanationRight": "Exact ! Phrase A : présentation et équilibre de départ.",
        "explanationWrong": "Phrase B est la situation finale. L'initiale est en phrase A.",
        "testTip": "Initiale = équilibre de départ."
      },
      {
        "type": "axes",
        "natureId": "conte_schema",
        "sentence": "Le Petit Poucet.",
        "prompt": "Pour chaque moment, quel temps du schéma narratif ?",
        "axes": [
          {
            "label": "La nuit chez l'ogre",
            "options": [
              "Situation initiale",
              "Péripéties"
            ],
            "answer": 1
          },
          {
            "label": "La famille réunie et enrichie",
            "options": [
              "Situation finale",
              "Élément perturbateur"
            ],
            "answer": 0
          },
          {
            "label": "La famille pauvre du bûcheron",
            "options": [
              "Situation initiale",
              "Péripéties"
            ],
            "answer": 0
          }
        ],
        "hint": "Départ, épreuves, nouvel équilibre.",
        "explanationRight": "Parfait ! Initiale, péripéties, finale.",
        "explanationWrong": "Famille pauvre : initiale. Ogre : péripéties. Famille enrichie : finale.",
        "testTip": "Cinq temps en ordre."
      },
      {
        "type": "qcm",
        "natureId": "conte_schema",
        "prompt": "Combien de temps compte le schéma narratif ?",
        "options": [
          "Trois",
          "Cinq",
          "Sept"
        ],
        "answer": 1,
        "hint": "Initiale à finale.",
        "explanationRight": "Exact ! Cinq temps, de la situation initiale à la finale.",
        "explanationWrong": "Sept, ce sont les sphères de Propp. Le schéma narratif a cinq temps.",
        "testTip": "Schéma narratif : cinq."
      },
      {
        "type": "ardoise",
        "natureId": "conte_schema",
        "title": "Exercice sur ardoise — Schéma narratif d'un conte",
        "prompt": "Sur ton ardoise : 1) écris de mémoire les trois premiers temps du schéma narratif, dans l'ordre ; 2) écris les deux derniers temps, dans l'ordre ; 3) choisis un conte que tu connais et donne un élément précis pour chacun des cinq temps.",
        "checklist": [
          "1. Situation initiale, élément perturbateur, péripéties (dans cet ordre)",
          "2. Élément de résolution, situation finale (dans cet ordre)",
          "3. Un élément précis par temps, dans le conte choisi"
        ],
        "tip": "D'abord les cinq temps dans l'ordre, ensuite un exemple par temps, dans un seul conte."
      }
    ]
  },
  {
    "id": 4,
    "title": "Actants et fonctions",
    "subtitle": "Greimas et Propp",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Greimas et Propp : qui fait quoi ?",
        "body": "Deux outils pour analyser un conte : les rôles (Greimas) et les actions (Propp).\n\nLe schéma actantiel de Greimas compte six actants :\n• Le sujet cherche un objet.\n• Le destinateur envoie le sujet ; le destinataire en bénéficie.\n• L'adjuvant aide le sujet ; l'opposant lui fait obstacle.\n• Exemple, Cendrillon : sujet = Cendrillon,\nadjuvant = la bonne fée, opposants = la marâtre et les sœurs.\n\nVladimir Propp, Morphologie du conte (1928) :\n• Il repère 31 fonctions : des actions qui reviennent\nd'un conte à l'autre.\n• Exemples : interdiction, transgression, épreuve,\nobjet magique, victoire.\n• Il repère aussi 7 sphères d'action : agresseur, donateur,\nauxiliaire, princesse recherchée, mandateur, héros, faux héros.\n\nÀ retenir : Greimas = 6 actants, Propp (1928) = 31 fonctions et 7 sphères.",
        "tip": "Greimas six actants, Propp 31 fonctions, 7 sphères."
      },
      {
        "type": "qcm",
        "natureId": "conte_actantiel",
        "prompt": "Dans le schéma actantiel, l'adjuvant est celui qui...",
        "options": [
          "Fait obstacle au sujet",
          "Aide le sujet",
          "Envoie le sujet en mission"
        ],
        "answer": 1,
        "hint": "Adjuvant, comme aider.",
        "explanationRight": "Exact ! L'adjuvant aide le sujet ; l'opposant le gêne.",
        "explanationWrong": "Obstacle : opposant. Envoie : destinateur. Aide : adjuvant.",
        "testTip": "Adjuvant = aide."
      },
      {
        "type": "qcm",
        "natureId": "conte_actantiel",
        "prompt": "Propp a repéré dans les contes merveilleux...",
        "options": [
          "Cinq temps",
          "Trente et une fonctions",
          "Six actants"
        ],
        "answer": 1,
        "hint": "Morphologie du conte, 1928.",
        "explanationRight": "Exact ! 31 fonctions et 7 sphères d'action.",
        "explanationWrong": "Cinq temps : schéma narratif. Six actants : Greimas. Propp : 31 fonctions.",
        "testTip": "Propp : 31 fonctions."
      },
      {
        "type": "clickword",
        "natureId": "conte_actantiel",
        "prompt": "Clique sur l'opposant de Cendrillon :",
        "tokens": [
          "La bonne fée",
          "La marâtre",
          "Le prince",
          "La pantoufle de verre"
        ],
        "correctIndex": 1,
        "hint": "Qui lui fait obstacle ?",
        "explanationRight": "Bien vu ! La marâtre fait obstacle à Cendrillon.",
        "explanationWrong": "La bonne fée aide, c'est l'adjuvant. L'opposant est la marâtre.",
        "testTip": "Opposant = obstacle."
      },
      {
        "type": "duel",
        "natureId": "conte_actantiel",
        "word": "actant",
        "sentenceA": "La bonne fée transforme la citrouille en carrosse pour Cendrillon.",
        "sentenceB": "La marâtre enferme Cendrillon et l'empêche d'aller au bal.",
        "prompt": "Dans quelle phrase trouve-t-on l'adjuvant ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Qui aide le sujet ?",
        "explanationRight": "Exact ! Phrase A : la fée aide Cendrillon, adjuvant.",
        "explanationWrong": "Phrase B : la marâtre est l'opposant. L'adjuvant est en phrase A.",
        "testTip": "Adjuvant aide, opposant gêne."
      },
      {
        "type": "axes",
        "natureId": "conte_actantiel",
        "sentence": "Cendrillon.",
        "prompt": "Pour chaque personnage, quel actant ?",
        "axes": [
          {
            "label": "La marâtre",
            "options": [
              "Adjuvant",
              "Opposant"
            ],
            "answer": 1
          },
          {
            "label": "La bonne fée",
            "options": [
              "Adjuvant",
              "Destinataire"
            ],
            "answer": 0
          },
          {
            "label": "Cendrillon",
            "options": [
              "Sujet",
              "Opposant"
            ],
            "answer": 0
          }
        ],
        "hint": "Héroïne, obstacle, aide.",
        "explanationRight": "Parfait ! Sujet, opposant, adjuvant.",
        "explanationWrong": "Cendrillon : sujet. Marâtre : opposant. Bonne fée : adjuvant.",
        "testTip": "Sujet, opposant, adjuvant."
      },
      {
        "type": "qcm",
        "natureId": "conte_actantiel",
        "prompt": "Morphologie du conte de Propp date de...",
        "options": [
          "1697",
          "1812",
          "1928"
        ],
        "answer": 2,
        "hint": "XXe siècle, folkloriste russe.",
        "explanationRight": "Exact ! 1928, étude des contes merveilleux russes.",
        "explanationWrong": "1697 : Perrault. 1812 : Grimm. Propp : 1928.",
        "testTip": "Propp, 1928."
      },
      {
        "type": "ardoise",
        "natureId": "conte_actantiel",
        "title": "Exercice sur ardoise — Actants et Propp",
        "prompt": "Sur ton ardoise, en 3 points : 1) écris de mémoire les six actants de Greimas ; 2) donne l'auteur, le titre et la date de l'ouvrage de Propp ; 3) écris les deux nombres qu'il a repérés dans les contes.",
        "checklist": [
          "1. Les six actants : sujet, objet, destinateur, destinataire, adjuvant, opposant",
          "2. Vladimir Propp, Morphologie du conte, 1928",
          "3. 31 fonctions et 7 sphères d'action"
        ],
        "tip": "Greimas = les rôles (6 actants) ; Propp = les actions (31 fonctions, 7 sphères)."
      }
    ]
  },
  {
    "id": 5,
    "title": "Personnages, motifs, versions",
    "subtitle": "Types, épreuves, répétition par trois",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Personnages, motifs et versions",
        "body": "Les mêmes personnages et motifs reviennent d'un conte à l'autre,\nmais chaque version raconte l'histoire à sa façon.\n\n• Le héros est souvent humble, cadet ou petit.\n• Il triomphe par la ruse ou le courage, pas par la force.\n• Le donateur remet l'objet magique, après une épreuve.\n• L'opposant fait obstacle : ogre, marâtre, loup.\n• Répétition par trois : trois frères, trois épreuves,\net le troisième est le bon. C'est le rythme de l'oralité.\n• Temps et lieu indéterminés : on ne sait ni où, ni quand.\n• Imparfait pour le décor, passé simple pour l'action.\n\n• Il n'y a pas de version unique d'un conte.\n• Perrault (1697) : le Chaperon rouge est mangé, puis une moralité.\n• Grimm : le chasseur intervient et sauve la fillette.\n\nÀ retenir : héros rusé, objet magique, répétition par trois, versions multiples.",
        "tip": "Héros rusé, objet magique, par trois, versions multiples."
      },
      {
        "type": "qcm",
        "natureId": "conte_personnages",
        "prompt": "Le héros de conte triomphe le plus souvent par...",
        "options": [
          "La force brute",
          "La ruse ou le courage",
          "La richesse"
        ],
        "answer": 1,
        "hint": "Le Petit Poucet face à l'ogre.",
        "explanationRight": "Exact ! Petit et humble, il gagne par la ruse ou le courage.",
        "explanationWrong": "Force et richesse sont du côté de l'opposant. Le héros gagne par ruse ou courage.",
        "testTip": "Héros : ruse, courage."
      },
      {
        "type": "qcm",
        "natureId": "conte_personnages",
        "prompt": "La répétition par trois sert notamment à...",
        "options": [
          "Allonger sans raison",
          "Rythmer le récit et aider la mémorisation",
          "Cacher la fin"
        ],
        "answer": 1,
        "hint": "Héritage de l'oralité.",
        "explanationRight": "Exact ! Rythme, attente et mémorisation, héritage de l'oral.",
        "explanationWrong": "Elle rythme le récit oral et aide à mémoriser, le troisième essai est le bon.",
        "testTip": "Par trois : rythme oral."
      },
      {
        "type": "clickword",
        "natureId": "conte_personnages",
        "prompt": "Clique sur un objet magique de conte :",
        "tokens": [
          "Les bottes de sept lieues",
          "Un cartable",
          "Une chaise",
          "Un parapluie ordinaire"
        ],
        "correctIndex": 0,
        "hint": "Il aide le héros à réussir.",
        "explanationRight": "Bien vu ! Les bottes de sept lieues aident le Petit Poucet.",
        "explanationWrong": "Seules les bottes de sept lieues sont un objet magique de conte.",
        "testTip": "Objet magique aide le héros."
      },
      {
        "type": "duel",
        "natureId": "conte_versions",
        "word": "version",
        "sentenceA": "Chez Perrault, le loup mange le Petit Chaperon rouge, puis vient la moralité.",
        "sentenceB": "Chez Grimm, un chasseur éventre le loup et sauve l'enfant.",
        "prompt": "Dans quelle phrase la fin est-elle tragique ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "1697, moralité en vers.",
        "explanationRight": "Exact ! Phrase A : fin tragique chez Perrault, avec moralité.",
        "explanationWrong": "Phrase B est le sauvetage des Grimm. La fin tragique est en phrase A.",
        "testTip": "Perrault : fin tragique."
      },
      {
        "type": "axes",
        "natureId": "conte_personnages",
        "sentence": "Motifs du conte.",
        "prompt": "Pour chaque élément, est-il un motif typique du conte ?",
        "axes": [
          {
            "label": "Date et lieu précis et vérifiables",
            "options": [
              "Typique",
              "Non typique"
            ],
            "answer": 1
          },
          {
            "label": "Trois essais, le troisième réussit",
            "options": [
              "Typique",
              "Non typique"
            ],
            "answer": 0
          },
          {
            "label": "Épreuve avant l'objet magique",
            "options": [
              "Typique",
              "Non typique"
            ],
            "answer": 0
          }
        ],
        "hint": "Épreuves, indétermination, par trois.",
        "explanationRight": "Parfait ! Épreuve et répétition par trois, temps et lieu indéterminés.",
        "explanationWrong": "Épreuve et par trois : typiques. Date précise : non, temps indéterminé.",
        "testTip": "Épreuve, par trois, indéterminé."
      },
      {
        "type": "qcm",
        "natureId": "conte_versions",
        "prompt": "Chez les frères Grimm, le Petit Chaperon rouge...",
        "options": [
          "Meurt, comme chez Perrault",
          "Est sauvée par un chasseur",
          "Devient une fée"
        ],
        "answer": 1,
        "hint": "Fin heureuse.",
        "explanationRight": "Exact ! Le chasseur éventre le loup et sauve l'enfant et la grand-mère.",
        "explanationWrong": "La mort, c'est Perrault. Chez Grimm, sauvetage par le chasseur.",
        "testTip": "Grimm : sauvetage."
      },
      {
        "type": "ardoise",
        "natureId": "conte_versions",
        "title": "Exercice sur ardoise — Deux versions du Chaperon rouge",
        "prompt": "Sur ton ardoise, compare les deux fins du Petit Chaperon rouge, en 3 points : 1) la fin chez Perrault, avec sa date ; 2) la fin chez les Grimm, avec leur date ; 3) ce que cette différence montre sur les versions d'un conte.",
        "checklist": [
          "1. Perrault, 1697 : la fillette est mangée, moralité en vers",
          "2. Grimm, 1812 : le chasseur intervient, sauvetage, fin heureuse",
          "3. Pas de version unique : tradition orale, chaque version adapte le récit"
        ],
        "tip": "Deux fins opposées : mangée chez Perrault (1697), sauvée chez les Grimm (1812)."
      }
    ]
  }
];

const EXAM_BANK_L2 = [
  {
    "natureId": "conte_definition",
    "sentence": "Il était une fois un petit tailleur.",
    "target": "Il était une fois",
    "prompt": "Cette formule signale...",
    "options": [
      "La fin du conte",
      "L'entrée dans le conte",
      "La morale",
      "Un dialogue"
    ],
    "answer": 1,
    "hint": "Ouverture rituelle.",
    "expRight": "Entrée dans le monde du conte.",
    "expWrong": "C'est la formule d'ouverture.",
    "testTip": "Il était une fois."
  },
  {
    "natureId": "conte_definition",
    "sentence": "Une fée transforme une citrouille en carrosse.",
    "target": "fée",
    "prompt": "Le merveilleux, ici, est...",
    "options": [
      "Expliqué",
      "Accepté sans étonnement",
      "Effrayant",
      "Interdit"
    ],
    "answer": 1,
    "hint": "Personne ne s'étonne.",
    "expRight": "Accepté comme normal.",
    "expWrong": "Dans le conte, le merveilleux est normal.",
    "testTip": "Merveilleux accepté."
  },
  {
    "natureId": "conte_definition",
    "sentence": "Le héros est un cadet pauvre et rusé.",
    "target": "héros",
    "prompt": "Ce personnage est typique du conte car il est...",
    "options": [
      "Complexe et ambigu",
      "Typé et reconnaissable",
      "Historique",
      "Réaliste"
    ],
    "answer": 1,
    "hint": "Figure reconnaissable.",
    "expRight": "Personnage typé.",
    "expWrong": "Le conte use de personnages typés.",
    "testTip": "Personnages typés."
  },
  {
    "natureId": "conte_definition",
    "sentence": "Ce récit bref vient de la tradition orale.",
    "target": "tradition orale",
    "prompt": "Avant d'être écrit, le conte était...",
    "options": [
      "Imprimé",
      "Transmis de bouche à oreille",
      "Filmé",
      "Chanté en vers"
    ],
    "answer": 1,
    "hint": "Conteurs, transmission.",
    "expRight": "Transmis oralement.",
    "expWrong": "D'abord oral, fixé ensuite par écrit.",
    "testTip": "Oral d'abord."
  },
  {
    "natureId": "conte_distinctions",
    "sentence": "Le Corbeau et le Renard finit par une morale.",
    "target": "morale",
    "prompt": "Ce récit est une fable car...",
    "options": [
      "Il est long",
      "Morale explicite, animaux",
      "Il est réaliste",
      "Il est sacré"
    ],
    "answer": 1,
    "hint": "La Fontaine.",
    "expRight": "Morale explicite, animaux.",
    "expWrong": "Fable : morale explicite.",
    "testTip": "Fable = morale."
  },
  {
    "natureId": "conte_distinctions",
    "sentence": "Prométhée apporte le feu aux hommes.",
    "target": "Prométhée",
    "prompt": "Ce récit sacré d'origine est...",
    "options": [
      "Une nouvelle",
      "Un mythe",
      "Une fable",
      "Un conte randonnée"
    ],
    "answer": 1,
    "hint": "Dieux, fondation.",
    "expRight": "Un mythe.",
    "expWrong": "Mythe : sacré et fondateur.",
    "testTip": "Mythe = origine sacrée."
  },
  {
    "natureId": "conte_distinctions",
    "sentence": "Pourquoi le lapin a de grandes oreilles ?",
    "target": "Pourquoi",
    "prompt": "Ce conte qui explique une origine est...",
    "options": [
      "Étiologique",
      "Randonnée",
      "D'avertissement",
      "Merveilleux de cour"
    ],
    "answer": 0,
    "hint": "Conte du pourquoi.",
    "expRight": "Étiologique.",
    "expWrong": "Étiologique explique une origine.",
    "testTip": "Pourquoi = étiologique."
  },
  {
    "natureId": "conte_distinctions",
    "sentence": "Roule galette répète la même scène en l'allongeant.",
    "target": "Roule galette",
    "prompt": "Cette répétition cumulative définit le conte...",
    "options": [
      "Étiologique",
      "Randonnée",
      "D'avertissement",
      "Littéraire"
    ],
    "answer": 1,
    "hint": "Répétition qui s'allonge.",
    "expRight": "Conte randonnée.",
    "expWrong": "Randonnée : répétition cumulative.",
    "testTip": "Randonnée = cumulative."
  },
  {
    "natureId": "conte_schema",
    "sentence": "Un jour, la famine s'abattit sur le village.",
    "target": "famine",
    "prompt": "Dans le schéma narratif, c'est...",
    "options": [
      "La situation finale",
      "L'élément perturbateur",
      "La résolution",
      "La morale"
    ],
    "answer": 1,
    "hint": "Rupture d'équilibre.",
    "expRight": "Élément perturbateur.",
    "expWrong": "Il lance l'action.",
    "testTip": "Perturbateur = rupture."
  },
  {
    "natureId": "conte_schema",
    "sentence": "Grâce à sa ruse, le héros échappe à l'ogre.",
    "target": "ruse",
    "prompt": "Ce moment qui dénoue l'intrigue est...",
    "options": [
      "Le perturbateur",
      "La résolution",
      "L'initiale",
      "Une péripétie sans fin"
    ],
    "answer": 1,
    "hint": "Dénouement.",
    "expRight": "Élément de résolution.",
    "expWrong": "La résolution dénoue.",
    "testTip": "Résolution = dénouement."
  },
  {
    "natureId": "conte_schema",
    "sentence": "Ils vécurent heureux et eurent beaucoup d'enfants.",
    "target": "heureux",
    "prompt": "Cette fin correspond à...",
    "options": [
      "La situation initiale",
      "La situation finale",
      "Le perturbateur",
      "Les péripéties"
    ],
    "answer": 1,
    "hint": "Nouvel équilibre.",
    "expRight": "Situation finale.",
    "expWrong": "Équilibre retrouvé.",
    "testTip": "Finale = équilibre."
  },
  {
    "natureId": "conte_schema",
    "sentence": "Le schéma narratif compte cinq temps.",
    "target": "cinq",
    "prompt": "Le deuxième temps est...",
    "options": [
      "Les péripéties",
      "L'élément perturbateur",
      "La résolution",
      "La finale"
    ],
    "answer": 1,
    "hint": "Après l'initiale.",
    "expRight": "L'élément perturbateur.",
    "expWrong": "Initiale, puis perturbateur.",
    "testTip": "Cinq temps en ordre."
  },
  {
    "natureId": "conte_actantiel",
    "sentence": "La bonne fée aide Cendrillon à aller au bal.",
    "target": "bonne fée",
    "prompt": "Dans le schéma actantiel, elle est...",
    "options": [
      "L'opposant",
      "L'adjuvant",
      "Le destinataire",
      "L'objet"
    ],
    "answer": 1,
    "hint": "Elle aide le sujet.",
    "expRight": "L'adjuvant.",
    "expWrong": "Adjuvant aide le sujet.",
    "testTip": "Adjuvant = aide."
  },
  {
    "natureId": "conte_actantiel",
    "sentence": "Le prince cherche la princesse endormie.",
    "target": "cherche",
    "prompt": "La princesse cherchée est, pour le sujet...",
    "options": [
      "L'adjuvant",
      "L'objet de la quête",
      "Le destinateur",
      "L'opposant"
    ],
    "answer": 1,
    "hint": "Ce qu'il veut obtenir.",
    "expRight": "L'objet.",
    "expWrong": "Objet : ce que cherche le sujet.",
    "testTip": "Objet = quête."
  },
  {
    "natureId": "conte_actantiel",
    "sentence": "Propp publie Morphologie du conte en 1928.",
    "target": "1928",
    "prompt": "Il y repère...",
    "options": [
      "Cinq temps",
      "31 fonctions",
      "Six actants",
      "Quatre morales"
    ],
    "answer": 1,
    "hint": "Actions récurrentes.",
    "expRight": "31 fonctions, 7 sphères.",
    "expWrong": "Propp : 31 fonctions.",
    "testTip": "Propp, 1928, 31."
  },
  {
    "natureId": "conte_actantiel",
    "sentence": "Le roi envoie le héros délivrer le royaume.",
    "target": "envoie",
    "prompt": "Le roi est ici...",
    "options": [
      "Le destinateur",
      "L'adjuvant",
      "L'objet",
      "Le faux héros"
    ],
    "answer": 0,
    "hint": "Qui donne la mission ?",
    "expRight": "Le destinateur.",
    "expWrong": "Destinateur envoie en mission.",
    "testTip": "Destinateur envoie."
  },
  {
    "natureId": "conte_personnages",
    "sentence": "Le troisième frère réussit là où les deux premiers ont échoué.",
    "target": "troisième",
    "prompt": "Ce motif typique du conte est...",
    "options": [
      "La répétition par trois",
      "La chute",
      "Le dialogue",
      "La description"
    ],
    "answer": 0,
    "hint": "Rythme oral.",
    "expRight": "Répétition par trois.",
    "expWrong": "Trois essais, le troisième réussit.",
    "testTip": "Par trois."
  },
  {
    "natureId": "conte_personnages",
    "sentence": "La vieille femme donne une baguette au héros poli.",
    "target": "baguette",
    "prompt": "La vieille femme joue le rôle de...",
    "options": [
      "Opposant",
      "Donateur",
      "Faux héros",
      "Destinataire"
    ],
    "answer": 1,
    "hint": "Objet magique après épreuve.",
    "expRight": "Donateur.",
    "expWrong": "Donateur remet l'objet magique.",
    "testTip": "Donateur = objet magique."
  },
  {
    "natureId": "conte_versions",
    "sentence": "Chez Perrault, le loup mange la fillette.",
    "target": "Perrault",
    "prompt": "Cette fin tragique est suivie...",
    "options": [
      "D'un mariage",
      "D'une moralité en vers",
      "D'un sauvetage",
      "D'une chanson"
    ],
    "answer": 1,
    "hint": "1697.",
    "expRight": "Moralité en vers.",
    "expWrong": "Perrault : fin tragique, moralité.",
    "testTip": "Perrault tragique."
  },
  {
    "natureId": "conte_versions",
    "sentence": "Chez Grimm, le chasseur sauve l'enfant.",
    "target": "chasseur",
    "prompt": "Cette version se termine...",
    "options": [
      "Tragiquement",
      "Heureusement",
      "Sans fin",
      "Par une moralité"
    ],
    "answer": 1,
    "hint": "Sauvetage.",
    "expRight": "Heureusement.",
    "expWrong": "Grimm : sauvetage, fin heureuse.",
    "testTip": "Grimm heureux."
  }
];

const EXAM_BANK_L2_S2 = [
  {
    "natureId": "conte_definition",
    "sentence": "Ils vécurent heureux jusqu'à la fin de leurs jours.",
    "target": "heureux",
    "prompt": "Cette formule est une formule...",
    "options": [
      "D'ouverture",
      "De clôture",
      "De dialogue",
      "De morale"
    ],
    "answer": 1,
    "hint": "Fin du récit.",
    "expRight": "De clôture.",
    "expWrong": "Clôture : vécurent heureux.",
    "testTip": "Clôture rituelle."
  },
  {
    "natureId": "conte_distinctions",
    "sentence": "Cette nouvelle raconte un fait réaliste avec une chute.",
    "target": "nouvelle",
    "prompt": "La nouvelle se distingue du conte car elle est...",
    "options": [
      "Merveilleuse",
      "Réaliste",
      "Sacrée",
      "En vers"
    ],
    "answer": 1,
    "hint": "Pas de merveilleux.",
    "expRight": "Réaliste.",
    "expWrong": "Nouvelle : bref et réaliste.",
    "testTip": "Nouvelle réaliste."
  },
  {
    "natureId": "conte_distinctions",
    "sentence": "Cette légende parle d'un château bien réel du village.",
    "target": "légende",
    "prompt": "La légende s'ancre dans...",
    "options": [
      "Un lieu indéterminé",
      "Un lieu réel déformé",
      "Le sacré",
      "La morale"
    ],
    "answer": 1,
    "hint": "Ancrage local.",
    "expRight": "Un lieu réel, déformé par la transmission.",
    "expWrong": "Légende : ancrage réel.",
    "testTip": "Légende ancrée."
  },
  {
    "natureId": "conte_schema",
    "sentence": "Il vivait pauvrement avec ses sept enfants.",
    "target": "vivait",
    "prompt": "Ce début à l'imparfait pose...",
    "options": [
      "La résolution",
      "La situation initiale",
      "Le perturbateur",
      "La finale"
    ],
    "answer": 1,
    "hint": "Équilibre de départ.",
    "expRight": "Situation initiale.",
    "expWrong": "Initiale : présentation, équilibre.",
    "testTip": "Initiale d'abord."
  },
  {
    "natureId": "conte_schema",
    "sentence": "Les épreuves du héros forment le cœur du récit.",
    "target": "épreuves",
    "prompt": "Dans le schéma narratif, ce sont...",
    "options": [
      "Les péripéties",
      "La finale",
      "L'initiale",
      "La morale"
    ],
    "answer": 0,
    "hint": "Actions et rencontres.",
    "expRight": "Les péripéties.",
    "expWrong": "Péripéties : cœur du récit.",
    "testTip": "Péripéties au centre."
  },
  {
    "natureId": "conte_actantiel",
    "sentence": "La marâtre empêche Cendrillon d'aller au bal.",
    "target": "marâtre",
    "prompt": "Elle est, dans le schéma actantiel...",
    "options": [
      "L'adjuvant",
      "L'opposant",
      "Le sujet",
      "L'objet"
    ],
    "answer": 1,
    "hint": "Obstacle.",
    "expRight": "L'opposant.",
    "expWrong": "Opposant fait obstacle.",
    "testTip": "Opposant gêne."
  },
  {
    "natureId": "conte_actantiel",
    "sentence": "Propp regroupe les personnages en sept sphères.",
    "target": "sept",
    "prompt": "Parmi elles, on trouve...",
    "options": [
      "Le donateur",
      "Le narrateur",
      "Le lecteur",
      "L'auteur"
    ],
    "answer": 0,
    "hint": "Objet magique.",
    "expRight": "Le donateur.",
    "expWrong": "Donateur : une des sept sphères.",
    "testTip": "Sept sphères."
  },
  {
    "natureId": "conte_personnages",
    "sentence": "Le Petit Poucet triomphe de l'ogre par la ruse.",
    "target": "ruse",
    "prompt": "Le héros de conte gagne souvent par...",
    "options": [
      "La force",
      "La ruse ou le courage",
      "La richesse",
      "Le hasard seul"
    ],
    "answer": 1,
    "hint": "Petit contre grand.",
    "expRight": "Ruse ou courage.",
    "expWrong": "Héros humble et rusé.",
    "testTip": "Ruse du petit."
  },
  {
    "natureId": "conte_personnages",
    "sentence": "Les bottes de sept lieues permettent de fuir très vite.",
    "target": "bottes",
    "prompt": "Cet élément typique du conte est...",
    "options": [
      "Un objet magique",
      "Un décor",
      "Une morale",
      "Un dialogue"
    ],
    "answer": 0,
    "hint": "Aide le héros.",
    "expRight": "Objet magique.",
    "expWrong": "Objet magique aide le héros.",
    "testTip": "Objet magique."
  },
  {
    "natureId": "conte_versions",
    "sentence": "Un même conte existe en plusieurs versions.",
    "target": "versions",
    "prompt": "Cela s'explique d'abord par...",
    "options": [
      "L'imprimerie",
      "La tradition orale",
      "Le cinéma",
      "L'école"
    ],
    "answer": 1,
    "hint": "Chaque conteur adapte.",
    "expRight": "La tradition orale.",
    "expWrong": "Oral : variantes multiples.",
    "testTip": "Versions multiples."
  },
  {
    "natureId": "conte_definition",
    "sentence": "Le conte porte souvent une morale implicite.",
    "target": "morale",
    "prompt": "Implicite signifie que la leçon est...",
    "options": [
      "Écrite en vers",
      "Montrée par la fin, sans être formulée",
      "Absente",
      "Interdite"
    ],
    "answer": 1,
    "hint": "Fin heureuse ou punition.",
    "expRight": "Montrée sans être formulée.",
    "expWrong": "Implicite : montrée, non dite.",
    "testTip": "Implicite = montré."
  },
  {
    "natureId": "conte_distinctions",
    "sentence": "Le Petit Chaperon rouge met en garde contre le danger.",
    "target": "garde",
    "prompt": "C'est un conte...",
    "options": [
      "Étiologique",
      "D'avertissement",
      "Randonnée",
      "Littéraire"
    ],
    "answer": 1,
    "hint": "Mise en garde.",
    "expRight": "D'avertissement.",
    "expWrong": "Avertissement met en garde.",
    "testTip": "Avertissement."
  },
  {
    "natureId": "conte_schema",
    "sentence": "Enfin, le héros rentra chez lui, riche et sauf.",
    "target": "Enfin",
    "prompt": "Ce connecteur annonce plutôt...",
    "options": [
      "Le perturbateur",
      "Le dénouement",
      "L'initiale",
      "Une description"
    ],
    "answer": 1,
    "hint": "Fin des épreuves.",
    "expRight": "Le dénouement.",
    "expWrong": "Enfin signale la résolution ou la finale.",
    "testTip": "Enfin = dénouement."
  },
  {
    "natureId": "conte_actantiel",
    "sentence": "Le royaume bénéficiera de la quête accomplie.",
    "target": "bénéficiera",
    "prompt": "Le royaume est ici...",
    "options": [
      "Le destinataire",
      "L'opposant",
      "Le sujet",
      "L'objet"
    ],
    "answer": 0,
    "hint": "Qui profite de la quête ?",
    "expRight": "Le destinataire.",
    "expWrong": "Destinataire bénéficie.",
    "testTip": "Destinataire profite."
  },
  {
    "natureId": "conte_personnages",
    "sentence": "Le temps et le lieu du conte sont indéterminés.",
    "target": "indéterminés",
    "prompt": "Cela rend le conte...",
    "options": [
      "Historique",
      "Universel, partout et toujours",
      "Réaliste",
      "Local"
    ],
    "answer": 1,
    "hint": "Projection possible.",
    "expRight": "Universel.",
    "expWrong": "Indétermination : universalité.",
    "testTip": "Partout, toujours."
  },
  {
    "natureId": "conte_versions",
    "sentence": "Le loup devient gentil dans cet album récent.",
    "target": "gentil",
    "prompt": "Ce procédé est un...",
    "options": [
      "Détournement",
      "Résumé",
      "Collectage",
      "Schéma"
    ],
    "answer": 0,
    "hint": "Inversion des rôles.",
    "expRight": "Détournement.",
    "expWrong": "Détournement inverse les rôles.",
    "testTip": "Détourner, inverser."
  }
];

const PHRASES_SHEETS = [
  {
    "id": "conte_perrault",
    "name": "Perrault et Madame d'Aulnoy",
    "shortName": "Perrault",
    "category": "variable",
    "summary": "1697 : Perrault publie Histoires ou contes du temps passé, avec moralités.",
    "pitfalls": "Perrault écrit pour la cour autant que pour les enfants : ses moralités visent les adultes aussi.",
    "items": [
      {
        "title": "1697",
        "desc": "Histoires ou contes du temps passé",
        "words": "Contes de ma mère l'Oye",
        "example": "Recueil de référence français"
      },
      {
        "title": "Contes célèbres",
        "desc": "Chaperon rouge, Cendrillon, Poucet",
        "words": "Barbe bleue, Chat botté",
        "example": "La Belle au bois dormant"
      },
      {
        "title": "Moralités",
        "desc": "Morales en vers à la fin",
        "words": "mise en garde, ironie",
        "example": "Public de cour"
      },
      {
        "title": "Madame d'Aulnoy",
        "desc": "Contes de fées, fin du XVIIe siècle",
        "words": "L'Oiseau bleu",
        "example": "Elle popularise le terme conte de fées"
      }
    ],
    "cours": "Perrault, 1697. Charles Perrault publie en 1697 Histoires ou contes du temps passé, recueil aussi connu sous le nom de Contes de ma mère l'Oye. Il y fixe par écrit des récits de tradition orale : Le Petit Chaperon rouge, Cendrillon, La Belle au bois dormant, Le Petit Poucet, Barbe bleue, Le Chat botté, Riquet à la houppe, Les Fées. Ces textes deviennent la référence française du conte merveilleux, repris dans le monde entier.\n\nUn public de cour. Perrault n'écrit pas seulement pour les enfants : son recueil paraît dans un contexte de mode du conte à la cour de Louis XIV, et chaque conte se termine par une moralité en vers, souvent ironique, qui s'adresse aux adultes autant qu'aux jeunes lecteurs. La moralité du Petit Chaperon rouge met en garde les jeunes filles, celle de Barbe bleue raille la curiosité. Le style est clair, élégant, et le merveilleux y côtoie une satire discrète des mœurs.\n\nMadame d'Aulnoy. À la même époque, Madame d'Aulnoy publie ses Contes de fées, dont L'Oiseau bleu, et contribue à populariser l'expression même de « conte de fées ». Ses récits, plus longs et plus ornementés que ceux de Perrault, s'adressent à un public mondain. Ensemble, ces auteurs font du conte un genre littéraire reconnu, alors qu'il relevait jusque-là de la culture populaire orale.\n\nÀ retenir. Perrault, 1697, Histoires ou contes du temps passé, moralités en vers, public de cour. Madame d'Aulnoy popularise le conte de fées."
  },
  {
    "id": "conte_grimm_andersen",
    "name": "Grimm et Andersen",
    "shortName": "Grimm, Andersen",
    "category": "variable",
    "summary": "Grimm collectent les contes oraux allemands en 1812 ; Andersen crée les siens au XIXe siècle.",
    "pitfalls": "Les Grimm collectent et réécrivent ; Andersen invente des contes littéraires originaux.",
    "items": [
      {
        "title": "Grimm, 1812",
        "desc": "Contes de l'enfance et du foyer",
        "words": "Jacob et Wilhelm Grimm",
        "example": "Blanche-Neige, Hansel et Gretel"
      },
      {
        "title": "Collectage",
        "desc": "Recueil de contes de tradition orale",
        "words": "conteuses, versions multiples",
        "example": "Travail de folkloristes"
      },
      {
        "title": "Andersen",
        "desc": "Conteur danois du XIXe siècle",
        "words": "La Petite Sirène",
        "example": "Le Vilain Petit Canard, La Reine des neiges"
      },
      {
        "title": "Conte littéraire",
        "desc": "Inventé par un auteur, signé",
        "words": "style personnel, mélancolie",
        "example": "Andersen plus que Perrault"
      }
    ],
    "cours": "Les frères Grimm, 1812. Jacob et Wilhelm Grimm publient en 1812 les Contes de l'enfance et du foyer, recueil de contes allemands de tradition orale qu'ils ont collectés auprès de conteuses, puis réécrits et, au fil des éditions, adaptés à un public enfantin et familial. On y trouve Blanche-Neige, Hansel et Gretel, Raiponce, Le Petit Chaperon rouge dans sa version au chasseur, Les Musiciens de Brême. Leur travail est celui de folkloristes : préserver un patrimoine oral menacé, tout en le rendant publiable.\n\nAndersen, conteur créateur. Hans Christian Andersen, écrivain danois du dix-neuvième siècle, ne se contente pas de collecter : il invente des contes littéraires originaux, signés de son style, souvent mélancoliques. La Petite Sirène, Le Vilain Petit Canard, La Reine des neiges, La Princesse au petit pois, Les Habits neufs de l'empereur. Ses fins ne sont pas toujours heureuses : la Petite Sirène meurt, ce qui distingue son œuvre des contes traditionnels à fin heureuse.\n\nCollecter ou inventer. Cette opposition est utile en copie : Perrault et les Grimm fixent et réécrivent des récits oraux anciens, tandis qu'Andersen crée des contes d'auteur, où l'on reconnaît une voix personnelle. Dans les deux cas, le passage de l'oral à l'écrit transforme le récit : il le stabilise, mais il fige aussi une version parmi d'autres possibles.\n\nÀ retenir. Grimm, 1812, collectage de contes oraux allemands. Andersen, XIXe siècle, contes littéraires inventés, souvent mélancoliques."
  },
  {
    "id": "conte_fonctions",
    "name": "Les fonctions du conte",
    "shortName": "Fonctions",
    "category": "variable",
    "summary": "Transmettre, éduquer, expliquer, aider l'enfant à traverser ses peurs.",
    "pitfalls": "La morale n'est qu'une fonction parmi d'autres : le conte transmet aussi une culture commune.",
    "items": [
      {
        "title": "Transmission",
        "desc": "Culture et valeurs communes",
        "words": "références partagées",
        "example": "Chaperon rouge connu de tous"
      },
      {
        "title": "Éducation morale",
        "desc": "Récompense et punition",
        "words": "bien contre mal",
        "example": "Le méchant est puni"
      },
      {
        "title": "Explication du monde",
        "desc": "Contes du pourquoi",
        "words": "origine des phénomènes",
        "example": "Pourquoi le lapin a de grandes oreilles"
      },
      {
        "title": "Catharsis",
        "desc": "Traverser les peurs en sécurité",
        "words": "Bettelheim, 1976",
        "example": "Abandon, dévoration, jalousie"
      }
    ],
    "cours": "Transmettre et éduquer. Le conte transmet d'abord une culture commune : des récits, des personnages et des formules que tous reconnaissent, et qui servent de références partagées, y compris dans les détournements contemporains. Il éduque aussi moralement : le héros courageux, rusé ou généreux est récompensé, le méchant est puni, et l'auditeur tire la leçon du récit, qu'elle soit formulée en moralité ou simplement montrée par la fin.\n\nExpliquer le monde. Les contes étiologiques, ou contes du pourquoi, répondent aux questions des enfants sur l'origine des choses : pourquoi le lapin a de grandes oreilles, pourquoi la mer est salée. Ils proposent une explication imaginaire, poétique, là où la science donnera plus tard une autre réponse. Cette fonction rejoint celle du mythe, mais sans dimension sacrée et sur un ton souvent humoristique.\n\nCatharsis et peurs. Bruno Bettelheim, dans Psychanalyse des contes de fées en 1976, soutient que les contes aident l'enfant à traverser ses peurs et ses conflits intérieurs : peur de l'abandon dans Hansel et Gretel, jalousie fraternelle, crainte d'être dévoré. En écoutant le héros affronter le danger et en triompher, l'enfant met ses angoisses à distance, dans la sécurité du récit, et construit l'espoir d'une issue heureuse. Cette lecture est discutée, mais elle reste une référence pour penser le conte à l'école.\n\nÀ retenir. Fonctions du conte : transmission culturelle, éducation morale, explication du monde, catharsis des peurs selon Bettelheim, 1976."
  },
  {
    "id": "conte_ecole",
    "name": "Le conte à l'école primaire",
    "shortName": "À l'école",
    "category": "invariable",
    "summary": "Lecture offerte, compréhension, production d'écrit, réseaux de contes, détournements.",
    "pitfalls": "Un détournement ne fonctionne que si les élèves connaissent d'abord le conte d'origine.",
    "items": [
      {
        "title": "Lecture offerte",
        "desc": "L'enseignant lit, les élèves écoutent",
        "words": "plaisir, imprégnation",
        "example": "Rituel de classe"
      },
      {
        "title": "Compréhension",
        "desc": "Schéma narratif, personnages",
        "words": "qui, quoi, où, pourquoi",
        "example": "Repérer les cinq temps"
      },
      {
        "title": "Production d'écrit",
        "desc": "Écrire, réécrire, détourner",
        "words": "changer la fin, parodier",
        "example": "À partir d'un modèle connu"
      },
      {
        "title": "Réseau de contes",
        "desc": "Plusieurs versions d'un même conte",
        "words": "comparer Perrault et Grimm",
        "example": "Culture commune"
      }
    ],
    "cours": "Lecture et compréhension. À l'école primaire, le conte est un support majeur d'apprentissage du récit. La lecture offerte par l'enseignant donne accès à des textes que les élèves ne peuvent pas encore déchiffrer seuls, nourrit le vocabulaire et le plaisir de lire. Le travail de compréhension s'appuie sur la structure régulière du conte : repérer les personnages, leurs buts, les cinq temps du schéma narratif, les formules, les répétitions. Cette régularité aide les élèves à anticiper, à mémoriser et à raconter à leur tour.\n\nÉcrire à partir du conte. Le conte sert aussi de modèle pour produire de l'écrit : écrire la suite, changer la fin, changer de point de vue en racontant du côté du loup, détourner ou parodier un conte connu. Ces activités supposent que le conte d'origine soit bien connu, d'où l'intérêt des réseaux de contes : lire plusieurs versions d'un même récit, par exemple le Chaperon rouge de Perrault et celui des Grimm, puis des détournements contemporains, pour comparer, débattre et construire une culture littéraire commune.\n\nVigilances. L'enseignant choisit les versions en connaissance de cause : certaines fins d'origine sont violentes, comme la dévoration chez Perrault ou la punition de la marâtre chez Grimm, et certaines versions édulcorées affadissent le récit. Il interroge aussi les stéréotypes véhiculés, princesses passives attendant le prince, belles-mères forcément méchantes, et les met en discussion avec les élèves plutôt que de les transmettre sans recul.\n\nÀ retenir. À l'école : lecture offerte, compréhension par le schéma narratif, production et détournement, réseaux de versions, vigilance sur violence et stéréotypes."
  },
  {
    "id": "conte_merveilleux",
    "name": "Merveilleux et formules",
    "shortName": "Merveilleux",
    "category": "invariable",
    "summary": "Temps et lieu indéterminés, imparfait et passé simple, formules rituelles.",
    "pitfalls": "Fantastique : le surnaturel inquiète. Merveilleux : il est accepté sans étonnement.",
    "items": [
      {
        "title": "Il était une fois",
        "desc": "Formule d'ouverture",
        "words": "entrée dans le conte",
        "example": "Temps indéterminé"
      },
      {
        "title": "Ils vécurent heureux",
        "desc": "Formule de clôture",
        "words": "fin heureuse",
        "example": "Retour à l'équilibre"
      },
      {
        "title": "Imparfait, passé simple",
        "desc": "Décor puis actions",
        "words": "habitudes contre événements",
        "example": "Il vivait, un jour il partit"
      },
      {
        "title": "Merveilleux accepté",
        "desc": "Personne ne s'étonne du surnaturel",
        "words": "fées, objets magiques",
        "example": "Différence avec le fantastique"
      }
    ],
    "cours": "Entrer dans le conte. La formule « Il était une fois » ouvre le conte comme une porte : elle signale que le récit quitte le monde réel pour un temps et un lieu indéterminés, un royaume, une forêt, un village sans nom. Cette indétermination rend le conte universel : il peut se passer partout et toujours, et chaque auditeur peut s'y projeter. La formule de clôture, « Ils vécurent heureux », referme le récit sur un équilibre retrouvé et rassure l'auditeur après les dangers traversés.\n\nLes temps du récit. L'imparfait pose le décor, les habitudes et les descriptions de la situation initiale : il vivait, elle était belle. Le passé simple fait avancer l'action par événements successifs : un jour, il partit, elle rencontra. Ce contraste entre arrière-plan à l'imparfait et actions au passé simple est un repère de lecture précieux pour les élèves, et un modèle pour leurs propres productions narratives.\n\nMerveilleux contre fantastique. Dans le conte merveilleux, le surnaturel est accepté sans étonnement : une citrouille devient carrosse, personne ne demande d'explication. Dans le récit fantastique, au contraire, le surnaturel fait irruption dans un monde réaliste et provoque doute, hésitation ou peur chez le personnage et le lecteur. Confondre les deux est une erreur fréquente : le conte n'est pas fantastique, il est merveilleux.\n\nÀ retenir. Formules d'ouverture et de clôture, temps et lieu indéterminés, imparfait pour le décor, passé simple pour l'action, merveilleux accepté."
  },
  {
    "id": "conte_culture",
    "name": "Culture commune et valeurs",
    "shortName": "Culture, valeurs",
    "category": "invariable",
    "summary": "Des références partagées, des valeurs à discuter, des stéréotypes à interroger.",
    "pitfalls": "Connaître les contes de référence est nécessaire pour comprendre allusions et détournements.",
    "items": [
      {
        "title": "Références partagées",
        "desc": "Personnages connus de tous",
        "words": "Chaperon rouge, Cendrillon",
        "example": "Allusions dans la publicité, les albums"
      },
      {
        "title": "Valeurs",
        "desc": "Courage, ruse, générosité",
        "words": "le petit triomphe du grand",
        "example": "Récompense du héros"
      },
      {
        "title": "Stéréotypes",
        "desc": "Princesse passive, marâtre méchante",
        "words": "rôles de genre datés",
        "example": "À mettre en discussion"
      },
      {
        "title": "Détournements",
        "desc": "Parodies contemporaines",
        "words": "loup gentil, princesse active",
        "example": "Supposent l'original connu"
      }
    ],
    "cours": "Une culture commune. Les contes de référence forment un socle de culture partagée : le Petit Chaperon rouge, Cendrillon, le Petit Poucet sont connus de presque tous, cités dans les albums, la publicité, les expressions courantes. Faire connaître ces récits aux élèves, c'est leur donner les clés pour comprendre les allusions et les détournements qu'ils rencontreront partout. Sans l'original, la parodie perd son sel et son sens.\n\nDes valeurs transmises. Le conte valorise le courage, la ruse du petit contre la force du grand, la générosité récompensée, la parole tenue. Le héros humble triomphe de l'ogre, du roi ou de la marâtre : le récit porte une forme de justice poétique qui parle aux enfants. Ces valeurs ne sont pas neutres pour autant : elles datent des sociétés qui ont produit ces récits, et l'école doit les transmettre avec recul.\n\nStéréotypes à interroger. Princesses passives qui attendent d'être sauvées, belles-mères forcément cruelles, beauté associée à la bonté et laideur à la méchanceté : les contes véhiculent des stéréotypes, notamment de genre, qu'il faut mettre en discussion plutôt que laisser passer. Les réécritures contemporaines, princesse qui se sauve seule ou loup devenu gentil, offrent un support idéal pour ce travail critique, à condition de connaître d'abord la version de référence.\n\nÀ retenir. Contes de référence : culture commune, valeurs de courage et de ruse, stéréotypes à interroger, détournements qui supposent l'original connu."
  }
];

const PHRASES_PITFALLS_MEMO = [
  {
    "word": "Perrault / Grimm",
    "caseA": "Perrault 1697 : fixe des contes oraux, moralités en vers",
    "caseB": "Grimm 1812 : collectent les contes oraux allemands"
  },
  {
    "word": "Grimm / Andersen",
    "caseA": "Grimm : collectage et réécriture de l'oral",
    "caseB": "Andersen : contes littéraires inventés, mélancoliques"
  },
  {
    "word": "merveilleux / fantastique",
    "caseA": "Merveilleux : surnaturel accepté sans étonnement",
    "caseB": "Fantastique : surnaturel qui inquiète et fait douter"
  },
  {
    "word": "imparfait / passé simple",
    "caseA": "Imparfait : décor, habitudes, situation initiale",
    "caseB": "Passé simple : actions qui font avancer le récit"
  },
  {
    "word": "lecture offerte / compréhension",
    "caseA": "Lecture offerte : l'enseignant lit, plaisir et imprégnation",
    "caseB": "Compréhension : repérer personnages, buts, cinq temps"
  },
  {
    "word": "version originale / édulcorée",
    "caseA": "Originale : fin parfois violente, comme Perrault",
    "caseB": "Édulcorée : violence retirée, récit parfois affadi"
  },
  {
    "word": "détournement / original",
    "caseA": "Détournement : parodie, inversion des rôles",
    "caseB": "Original : doit être connu pour que la parodie fonctionne"
  },
  {
    "word": "morale / fonctions",
    "caseA": "Morale : une fonction, éduquer",
    "caseB": "Fonctions : aussi transmettre, expliquer, rassurer"
  }
];

const PHRASES_STEPS_DATA = [
  {
    "id": 1,
    "title": "Perrault et Madame d'Aulnoy",
    "subtitle": "1697, contes de ma mère l'Oye",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 1",
        "title": "Perrault, 1697",
        "body": "Perrault fixe par écrit des contes venus de l'oral, pour la cour.\n\n• Charles Perrault publie en 1697 :\nHistoires ou contes du temps passé.\n• On les appelle aussi Contes de ma mère l'Oye.\n• Ses contes connus : Petit Chaperon rouge, Cendrillon,\nBelle au bois dormant, Petit Poucet, Barbe bleue, Chat botté.\n• Chaque conte se termine par une moralité en vers,\nsouvent ironique.\n• Son public : la cour, autant que les enfants.\n\n• À la même époque, Madame d'Aulnoy publie ses Contes de fées.\n• C'est elle qui popularise l'expression « conte de fées ».\n\nÀ retenir : Perrault, 1697, moralités en vers, public de cour ; d'Aulnoy, « conte de fées ».",
        "tip": "Perrault 1697, moralités, cour ; d'Aulnoy, conte de fées."
      },
      {
        "type": "qcm",
        "natureId": "conte_perrault",
        "prompt": "Perrault publie ses contes en...",
        "options": [
          "1697",
          "1812",
          "1928"
        ],
        "answer": 0,
        "hint": "Fin du XVIIe siècle.",
        "explanationRight": "Exact ! 1697, Histoires ou contes du temps passé.",
        "explanationWrong": "1812 : Grimm. 1928 : Propp. Perrault : 1697.",
        "testTip": "Perrault, 1697."
      },
      {
        "type": "qcm",
        "natureId": "conte_perrault",
        "prompt": "Les contes de Perrault se terminent souvent par...",
        "options": [
          "Une chanson",
          "Une moralité en vers",
          "Une bibliographie"
        ],
        "answer": 1,
        "hint": "Ironique, pour la cour.",
        "explanationRight": "Exact ! Une moralité en vers, souvent ironique.",
        "explanationWrong": "Ni chanson ni bibliographie : une moralité en vers.",
        "testTip": "Moralité en vers."
      },
      {
        "type": "clickword",
        "natureId": "conte_perrault",
        "prompt": "Clique sur un conte de Perrault :",
        "tokens": [
          "Blanche-Neige",
          "Hansel et Gretel",
          "Le Chat botté",
          "La Petite Sirène"
        ],
        "correctIndex": 2,
        "hint": "1697, mère l'Oye.",
        "explanationRight": "Bien vu ! Le Chat botté est chez Perrault.",
        "explanationWrong": "Blanche-Neige et Hansel : Grimm. Petite Sirène : Andersen. Chat botté : Perrault.",
        "testTip": "Chat botté : Perrault."
      },
      {
        "type": "duel",
        "natureId": "conte_perrault",
        "word": "auteur",
        "sentenceA": "Barbe bleue interdit à sa femme d'ouvrir le cabinet secret.",
        "sentenceB": "Blanche-Neige croque la pomme empoisonnée de la reine.",
        "prompt": "Dans quelle phrase s'agit-il d'un conte de Perrault ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "1697.",
        "explanationRight": "Exact ! Phrase A : Barbe bleue est chez Perrault.",
        "explanationWrong": "Phrase B, Blanche-Neige, est chez Grimm. Perrault est en phrase A.",
        "testTip": "Barbe bleue : Perrault."
      },
      {
        "type": "axes",
        "natureId": "conte_perrault",
        "sentence": "Contes célèbres.",
        "prompt": "Pour chaque conte, quel auteur de référence ?",
        "axes": [
          {
            "label": "La Petite Sirène",
            "options": [
              "Perrault",
              "Andersen"
            ],
            "answer": 1
          },
          {
            "label": "Le Petit Poucet",
            "options": [
              "Perrault",
              "Grimm"
            ],
            "answer": 0
          },
          {
            "label": "Cendrillon",
            "options": [
              "Perrault",
              "Andersen"
            ],
            "answer": 0
          }
        ],
        "hint": "1697 contre XIXe siècle.",
        "explanationRight": "Parfait ! Cendrillon et Poucet chez Perrault, Sirène chez Andersen.",
        "explanationWrong": "Cendrillon, Poucet : Perrault. Petite Sirène : Andersen.",
        "testTip": "Perrault contre Andersen."
      },
      {
        "type": "qcm",
        "natureId": "conte_perrault",
        "prompt": "Madame d'Aulnoy a popularisé l'expression...",
        "options": [
          "Conte de fées",
          "Schéma narratif",
          "Conte randonnée"
        ],
        "answer": 0,
        "hint": "Fin du XVIIe siècle.",
        "explanationRight": "Exact ! Elle popularise « conte de fées » avec ses Contes de fées.",
        "explanationWrong": "Schéma narratif et randonnée sont des notions d'analyse. D'Aulnoy : conte de fées.",
        "testTip": "D'Aulnoy : conte de fées."
      },
      {
        "type": "ardoise",
        "natureId": "conte_perrault",
        "title": "Exercice sur ardoise — Perrault",
        "prompt": "Sur ton ardoise, sur Perrault, en 3 points : 1) la date et le titre de son recueil ; 2) quatre de ses contes ; 3) la particularité de ses fins et son public.",
        "checklist": [
          "1. 1697, Histoires ou contes du temps passé (Contes de ma mère l'Oye)",
          "2. Quatre contes, par exemple Chaperon rouge, Cendrillon, Petit Poucet, Barbe bleue",
          "3. Moralités en vers à la fin, public de cour autant qu'enfants"
        ],
        "tip": "Date, recueil, quatre contes, moralités : rien de plus n'est demandé."
      }
    ]
  },
  {
    "id": 2,
    "title": "Grimm et Andersen",
    "subtitle": "Collecter ou inventer",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 2",
        "title": "Grimm (1812) et Andersen (XIXe siècle)",
        "body": "Grimm et Andersen n'écrivent pas leurs contes de la même façon :\nles uns collectent, l'autre invente.\n\n• Les frères Grimm publient en 1812 :\nContes de l'enfance et du foyer.\n• Ils collectent des contes oraux allemands,\npuis les réécrivent pour un public familial.\n• Exemples : Blanche-Neige, Hansel et Gretel, Raiponce.\n\n• Hans Christian Andersen est danois, au XIXe siècle.\n• Ses contes sont littéraires : inventés et signés par lui.\n• Ils sont souvent mélancoliques.\n• Exemples : La Petite Sirène, Le Vilain Petit Canard,\nLa Reine des neiges.\n\nÀ retenir : Grimm (1812) collectent et réécrivent l'oral ; Andersen invente.",
        "tip": "Grimm collectent, Andersen invente."
      },
      {
        "type": "qcm",
        "natureId": "conte_grimm_andersen",
        "prompt": "Les frères Grimm publient leur recueil en...",
        "options": [
          "1697",
          "1812",
          "1976"
        ],
        "answer": 1,
        "hint": "Début du XIXe siècle.",
        "explanationRight": "Exact ! 1812, Contes de l'enfance et du foyer.",
        "explanationWrong": "1697 : Perrault. 1976 : Bettelheim. Grimm : 1812.",
        "testTip": "Grimm, 1812."
      },
      {
        "type": "qcm",
        "natureId": "conte_grimm_andersen",
        "prompt": "Andersen se distingue des Grimm parce qu'il...",
        "options": [
          "Collecte des contes oraux",
          "Invente des contes littéraires originaux",
          "Écrit des moralités en vers"
        ],
        "answer": 1,
        "hint": "Conteur créateur, mélancolie.",
        "explanationRight": "Exact ! Andersen invente ses contes, au style personnel et mélancolique.",
        "explanationWrong": "Collecter : Grimm. Moralités en vers : Perrault. Andersen invente.",
        "testTip": "Andersen invente."
      },
      {
        "type": "clickword",
        "natureId": "conte_grimm_andersen",
        "prompt": "Clique sur un conte d'Andersen :",
        "tokens": [
          "Le Vilain Petit Canard",
          "Blanche-Neige",
          "Le Petit Poucet",
          "Hansel et Gretel"
        ],
        "correctIndex": 0,
        "hint": "Danois, XIXe siècle.",
        "explanationRight": "Bien vu ! Le Vilain Petit Canard est d'Andersen.",
        "explanationWrong": "Blanche-Neige, Hansel : Grimm. Poucet : Perrault. Canard : Andersen.",
        "testTip": "Canard : Andersen."
      },
      {
        "type": "duel",
        "natureId": "conte_grimm_andersen",
        "word": "auteur",
        "sentenceA": "Hansel et Gretel abandonnent des cailloux dans la forêt.",
        "sentenceB": "La Petite Sirène renonce à sa voix pour devenir humaine.",
        "prompt": "Dans quelle phrase s'agit-il d'un conte des Grimm ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "1812, collectage allemand.",
        "explanationRight": "Exact ! Phrase A : Hansel et Gretel, chez Grimm.",
        "explanationWrong": "Phrase B, la Petite Sirène, est d'Andersen. Grimm est en phrase A.",
        "testTip": "Hansel : Grimm."
      },
      {
        "type": "axes",
        "natureId": "conte_grimm_andersen",
        "sentence": "Auteurs de contes.",
        "prompt": "Pour chaque auteur, quel est son rapport au conte ?",
        "axes": [
          {
            "label": "Andersen",
            "options": [
              "Collectage de l'oral",
              "Invention originale"
            ],
            "answer": 1
          },
          {
            "label": "Perrault",
            "options": [
              "Fixe des récits oraux",
              "Invention originale"
            ],
            "answer": 0
          },
          {
            "label": "Grimm",
            "options": [
              "Collectage de l'oral",
              "Invention originale"
            ],
            "answer": 0
          }
        ],
        "hint": "Collecter, inventer, fixer.",
        "explanationRight": "Parfait ! Grimm collectent, Andersen invente, Perrault fixe l'oral.",
        "explanationWrong": "Grimm : collectage. Andersen : invention. Perrault : fixe l'oral.",
        "testTip": "Collecter contre inventer."
      },
      {
        "type": "qcm",
        "natureId": "conte_grimm_andersen",
        "prompt": "La Petite Sirène d'Andersen se termine...",
        "options": [
          "Par un mariage heureux",
          "Par la mort de l'héroïne",
          "Par une moralité en vers"
        ],
        "answer": 1,
        "hint": "Fin mélancolique.",
        "explanationRight": "Exact ! Fin mélancolique, l'héroïne meurt, loin des fins heureuses traditionnelles.",
        "explanationWrong": "Ni mariage ni moralité : Andersen choisit une fin mélancolique.",
        "testTip": "Andersen : mélancolie."
      },
      {
        "type": "ardoise",
        "natureId": "conte_grimm_andersen",
        "title": "Exercice sur ardoise — Grimm et Andersen",
        "prompt": "Sur ton ardoise, en 3 points : 1) les Grimm : date, titre du recueil et leur façon de travailler ; 2) Andersen : siècle et sa façon de travailler ; 3) deux exemples de contes pour chacun.",
        "checklist": [
          "1. Grimm, 1812, Contes de l'enfance et du foyer : collectage de contes oraux, réécrits pour les familles",
          "2. Andersen, XIXe siècle : contes littéraires inventés et signés, souvent mélancoliques",
          "3. Exemples : Blanche-Neige et Hansel et Gretel (Grimm) ; La Petite Sirène et Le Vilain Petit Canard (Andersen)"
        ],
        "tip": "Le contraste à écrire : les Grimm collectent, Andersen invente."
      }
    ]
  },
  {
    "id": 3,
    "title": "Les fonctions du conte",
    "subtitle": "Transmettre, éduquer, rassurer",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 3",
        "title": "À quoi sert le conte ?",
        "body": "Le conte sert à quatre choses : transmettre, éduquer, expliquer, rassurer.\n\n• 1. Transmission : une culture et des références communes.\nLes personnages sont connus de tous.\n• 2. Éducation morale : le héros est récompensé,\nle méchant est puni. La leçon est montrée ou formulée.\n• 3. Explication du monde : les contes du pourquoi\ndonnent une origine aux phénomènes.\n• 4. Catharsis : traverser ses peurs en sécurité, dans le récit.\n• Bruno Bettelheim, Psychanalyse des contes de fées (1976) :\nle conte aide l'enfant face à l'abandon, à la dévoration,\nà la jalousie.\n\nÀ retenir : transmettre, éduquer, expliquer, rassurer (Bettelheim, 1976).",
        "tip": "Transmettre, éduquer, expliquer, rassurer."
      },
      {
        "type": "qcm",
        "natureId": "conte_fonctions",
        "prompt": "Selon Bettelheim, le conte aide l'enfant à...",
        "options": [
          "Éviter toute peur",
          "Traverser ses peurs dans la sécurité du récit",
          "Oublier ses parents"
        ],
        "answer": 1,
        "hint": "Psychanalyse des contes de fées, 1976.",
        "explanationRight": "Exact ! Mettre ses angoisses à distance et espérer une issue heureuse.",
        "explanationWrong": "Il n'efface pas les peurs, il aide à les traverser en sécurité.",
        "testTip": "Bettelheim : traverser les peurs."
      },
      {
        "type": "qcm",
        "natureId": "conte_fonctions",
        "prompt": "Psychanalyse des contes de fées de Bettelheim date de...",
        "options": [
          "1697",
          "1928",
          "1976"
        ],
        "answer": 2,
        "hint": "XXe siècle.",
        "explanationRight": "Exact ! 1976.",
        "explanationWrong": "1697 : Perrault. 1928 : Propp. Bettelheim : 1976.",
        "testTip": "Bettelheim, 1976."
      },
      {
        "type": "clickword",
        "natureId": "conte_fonctions",
        "prompt": "Clique sur la peur au cœur de Hansel et Gretel :",
        "tokens": [
          "La peur de l'abandon",
          "La peur du noir en classe",
          "La peur des examens",
          "La peur de la pluie"
        ],
        "correctIndex": 0,
        "hint": "Parents qui abandonnent leurs enfants.",
        "explanationRight": "Bien vu ! La peur de l'abandon, traversée dans le récit.",
        "explanationWrong": "Hansel et Gretel met en scène la peur de l'abandon.",
        "testTip": "Hansel : abandon."
      },
      {
        "type": "duel",
        "natureId": "conte_fonctions",
        "word": "fonction",
        "sentenceA": "Pourquoi la mer est-elle salée ? Un moulin magique y moud du sel sans fin.",
        "sentenceB": "Le méchant loup est puni, la fillette a appris à ne pas désobéir.",
        "prompt": "Dans quelle phrase le conte explique-t-il le monde ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Conte du pourquoi.",
        "explanationRight": "Exact ! Phrase A : conte étiologique, explication imaginaire.",
        "explanationWrong": "Phrase B relève de l'éducation morale. L'explication est en phrase A.",
        "testTip": "Pourquoi = expliquer."
      },
      {
        "type": "axes",
        "natureId": "conte_fonctions",
        "sentence": "Fonctions du conte.",
        "prompt": "Pour chaque effet, quelle fonction du conte ?",
        "axes": [
          {
            "label": "Origine d'un phénomène",
            "options": [
              "Transmission culturelle",
              "Explication du monde"
            ],
            "answer": 1
          },
          {
            "label": "Méchant puni, héros récompensé",
            "options": [
              "Éducation morale",
              "Catharsis"
            ],
            "answer": 0
          },
          {
            "label": "Références connues de tous",
            "options": [
              "Transmission culturelle",
              "Explication du monde"
            ],
            "answer": 0
          }
        ],
        "hint": "Culture, pourquoi, morale.",
        "explanationRight": "Parfait ! Transmission, explication, éducation morale.",
        "explanationWrong": "Références : transmission. Origine : explication. Punition : morale.",
        "testTip": "Transmettre, expliquer, éduquer."
      },
      {
        "type": "qcm",
        "natureId": "conte_fonctions",
        "prompt": "La morale n'est qu'une fonction du conte, car il sert aussi à...",
        "options": [
          "Transmettre une culture commune",
          "Remplacer les manuels",
          "Éviter la lecture"
        ],
        "answer": 0,
        "hint": "Références partagées.",
        "explanationRight": "Exact ! Transmission culturelle, explication, catharsis, en plus de la morale.",
        "explanationWrong": "Le conte transmet une culture commune, il ne remplace ni manuel ni lecture.",
        "testTip": "Morale et transmission."
      },
      {
        "type": "ardoise",
        "natureId": "conte_fonctions",
        "title": "Exercice sur ardoise — Fonctions du conte",
        "prompt": "Sur ton ardoise, écris de mémoire les quatre fonctions du conte, en 3 points : 1) les deux premières fonctions, avec un exemple pour chacune ; 2) la troisième fonction, avec un exemple ; 3) la quatrième fonction, avec son auteur et sa date.",
        "checklist": [
          "1. Transmission (culture et références communes) et éducation morale (héros récompensé, méchant puni), un exemple pour chacune",
          "2. Explication du monde : contes du pourquoi, origine des phénomènes, avec un exemple",
          "3. Catharsis : traverser ses peurs dans la sécurité du récit, Bettelheim, Psychanalyse des contes de fées, 1976"
        ],
        "tip": "Transmettre, éduquer, expliquer, rassurer : quatre verbes, dans cet ordre."
      }
    ]
  },
  {
    "id": 4,
    "title": "Le conte à l'école",
    "subtitle": "Lecture offerte, écrire, réseaux",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 4",
        "title": "Le conte en classe",
        "body": "En classe, le conte se lit, se comprend, s'écrit et se compare.\n\n• Lecture offerte : l'enseignant lit à voix haute.\nPlaisir, vocabulaire nouveau, imprégnation.\n• Compréhension : repérer les personnages et leurs buts,\nles cinq temps du schéma narratif, les formules, les répétitions.\n• Production d'écrit : inventer une suite, une autre fin,\nun autre point de vue.\n• Détournement : parodier un conte connu des élèves.\n• Réseau de contes : lire plusieurs versions d'un même récit,\npar exemple comparer Perrault et Grimm.\nCela construit une culture commune.\n\n• Vigilance : les fins d'origine sont parfois violentes,\nles versions édulcorées les adoucissent,\net les stéréotypes sont à discuter avec les élèves.\n\nÀ retenir : lire, comprendre, écrire, comparer, discuter.",
        "tip": "Lire, comprendre, écrire, comparer, discuter."
      },
      {
        "type": "qcm",
        "natureId": "conte_ecole",
        "prompt": "La lecture offerte sert d'abord à...",
        "options": [
          "Tester le déchiffrage",
          "Donner plaisir, vocabulaire et imprégnation",
          "Remplacer les récréations"
        ],
        "answer": 1,
        "hint": "L'enseignant lit, les élèves écoutent.",
        "explanationRight": "Exact ! Accès à des textes riches, plaisir et vocabulaire.",
        "explanationWrong": "Le déchiffrage se teste autrement. La lecture offerte nourrit plaisir et langage.",
        "testTip": "Lecture offerte : plaisir."
      },
      {
        "type": "qcm",
        "natureId": "conte_ecole",
        "prompt": "Un réseau de contes consiste à...",
        "options": [
          "Lire un seul conte très vite",
          "Lire plusieurs versions d'un même conte pour comparer",
          "Éviter les contes connus"
        ],
        "answer": 1,
        "hint": "Perrault contre Grimm, par exemple.",
        "explanationRight": "Exact ! Comparer les versions construit une culture commune.",
        "explanationWrong": "Un réseau compare plusieurs versions d'un même récit.",
        "testTip": "Réseau : comparer les versions."
      },
      {
        "type": "clickword",
        "natureId": "conte_ecole",
        "prompt": "Clique sur une activité de détournement :",
        "tokens": [
          "Raconter du point de vue du loup",
          "Copier le conte sans faute",
          "Compter les pages",
          "Colorier la couverture"
        ],
        "correctIndex": 0,
        "hint": "Inverser les rôles.",
        "explanationRight": "Bien vu ! Changer de point de vue détourne le conte connu.",
        "explanationWrong": "Le détournement inverse ou parodie un conte connu, comme raconter côté loup.",
        "testTip": "Détourner : inverser."
      },
      {
        "type": "duel",
        "natureId": "conte_ecole",
        "word": "activité",
        "sentenceA": "L'enseignant lit Cendrillon à voix haute, les élèves écoutent.",
        "sentenceB": "Les élèves écrivent la fin de Cendrillon du point de vue des sœurs.",
        "prompt": "Dans quelle phrase s'agit-il d'une lecture offerte ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Qui lit, qui écoute ?",
        "explanationRight": "Exact ! Phrase A : l'enseignant lit, lecture offerte.",
        "explanationWrong": "Phrase B est une production d'écrit. La lecture offerte est en phrase A.",
        "testTip": "Lecture offerte : enseignant lit."
      },
      {
        "type": "axes",
        "natureId": "conte_ecole",
        "sentence": "Activités autour du conte.",
        "prompt": "Pour chaque activité, quel travail sur le conte ?",
        "axes": [
          {
            "label": "Écrire une autre fin",
            "options": [
              "Compréhension",
              "Production d'écrit"
            ],
            "answer": 1
          },
          {
            "label": "Comparer Perrault et Grimm",
            "options": [
              "Réseau de versions",
              "Lecture offerte"
            ],
            "answer": 0
          },
          {
            "label": "Repérer les cinq temps",
            "options": [
              "Compréhension",
              "Production d'écrit"
            ],
            "answer": 0
          }
        ],
        "hint": "Comprendre, écrire, comparer.",
        "explanationRight": "Parfait ! Compréhension, production, réseau de versions.",
        "explanationWrong": "Cinq temps : compréhension. Autre fin : production. Comparer : réseau.",
        "testTip": "Comprendre, écrire, comparer."
      },
      {
        "type": "qcm",
        "natureId": "conte_ecole",
        "prompt": "Avant un détournement, il faut d'abord que les élèves...",
        "options": [
          "Connaissent bien le conte d'origine",
          "Oublient le conte d'origine",
          "Sachent dessiner"
        ],
        "answer": 0,
        "hint": "La parodie suppose l'original.",
        "explanationRight": "Exact ! Sans l'original connu, le détournement perd son sens.",
        "explanationWrong": "La parodie ne fonctionne que si l'original est connu.",
        "testTip": "Détournement suppose l'original."
      },
      {
        "type": "ardoise",
        "natureId": "conte_ecole",
        "title": "Exercice sur ardoise — Le conte à l'école",
        "prompt": "Sur ton ardoise, écris un court paragraphe argumenté : à quoi sert le conte à l'école primaire ? Trois arguments, un exemple par argument : 1) lire et comprendre ; 2) écrire et comparer ; 3) le point de vigilance à garder en classe.",
        "checklist": [
          "1. Lecture offerte (plaisir, vocabulaire) et compréhension (personnages, schéma narratif), avec un exemple",
          "2. Production d'écrit (suite, autre fin, détournement) et réseau de versions (comparer Perrault et Grimm), avec un exemple",
          "3. Vigilance : fins violentes des versions d'origine, stéréotypes à discuter, avec un exemple"
        ],
        "tip": "Trois arguments seulement : lire/comprendre, écrire/comparer, rester vigilant."
      }
    ]
  },
  {
    "id": 5,
    "title": "Merveilleux, culture, valeurs",
    "subtitle": "Formules, temps du récit, stéréotypes",
    "cards": [
      {
        "type": "memo",
        "tag": "Mémo — Étape 5",
        "title": "Merveilleux et culture commune",
        "body": "Le conte a ses formules, ses temps de récit et ses références partagées.\n\n• Formule d'ouverture : « Il était une fois ».\n• Formule de clôture : « Ils vécurent heureux ».\n• Temps et lieu indéterminés : ni date, ni lieu précis.\n• Imparfait : le décor et les habitudes.\n• Passé simple : les actions qui font avancer l'histoire.\n\n• Merveilleux : le surnaturel est accepté, sans étonnement.\n• Fantastique, au contraire : le surnaturel inquiète et fait douter.\n\n• Culture commune : des références partagées par tous,\nqui permettent de comprendre allusions et détournements.\n• Valeurs transmises : le courage et la ruse du petit.\n• Stéréotypes à interroger : la princesse passive,\nla marâtre méchante.\n\nÀ retenir : formules, imparfait / passé simple, merveilleux accepté, culture commune, recul critique.",
        "tip": "Formules, temps, merveilleux, culture, recul critique."
      },
      {
        "type": "qcm",
        "natureId": "conte_merveilleux",
        "prompt": "Le passé simple, dans un conte, sert à...",
        "options": [
          "Décrire le décor",
          "Faire avancer les actions",
          "Donner la morale"
        ],
        "answer": 1,
        "hint": "Un jour, il partit.",
        "explanationRight": "Exact ! Le passé simple enchaîne les actions.",
        "explanationWrong": "Décor : imparfait. Actions : passé simple.",
        "testTip": "Passé simple = actions."
      },
      {
        "type": "qcm",
        "natureId": "conte_merveilleux",
        "prompt": "Le fantastique se distingue du merveilleux parce que le surnaturel y...",
        "options": [
          "Est accepté sans étonnement",
          "Inquiète et fait douter",
          "Est toujours drôle"
        ],
        "answer": 1,
        "hint": "Irruption dans le réel.",
        "explanationRight": "Exact ! Dans le fantastique, le surnaturel inquiète ; dans le conte, il est normal.",
        "explanationWrong": "Accepté sans étonnement, c'est le merveilleux. Le fantastique fait douter.",
        "testTip": "Fantastique : doute, peur."
      },
      {
        "type": "clickword",
        "natureId": "conte_merveilleux",
        "prompt": "Clique sur la formule de clôture du conte :",
        "tokens": [
          "Il était une fois",
          "Ils vécurent heureux",
          "Mais un jour",
          "Soudain"
        ],
        "correctIndex": 1,
        "hint": "Équilibre retrouvé, fin heureuse.",
        "explanationRight": "Bien vu ! « Ils vécurent heureux » referme le conte.",
        "explanationWrong": "Ouverture : il était une fois. Clôture : ils vécurent heureux.",
        "testTip": "Clôture : vécurent heureux."
      },
      {
        "type": "duel",
        "natureId": "conte_merveilleux",
        "word": "temps du récit",
        "sentenceA": "Elle vivait dans une petite maison au bord de la forêt.",
        "sentenceB": "Un matin, elle partit porter une galette à sa grand-mère.",
        "prompt": "Dans quelle phrase l'imparfait pose-t-il le décor ?",
        "options": [
          "Phrase A",
          "Phrase B"
        ],
        "answer": 0,
        "hint": "Habitudes, arrière-plan.",
        "explanationRight": "Exact ! Phrase A : imparfait de décor et d'habitude.",
        "explanationWrong": "Phrase B est au passé simple, action. Le décor est en phrase A.",
        "testTip": "Imparfait = décor."
      },
      {
        "type": "axes",
        "natureId": "conte_culture",
        "sentence": "Valeurs et stéréotypes.",
        "prompt": "Pour chaque élément, valeur ou stéréotype à interroger ?",
        "axes": [
          {
            "label": "La princesse passive qui attend le prince",
            "options": [
              "Valeur transmise",
              "Stéréotype à interroger"
            ],
            "answer": 1
          },
          {
            "label": "La marâtre forcément méchante",
            "options": [
              "Valeur transmise",
              "Stéréotype à interroger"
            ],
            "answer": 1
          },
          {
            "label": "La ruse du petit contre le grand",
            "options": [
              "Valeur transmise",
              "Stéréotype à interroger"
            ],
            "answer": 0
          }
        ],
        "hint": "Courage et ruse contre rôles datés.",
        "explanationRight": "Parfait ! Ruse valorisée, princesse passive et marâtre à interroger.",
        "explanationWrong": "Ruse du petit : valeur. Princesse passive, marâtre : stéréotypes.",
        "testTip": "Valeurs et recul critique."
      },
      {
        "type": "qcm",
        "natureId": "conte_culture",
        "prompt": "Connaître les contes de référence permet de comprendre...",
        "options": [
          "Les allusions et les détournements",
          "Les tables de multiplication",
          "Les cartes de géographie"
        ],
        "answer": 0,
        "hint": "Culture commune partagée.",
        "explanationRight": "Exact ! Allusions, parodies et détournements supposent l'original connu.",
        "explanationWrong": "Les contes de référence éclairent allusions et détournements.",
        "testTip": "Culture commune utile."
      },
      {
        "type": "ardoise",
        "natureId": "conte_culture",
        "title": "Exercice sur ardoise — Culture et valeurs",
        "prompt": "Sur ton ardoise, en 3 points : 1) les deux formules du conte, ouverture et clôture ; 2) le rôle de l'imparfait et celui du passé simple ; 3) un stéréotype du conte à interroger en classe.",
        "checklist": [
          "1. « Il était une fois » (ouverture) et « Ils vécurent heureux » (clôture)",
          "2. Imparfait : décor et habitudes ; passé simple : actions qui avancent",
          "3. Un stéréotype à discuter : princesse passive ou marâtre méchante"
        ],
        "tip": "Formules, deux temps, un stéréotype : trois réponses courtes suffisent."
      }
    ]
  }
];

const PHRASES_EXAM_BANK_L2 = [
  {
    "natureId": "conte_perrault",
    "sentence": "Perrault publie ses contes en 1697.",
    "target": "1697",
    "prompt": "Le recueil s'intitule...",
    "options": [
      "Contes de l'enfance et du foyer",
      "Histoires ou contes du temps passé",
      "Morphologie du conte",
      "Psychanalyse des contes de fées"
    ],
    "answer": 1,
    "hint": "Contes de ma mère l'Oye.",
    "expRight": "Histoires ou contes du temps passé.",
    "expWrong": "Perrault, 1697.",
    "testTip": "Perrault 1697."
  },
  {
    "natureId": "conte_perrault",
    "sentence": "Barbe bleue interdit d'ouvrir le cabinet secret.",
    "target": "Barbe bleue",
    "prompt": "Ce conte est de...",
    "options": [
      "Grimm",
      "Perrault",
      "Andersen",
      "Bettelheim"
    ],
    "answer": 1,
    "hint": "1697.",
    "expRight": "Perrault.",
    "expWrong": "Barbe bleue : Perrault.",
    "testTip": "Barbe bleue Perrault."
  },
  {
    "natureId": "conte_perrault",
    "sentence": "La moralité de Perrault est écrite en vers.",
    "target": "moralité",
    "prompt": "Elle s'adresse...",
    "options": [
      "Aux seuls enfants",
      "Aussi aux adultes de la cour",
      "Aux imprimeurs",
      "À personne"
    ],
    "answer": 1,
    "hint": "Ironie mondaine.",
    "expRight": "Aussi aux adultes de la cour.",
    "expWrong": "Public de cour.",
    "testTip": "Moralité pour la cour."
  },
  {
    "natureId": "conte_perrault",
    "sentence": "Madame d'Aulnoy publie des Contes de fées.",
    "target": "d'Aulnoy",
    "prompt": "Elle popularise...",
    "options": [
      "Le schéma narratif",
      "L'expression conte de fées",
      "Le conte randonnée",
      "La fable"
    ],
    "answer": 1,
    "hint": "Fin du XVIIe siècle.",
    "expRight": "L'expression conte de fées.",
    "expWrong": "D'Aulnoy : conte de fées.",
    "testTip": "D'Aulnoy, fées."
  },
  {
    "natureId": "conte_grimm_andersen",
    "sentence": "Les Grimm publient leur recueil en 1812.",
    "target": "1812",
    "prompt": "Leur travail est d'abord un...",
    "options": [
      "Collectage de contes oraux",
      "Roman",
      "Traité de psychanalyse",
      "Recueil de fables"
    ],
    "answer": 0,
    "hint": "Folkloristes.",
    "expRight": "Collectage de l'oral allemand.",
    "expWrong": "Grimm collectent.",
    "testTip": "Grimm collectent."
  },
  {
    "natureId": "conte_grimm_andersen",
    "sentence": "Blanche-Neige croque la pomme empoisonnée.",
    "target": "Blanche-Neige",
    "prompt": "Ce conte est dans le recueil...",
    "options": [
      "De Perrault",
      "Des Grimm",
      "D'Andersen",
      "De La Fontaine"
    ],
    "answer": 1,
    "hint": "1812.",
    "expRight": "Des Grimm.",
    "expWrong": "Blanche-Neige : Grimm.",
    "testTip": "Blanche-Neige Grimm."
  },
  {
    "natureId": "conte_grimm_andersen",
    "sentence": "La Petite Sirène renonce à sa voix.",
    "target": "Petite Sirène",
    "prompt": "Son auteur est...",
    "options": [
      "Perrault",
      "Grimm",
      "Andersen",
      "Propp"
    ],
    "answer": 2,
    "hint": "Danois, XIXe siècle.",
    "expRight": "Andersen.",
    "expWrong": "Petite Sirène : Andersen.",
    "testTip": "Sirène Andersen."
  },
  {
    "natureId": "conte_grimm_andersen",
    "sentence": "Andersen invente ses contes, souvent mélancoliques.",
    "target": "mélancoliques",
    "prompt": "On parle pour lui de conte...",
    "options": [
      "Oral",
      "Littéraire, d'auteur",
      "Étiologique",
      "Randonnée"
    ],
    "answer": 1,
    "hint": "Signé, style personnel.",
    "expRight": "Littéraire, d'auteur.",
    "expWrong": "Andersen : conte d'auteur.",
    "testTip": "Andersen auteur."
  },
  {
    "natureId": "conte_fonctions",
    "sentence": "Bettelheim publie Psychanalyse des contes de fées en 1976.",
    "target": "1976",
    "prompt": "Selon lui, le conte aide l'enfant à...",
    "options": [
      "Éviter les peurs",
      "Traverser ses peurs",
      "Oublier l'école",
      "Apprendre à compter"
    ],
    "answer": 1,
    "hint": "Catharsis.",
    "expRight": "Traverser ses peurs en sécurité.",
    "expWrong": "Bettelheim : catharsis.",
    "testTip": "Bettelheim 1976."
  },
  {
    "natureId": "conte_fonctions",
    "sentence": "Hansel et Gretel met en scène la peur de l'abandon.",
    "target": "abandon",
    "prompt": "Cette peur traversée relève de la fonction...",
    "options": [
      "Étiologique",
      "De catharsis",
      "De collectage",
      "De parodie"
    ],
    "answer": 1,
    "hint": "Angoisse mise à distance.",
    "expRight": "Catharsis.",
    "expWrong": "Catharsis des peurs.",
    "testTip": "Catharsis."
  },
  {
    "natureId": "conte_fonctions",
    "sentence": "Le méchant est puni, le héros récompensé.",
    "target": "puni",
    "prompt": "Cette fin relève de la fonction...",
    "options": [
      "Morale",
      "Étiologique",
      "Orale",
      "Descriptive"
    ],
    "answer": 0,
    "hint": "Leçon du récit.",
    "expRight": "Éducation morale.",
    "expWrong": "Morale montrée par la fin.",
    "testTip": "Morale par la fin."
  },
  {
    "natureId": "conte_fonctions",
    "sentence": "Tous connaissent le Petit Chaperon rouge.",
    "target": "connaissent",
    "prompt": "Cette référence partagée relève de la...",
    "options": [
      "Transmission culturelle",
      "Fable",
      "Nouvelle",
      "Légende locale"
    ],
    "answer": 0,
    "hint": "Culture commune.",
    "expRight": "Transmission culturelle.",
    "expWrong": "Références communes transmises.",
    "testTip": "Culture commune."
  },
  {
    "natureId": "conte_ecole",
    "sentence": "L'enseignant lit un conte, les élèves écoutent.",
    "target": "lit",
    "prompt": "Cette activité est...",
    "options": [
      "Un test",
      "Une lecture offerte",
      "Une dictée",
      "Un détournement"
    ],
    "answer": 1,
    "hint": "Plaisir, imprégnation.",
    "expRight": "Lecture offerte.",
    "expWrong": "Enseignant lit : lecture offerte.",
    "testTip": "Lecture offerte."
  },
  {
    "natureId": "conte_ecole",
    "sentence": "Les élèves comparent Perrault et Grimm.",
    "target": "comparent",
    "prompt": "Ce travail en réseau sert à...",
    "options": [
      "Comparer les versions",
      "Éviter de lire",
      "Compter les mots",
      "Copier le texte"
    ],
    "answer": 0,
    "hint": "Culture commune.",
    "expRight": "Comparer les versions.",
    "expWrong": "Réseau : comparer.",
    "testTip": "Réseau compare."
  },
  {
    "natureId": "conte_merveilleux",
    "sentence": "Elle vivait dans une maison au bord de la forêt.",
    "target": "vivait",
    "prompt": "L'imparfait, ici, pose...",
    "options": [
      "L'action",
      "Le décor",
      "La morale",
      "Le dialogue"
    ],
    "answer": 1,
    "hint": "Arrière-plan.",
    "expRight": "Le décor.",
    "expWrong": "Imparfait : décor.",
    "testTip": "Imparfait décor."
  },
  {
    "natureId": "conte_merveilleux",
    "sentence": "Un matin, elle partit chez sa grand-mère.",
    "target": "partit",
    "prompt": "Le passé simple, ici, fait...",
    "options": [
      "Le décor",
      "Avancer l'action",
      "La morale",
      "La description"
    ],
    "answer": 1,
    "hint": "Événement.",
    "expRight": "Avancer l'action.",
    "expWrong": "Passé simple : actions.",
    "testTip": "Passé simple action."
  },
  {
    "natureId": "conte_merveilleux",
    "sentence": "Le surnaturel inquiète et fait douter le héros.",
    "target": "inquiète",
    "prompt": "On est alors dans le registre...",
    "options": [
      "Merveilleux",
      "Fantastique",
      "Réaliste",
      "Comique"
    ],
    "answer": 1,
    "hint": "Irruption dans le réel.",
    "expRight": "Fantastique.",
    "expWrong": "Fantastique : doute et peur.",
    "testTip": "Fantastique inquiète."
  },
  {
    "natureId": "conte_culture",
    "sentence": "La princesse passive attend d'être sauvée par le prince.",
    "target": "passive",
    "prompt": "En classe, ce trait est à traiter comme...",
    "options": [
      "Une vérité",
      "Un stéréotype à interroger",
      "Une règle de grammaire",
      "Un fait historique"
    ],
    "answer": 1,
    "hint": "Rôles de genre datés.",
    "expRight": "Stéréotype à interroger.",
    "expWrong": "Stéréotypes à discuter.",
    "testTip": "Recul critique."
  },
  {
    "natureId": "conte_culture",
    "sentence": "Le loup gentil de cet album fait rire les élèves.",
    "target": "gentil",
    "prompt": "Ce rire suppose qu'ils connaissent...",
    "options": [
      "Le conte d'origine",
      "La grammaire",
      "La géographie",
      "Le calcul"
    ],
    "answer": 0,
    "hint": "Parodie.",
    "expRight": "Le conte d'origine.",
    "expWrong": "Détournement suppose l'original.",
    "testTip": "Original d'abord."
  },
  {
    "natureId": "conte_ecole",
    "sentence": "Écrire la fin du point de vue du loup.",
    "target": "point de vue",
    "prompt": "Cette activité relève de la...",
    "options": [
      "Lecture offerte",
      "Production d'écrit",
      "Dictée",
      "Compréhension orale seule"
    ],
    "answer": 1,
    "hint": "Détournement écrit.",
    "expRight": "Production d'écrit.",
    "expWrong": "Écrire : production.",
    "testTip": "Produire un écrit."
  }
];

const PHRASES_EXAM_BANK_L2_S2 = [
  {
    "natureId": "conte_perrault",
    "sentence": "Cendrillon perd sa pantoufle de verre.",
    "target": "Cendrillon",
    "prompt": "Ce conte est dans le recueil de...",
    "options": [
      "Perrault",
      "Andersen",
      "Bettelheim",
      "Propp"
    ],
    "answer": 0,
    "hint": "1697.",
    "expRight": "Perrault.",
    "expWrong": "Cendrillon : Perrault.",
    "testTip": "Cendrillon Perrault."
  },
  {
    "natureId": "conte_perrault",
    "sentence": "Le Petit Poucet sème des cailloux blancs.",
    "target": "Poucet",
    "prompt": "Son auteur de référence est...",
    "options": [
      "Grimm",
      "Perrault",
      "Andersen",
      "La Fontaine"
    ],
    "answer": 1,
    "hint": "Mère l'Oye.",
    "expRight": "Perrault.",
    "expWrong": "Poucet : Perrault.",
    "testTip": "Poucet Perrault."
  },
  {
    "natureId": "conte_grimm_andersen",
    "sentence": "Hansel et Gretel trouvent une maison en pain d'épices.",
    "target": "Hansel",
    "prompt": "Ce conte est chez...",
    "options": [
      "Perrault",
      "Grimm",
      "Andersen",
      "D'Aulnoy"
    ],
    "answer": 1,
    "hint": "1812.",
    "expRight": "Grimm.",
    "expWrong": "Hansel : Grimm.",
    "testTip": "Hansel Grimm."
  },
  {
    "natureId": "conte_grimm_andersen",
    "sentence": "Le Vilain Petit Canard devient un cygne.",
    "target": "Canard",
    "prompt": "Ce conte est d'...",
    "options": [
      "Andersen",
      "Perrault",
      "Grimm",
      "Propp"
    ],
    "answer": 0,
    "hint": "Danois.",
    "expRight": "Andersen.",
    "expWrong": "Canard : Andersen.",
    "testTip": "Canard Andersen."
  },
  {
    "natureId": "conte_grimm_andersen",
    "sentence": "La Reine des neiges emmène Kay dans son palais de glace.",
    "target": "Reine des neiges",
    "prompt": "Son auteur est...",
    "options": [
      "Grimm",
      "Andersen",
      "Perrault",
      "Bettelheim"
    ],
    "answer": 1,
    "hint": "XIXe siècle danois.",
    "expRight": "Andersen.",
    "expWrong": "Reine des neiges : Andersen.",
    "testTip": "Neiges Andersen."
  },
  {
    "natureId": "conte_fonctions",
    "sentence": "Pourquoi la mer est-elle salée ?",
    "target": "Pourquoi",
    "prompt": "Cette question relève du conte...",
    "options": [
      "Étiologique",
      "Randonnée",
      "D'avertissement",
      "Littéraire"
    ],
    "answer": 0,
    "hint": "Explication imaginaire.",
    "expRight": "Étiologique.",
    "expWrong": "Pourquoi : étiologique.",
    "testTip": "Pourquoi explique."
  },
  {
    "natureId": "conte_fonctions",
    "sentence": "Le héros généreux est récompensé à la fin.",
    "target": "généreux",
    "prompt": "La valeur ainsi transmise est...",
    "options": [
      "La ruse seule",
      "La générosité",
      "La force",
      "La richesse"
    ],
    "answer": 1,
    "hint": "Leçon du récit.",
    "expRight": "La générosité.",
    "expWrong": "Valeurs transmises par le conte.",
    "testTip": "Valeurs du conte."
  },
  {
    "natureId": "conte_ecole",
    "sentence": "Repérer les cinq temps d'un conte lu en classe.",
    "target": "cinq temps",
    "prompt": "Ce travail relève de la...",
    "options": [
      "Compréhension du récit",
      "Dictée",
      "Calligraphie",
      "Récréation"
    ],
    "answer": 0,
    "hint": "Schéma narratif.",
    "expRight": "Compréhension du récit.",
    "expWrong": "Schéma : compréhension.",
    "testTip": "Comprendre la structure."
  },
  {
    "natureId": "conte_ecole",
    "sentence": "Certaines fins d'origine sont très violentes.",
    "target": "violentes",
    "prompt": "L'enseignant doit donc...",
    "options": [
      "Les cacher toujours",
      "Choisir les versions en connaissance de cause",
      "Interdire les contes",
      "Lire sans préparer"
    ],
    "answer": 1,
    "hint": "Vigilance pédagogique.",
    "expRight": "Choisir en connaissance de cause.",
    "expWrong": "Vigilance sur les versions.",
    "testTip": "Choisir les versions."
  },
  {
    "natureId": "conte_merveilleux",
    "sentence": "Il était une fois, dans un royaume lointain.",
    "target": "lointain",
    "prompt": "Temps et lieu du conte sont...",
    "options": [
      "Précis",
      "Indéterminés",
      "Historiques",
      "Actuels"
    ],
    "answer": 1,
    "hint": "Universel.",
    "expRight": "Indéterminés.",
    "expWrong": "Indétermination du conte.",
    "testTip": "Indéterminé."
  },
  {
    "natureId": "conte_merveilleux",
    "sentence": "Une citrouille devient carrosse, personne ne s'étonne.",
    "target": "citrouille",
    "prompt": "On est dans le registre...",
    "options": [
      "Fantastique",
      "Merveilleux",
      "Réaliste",
      "Policier"
    ],
    "answer": 1,
    "hint": "Surnaturel normal.",
    "expRight": "Merveilleux.",
    "expWrong": "Merveilleux accepté.",
    "testTip": "Merveilleux normal."
  },
  {
    "natureId": "conte_culture",
    "sentence": "La marâtre est forcément méchante dans ce conte.",
    "target": "marâtre",
    "prompt": "Ce trait répété est un...",
    "options": [
      "Stéréotype",
      "Schéma narratif",
      "Connecteur",
      "Temps verbal"
    ],
    "answer": 0,
    "hint": "À interroger.",
    "expRight": "Stéréotype.",
    "expWrong": "Marâtre méchante : stéréotype.",
    "testTip": "Stéréotype."
  },
  {
    "natureId": "conte_culture",
    "sentence": "La ruse du petit triomphe de la force de l'ogre.",
    "target": "ruse",
    "prompt": "Cette issue transmet une valeur de...",
    "options": [
      "Force brute",
      "Ruse et courage",
      "Richesse",
      "Obéissance aveugle"
    ],
    "answer": 1,
    "hint": "Petit contre grand.",
    "expRight": "Ruse et courage.",
    "expWrong": "Valeurs du conte.",
    "testTip": "Ruse valorisée."
  },
  {
    "natureId": "conte_perrault",
    "sentence": "Les Contes de ma mère l'Oye datent de 1697.",
    "target": "1697",
    "prompt": "Leur auteur est...",
    "options": [
      "Grimm",
      "Perrault",
      "Andersen",
      "Propp"
    ],
    "answer": 1,
    "hint": "XVIIe siècle.",
    "expRight": "Perrault.",
    "expWrong": "Mère l'Oye : Perrault.",
    "testTip": "Mère l'Oye Perrault."
  },
  {
    "natureId": "conte_grimm_andersen",
    "sentence": "Les Grimm réécrivent les contes collectés pour les familles.",
    "target": "réécrivent",
    "prompt": "Le passage de l'oral à l'écrit...",
    "options": [
      "Ne change rien",
      "Stabilise et adapte le récit",
      "Supprime le merveilleux",
      "Interdit les variantes"
    ],
    "answer": 1,
    "hint": "Version fixée parmi d'autres.",
    "expRight": "Stabilise et adapte.",
    "expWrong": "Écrit : stabilisation, adaptation.",
    "testTip": "Oral vers écrit."
  },
  {
    "natureId": "conte_ecole",
    "sentence": "Un détournement parodie un conte connu.",
    "target": "parodie",
    "prompt": "Il ne fonctionne que si les élèves...",
    "options": [
      "Connaissent l'original",
      "Ignorent l'original",
      "Savent dessiner",
      "Ont fini leurs devoirs"
    ],
    "answer": 0,
    "hint": "Culture commune.",
    "expRight": "Connaissent l'original.",
    "expWrong": "Original connu d'abord.",
    "testTip": "Original d'abord."
  }
];

const ALL_SHEETS = [...NATURES_SHEETS, ...PHRASES_SHEETS];
const NATURES_SHEET_IDS = new Set(NATURES_SHEETS.map((s) => s.id));
const PHRASES_SHEET_IDS = new Set(PHRASES_SHEETS.map((s) => s.id));


// ============================================================================
// 5. UTILITAIRES, MARKDOWN PROPRE, PARSEUR [[QCM]] & GEMINI API
// ============================================================================

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


// Mélange l'ordre des réponses d'une carte pour éviter tout motif prévisible
// (ex. alternance régulière dérivation/composition dans les classements).
function shuffleCard(card) {
  if (!card || typeof card !== 'object') return card;
  if (card.type === 'axes' && Array.isArray(card.axes)) {
    return {
      ...card,
      axes: shuffle(card.axes).map((ax) => {
        if (!Array.isArray(ax.options)) return ax;
        const order = shuffle(ax.options.map((_, i) => i));
        return { ...ax, options: order.map((i) => ax.options[i]), answer: order.indexOf(ax.answer) };
      })
    };
  }
  if (card.type === 'duel' && card.sentenceA && card.sentenceB) {
    if (Math.random() >= 0.5) return card;
    const swapAB = (s) => (typeof s === 'string'
      ? s.replace(/phrase A/g, 'phrase ').replace(/phrase B/g, 'phrase A').replace(/phrase /g, 'phrase B')
         .replace(/Phrase A/g, 'Phrase ').replace(/Phrase B/g, 'Phrase A').replace(/Phrase /g, 'Phrase B')
      : s);
    return {
      ...card,
      sentenceA: card.sentenceB,
      sentenceB: card.sentenceA,
      answer: card.answer === 0 ? 1 : 0,
      prompt: swapAB(card.prompt),
      hint: swapAB(card.hint),
      explanationRight: swapAB(card.explanationRight),
      explanationWrong: swapAB(card.explanationWrong),
      testTip: swapAB(card.testTip)
    };
  }
  if (Array.isArray(card.options) && typeof card.answer === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), answer: order.indexOf(card.answer) };
  }
  if (Array.isArray(card.options) && typeof card.correctIndex === 'number') {
    const order = shuffle(card.options.map((_, i) => i));
    return { ...card, options: order.map((i) => card.options[i]), correctIndex: order.indexOf(card.correctIndex) };
  }
  return card;
}

function renderHighlighted(sentence, target) {
  if (!target || !sentence) return sentence;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'");
  const sentenceNorm = norm(sentence);
  // Candidats : cible exacte, cible sans tirets de morphème (spir-, dé-, -ons), puis chaque mot de la cible
  const clean = target.replace(/^-+|-+$/g, '').trim();
  const candidates = [target, clean, ...clean.split(/\s+/)].filter((c) => c && c.length >= 2);
  for (const cand of candidates) {
    const idx = sentenceNorm.indexOf(norm(cand));
    if (idx === -1) continue;
    // Étendre aux lettres du mot entier quand la cible est un morphème interne (spir- dans Respirer)
    let start = idx;
    let end = idx + cand.length;
    if (cand !== target || target.includes('-')) {
      while (start > 0 && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[start - 1])) start--;
      while (end < sentence.length && /[A-Za-zÀ-ÖØ-öø-ÿ'-]/.test(sentence[end])) end++;
    }
    return (
      <>
        {sentence.slice(0, start)}
        <span className="inline-block px-2 py-0.5 mx-0.5 rounded-lg bg-indigo-100/90 text-indigo-950 font-semibold underline decoration-indigo-400 decoration-2 underline-offset-4">
          {sentence.slice(start, end)}
        </span>
        {sentence.slice(end)}
      </>
    );
  }
  return sentence;
}

function renderEqualHighlighted(sentence) {
  if (!sentence) return null;
  const parts = sentence.split(/(==[^=]+==)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('==') && part.endsWith('==')) {
      return (
        <span
          key={idx}
          className="inline-block px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold"
        >
          {part.slice(2, -2)}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

// Parseur Markdown React propre : aucun astérisque brut (* ou **) ne s'affiche jamais
function renderInlineMarkdown(text) {
  if (!text) return null;
  const tokenRegex = /(\*\*[^*]+\*\*|==[^=]+==|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx} className="font-semibold text-[#1C1917]">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('==') && part.endsWith('==') && part.length > 4) {
      return (
        <span key={idx} className="px-1.5 py-0.5 mx-0.5 rounded-md bg-indigo-100 text-indigo-950 font-semibold">
          {part.slice(2, -2)}
        </span>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded bg-stone-200/70 text-indigo-900 font-mono text-[11px]">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx} className="italic">{part.slice(1, -1)}</em>;
    }
    // Nettoie tout astérisque isolé éventuel
    return <span key={idx}>{part.replace(/\*\*/g, '')}</span>;
  });
}


// Convertit la notation LaTeX éventuelle de l'IA ($\\rightarrow$, etc.) en symboles Unicode lisibles
function cleanLatexText(text) {
  if (!text || typeof text !== 'string') return text;
  const symbols = {
    rightarrow: '→', leftarrow: '←', leftrightarrow: '↔',
    Rightarrow: '⇒', Leftarrow: '⇐', Leftrightarrow: '⇔',
    to: '→', gets: '←', mapsto: '↦', longrightarrow: '⟶',
    times: '×', cdot: '·', div: '÷', pm: '±', mp: '∓',
    leq: '≤', le: '≤', geq: '≥', ge: '≥', neq: '≠', ne: '≠',
    approx: '≈', equiv: '≡', sim: '∼', propto: '∝',
    infty: '∞', partial: '∂', nabla: '∇', sqrt: '√',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε',
    theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', phi: 'φ', omega: 'ω',
    Delta: 'Δ', Sigma: 'Σ', Pi: 'Π', Omega: 'Ω',
    in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩',
    forall: '∀', exists: '∃', emptyset: '∅',
    degree: '°', circ: '°', percent: '%', euro: '€',
    ldots: '…', cdots: '…', dots: '…',
    checkmark: '✓', times_: '✗'
  };
  let out = text;
  // \frac{a}{b} -> a/b ; \text{...}, \textbf{...}, \textit{...} -> contenu
  out = out.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  out = out.replace(/\\(?:text|textbf|textit|mathrm|mathbf|mathit|operatorname|boxed)\{([^{}]*)\}/g, '$1');
  // symboles connus
  out = out.replace(/\\([A-Za-z]+)/g, (m, name) => (name in symbols ? symbols[name] : m));
  // délimiteurs mathématiques
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, '$1');
  out = out.replace(/\$([^$\n]*)\$/g, '$1');
  out = out.replace(/\\\(([\s\S]*?)\\\)/g, '$1');
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, '$1');
  // exposants / indices simples : x^2 -> x², x_1 -> x₁ (chiffres uniquement)
  const sup = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  const sub = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
  out = out.replace(/\^\{?([0-9-]+)\}?/g, (m, d) => d.split('').map((c) => sup[c] || c).join(''));
  out = out.replace(/_\{?([0-9]+)\}?/g, (m, d) => d.split('').map((c) => sub[c] || c).join(''));
  // accolades restantes de regroupement LaTeX
  out = out.replace(/\\([{}%$#&_])/g, '$1');
  return out;
}

function MarkdownText({ text }) {
  if (!text) return null;
  text = cleanLatexText(text);
  const lines = text.split('\n');
  const elements = [];
  let listItems = [];
  let listType = null;

  const flushList = (keyPrefix) => {
    if (listItems.length === 0) return;
    if (listType === 'ol') {
      elements.push(
        <ol key={`ol_${keyPrefix}`} className="list-decimal list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ol>
      );
    } else {
      elements.push(
        <ul key={`ul_${keyPrefix}`} className="list-disc list-inside space-y-1 my-1.5 pl-1">
          {listItems.map((item, i) => (
            <li key={i} className="leading-relaxed">{renderInlineMarkdown(item)}</li>
          ))}
        </ul>
      );
    }
    listItems = [];
    listType = null;
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      elements.push(<div key={`sp_${idx}`} className="h-1.5" />);
      return;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
    if (headingMatch) {
      flushList(idx);
      elements.push(
        <div key={`h_${idx}`} className="font-bold text-[#1C1917] text-xs mt-1.5 mb-0.5">
          {renderInlineMarkdown(headingMatch[1])}
        </div>
      );
      return;
    }

    const ulMatch = line.match(/^[-•*]\s+(.*)$/);
    if (ulMatch) {
      if (listType === 'ol') flushList(idx);
      listType = 'ul';
      listItems.push(ulMatch[1]);
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.*)$/);
    if (olMatch) {
      if (listType === 'ul') flushList(idx);
      listType = 'ol';
      listItems.push(olMatch[1]);
      return;
    }

    flushList(idx);
    elements.push(
      <p key={`p_${idx}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  flushList('end');
  return <div className="space-y-1">{elements}</div>;
}

// Parseur de blocs [[QCM]] ... [[/QCM]] générés à la volée par Gemini
function parseAssistantResponse(rawText) {
  rawText = cleanLatexText(rawText || '');
  const segments = [];
  const regex = /\[\[QCM\]\]([\s\S]*?)\[\[\/QCM\]\]/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(rawText)) !== null) {
    const before = rawText.slice(lastIndex, match.index).trim();
    if (before) segments.push({ type: 'text', content: before });

    const block = match[1];
    const getField = (name) => {
      const m = block.match(new RegExp(`${name}\\s*:\\s*([\\s\\S]*?)(?=\\n(?:QUESTION|PHRASE|OPTIONS|REPONSE|NATURE|EXPLICATION)\\s*:|$)`, 'i'));
      return m ? m[1].trim() : '';
    };

    const question = getField('QUESTION');
    const phrase = getField('PHRASE');
    const optionsRaw = getField('OPTIONS');
    const reponseRaw = getField('REPONSE');
    const nature = getField('NATURE');
    const explication = getField('EXPLICATION');

    const options = optionsRaw
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean);
    const correctIndex = parseInt(reponseRaw, 10);

    if (question && options.length >= 2 && !Number.isNaN(correctIndex) && correctIndex >= 0 && correctIndex < options.length) {
      segments.push({
        type: 'qcm',
        qcm: shuffleCard({ question, phrase, options, correctIndex, nature: nature || 'Général', explication })
      });
    } else {
      segments.push({ type: 'text', content: block.trim() });
    }
    lastIndex = regex.lastIndex;
  }

  const after = rawText.slice(lastIndex).trim();
  if (after) segments.push({ type: 'text', content: after });

  if (segments.length === 0) {
    segments.push({ type: 'text', content: rawText.trim() });
  }
  return segments;
}



function formatAxesSummary(axes, selection = null) {
  if (!Array.isArray(axes)) return '';
  const labels = [];
  axes.forEach((ax, idx) => {
    const chosenIdx = selection ? selection[idx] : ax.answer;
    if (chosenIdx === undefined) return;
    if (ax.optional && chosenIdx === 0) return;
    const val = ax.options?.[chosenIdx];
    if (val) labels.push(val);
  });
  return labels.length > 0 ? labels.join(' · ') : 'Aucune';
}


function mapNatureNameToId(name, topic = 'natures') {
  if (!name) return 'general';
  const n = name.toLowerCase();
  if (n.includes('perrault')) return 'conte_perrault';
  if (n.includes('grimm') || n.includes('andersen')) return 'conte_grimm_andersen';
  if (n.includes('propp') || n.includes('actant') || n.includes('greimas')) return 'conte_actantiel';
  if (n.includes('schéma') || n.includes('schema')) return 'conte_schema';
  if (n.includes('école') || n.includes('classe') || n.includes('bettelheim')) return 'conte_ecole';
  if (n.includes('fonction')) return 'conte_fonctions';
  if (n.includes('version')) return 'conte_versions';
  return topic === 'phrases' ? 'conte_perrault' : 'conte_definition';
}



const LEGACY_STORAGE_KEY = 'contemaitre_zen_v3';
const STORAGE_KEY = 'contemaitre_zen_v4';
const TOPIC_STORAGE_KEY = 'contemaitre_topic_v1';

const API_KEY_STORAGE = 'grammamaitre_gemini_api_key_v1';
const P2P_PREFIX = 'grammamaitre-key-v1-';

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

function saveApiKey(key) {
  try {
    if (key) localStorage.setItem(API_KEY_STORAGE, key.trim());
    else localStorage.removeItem(API_KEY_STORAGE);
  } catch {
    // ignore
  }
}

function generateP2PCode(length = 5) {
  // Alphabet sans caractères ambigus (0/O, 1/I/L)
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let out = '';
  const arr = new Uint32Array(length);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(arr);
    for (let i = 0; i < length; i++) out += chars[arr[i] % chars.length];
  } else {
    for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

function detectDeviceLabel() {
  if (typeof navigator === 'undefined') return 'Appareil inconnu';
  const ua = navigator.userAgent || '';
  if (/iPhone/i.test(ua)) return 'iPhone';
  if (/iPad/i.test(ua)) return 'iPad';
  if (/Android/i.test(ua)) return 'Mobile Android';
  if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
  if (/Windows/i.test(ua)) return 'PC Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Appareil mobile / web';
}

let peerJsLoaderPromise = null;
function loadPeerJS() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Navigateur requis'));
  if (window.Peer) return Promise.resolve(window.Peer);
  if (peerJsLoaderPromise) return peerJsLoaderPromise;

  const urls = [
    'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
    'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
  ];

  peerJsLoaderPromise = new Promise((resolve, reject) => {
    const tryLoad = (idx) => {
      if (idx >= urls.length) {
        peerJsLoaderPromise = null;
        reject(new Error('Impossible de charger le module P2P (vérifie ta connexion internet).'));
        return;
      }
      const script = document.createElement('script');
      script.src = urls[idx];
      script.async = true;
      script.onload = () => {
        if (window.Peer) resolve(window.Peer);
        else tryLoad(idx + 1);
      };
      script.onerror = () => tryLoad(idx + 1);
      document.head.appendChild(script);
    };
    tryLoad(0);
  });

  return peerJsLoaderPromise;
}

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' },
      { urls: 'stun:global.stun.twilio.com:3478' }
    ]
  }
};

// --- Double techno : Relais HTTPS/SSE chiffré de bout en bout (AES-GCM via Web Crypto) ---
async function deriveRelayContext(code) {
  const clean = code.trim().toUpperCase();
  const enc = new TextEncoder();
  let topicHash = '';
  let cryptoKey = null;

  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const hashBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-topic-v2-${clean}`));
    topicHash = Array.from(new Uint8Array(hashBuf))
      .slice(0, 12)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    const keyBuf = await window.crypto.subtle.digest('SHA-256', enc.encode(`gm-relay-aes-v2-${clean}`));
    cryptoKey = await window.crypto.subtle.importKey('raw', keyBuf, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
  } else {
    // Fallback simple si contexte non-HTTPS
    topicHash = `fallback-${clean.toLowerCase()}`;
  }

  return { topic: `gm-key-${topicHash}`, cryptoKey };
}

async function encryptRelayMessage(cryptoKey, payloadObj) {
  const json = JSON.stringify(payloadObj);
  if (!cryptoKey || !window.crypto?.subtle) {
    return `plain:${btoa(unescape(encodeURIComponent(json)))}`;
  }
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder().encode(json);
  const cipherBuf = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, enc);
  const combined = new Uint8Array(iv.length + cipherBuf.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuf), iv.length);
  let bin = '';
  for (let i = 0; i < combined.length; i++) bin += String.fromCharCode(combined[i]);
  return `aes:${btoa(bin)}`;
}

async function decryptRelayMessage(cryptoKey, rawStr) {
  if (!rawStr || typeof rawStr !== 'string') return null;
  try {
    if (rawStr.startsWith('plain:')) {
      return JSON.parse(decodeURIComponent(escape(atob(rawStr.slice(6)))));
    }
    if (rawStr.startsWith('aes:') && cryptoKey && window.crypto?.subtle) {
      const bin = atob(rawStr.slice(4));
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const iv = bytes.slice(0, 12);
      const data = bytes.slice(12);
      const plainBuf = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv }, cryptoKey, data);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    }
  } catch {
    return null;
  }
  return null;
}


let mqttLoaderPromise = null;
function loadMqtt() {
  if (window.mqtt) return Promise.resolve(window.mqtt);
  if (mqttLoaderPromise) return mqttLoaderPromise;
  mqttLoaderPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js';
    s.onload = () => window.mqtt ? resolve(window.mqtt) : reject(new Error('mqtt'));
    s.onerror = () => { mqttLoaderPromise = null; reject(new Error('mqtt')); };
    document.head.appendChild(s);
  });
  return mqttLoaderPromise;
}
let sharedMqttClient = null;
async function getMqttClient() {
  const mqtt = await loadMqtt();
  if (sharedMqttClient && sharedMqttClient.connected) return sharedMqttClient;
  const client = mqtt.connect('wss://public.cloud.shiftr.io:443', { username: 'public', password: 'public', clientId: 'gm_' + Math.random().toString(36).slice(2, 12), reconnectPeriod: 2000, connectTimeout: 8000 });
  sharedMqttClient = client;
  await new Promise((resolve, reject) => { client.once('connect', resolve); client.once('error', reject); setTimeout(() => reject(new Error('mqtt timeout')), 9000); });
  return client;
}
async function subscribeRelay(topic, cryptoKey, onPayload) {
  const client = await getMqttClient();
  const fullTopic = 'gm-key-relay/' + topic;
  client.subscribe(fullTopic);
  const handler = async (tpc, msg) => {
    if (tpc !== fullTopic) return;
    const payload = await decryptRelayMessage(cryptoKey, msg.toString());
    if (payload) onPayload(payload);
  };
  client.on('message', handler);
  return { close: () => { try { client.unsubscribe(fullTopic); client.removeListener('message', handler); } catch {} } };
}

async function sendRelayMessage(topic, cryptoKey, payloadObj) {
  const body = await encryptRelayMessage(cryptoKey, payloadObj);
  const client = await getMqttClient();
  await new Promise((resolve, reject) => client.publish('gm-key-relay/' + topic, body, { qos: 1 }, (e) => e ? reject(e) : resolve()));
}



const DEFAULT_TOPIC_PROGRESS = {
  completedSteps: [],
  bestExamL1: null,
  bestExamL2: null,
  stats: {},
  recentErrors: []
};

const DEFAULT_EVAL_META = {
  attempts: 0,
  bestScore: null,
  lastScore: null,
  seenSentences: []
};

const DEFAULT_ALL_PROGRESS = {
  natures: { ...DEFAULT_TOPIC_PROGRESS },
  phrases: { ...DEFAULT_TOPIC_PROGRESS },
  evaluations: {
    natures: { ...DEFAULT_EVAL_META },
    phrases: { ...DEFAULT_EVAL_META },
    general: { ...DEFAULT_EVAL_META }
  }
};

function normalizeTopicProgress(raw) {
  return { ...DEFAULT_TOPIC_PROGRESS, ...(raw || {}) };
}

function normalizeEvalMeta(raw, legacyBest = null, legacyHistory = []) {
  const base = { ...DEFAULT_EVAL_META, ...(raw || {}) };
  if (!Array.isArray(base.seenSentences)) base.seenSentences = [];
  if (base.bestScore === null && typeof legacyBest === 'number') {
    base.bestScore = legacyBest;
  }
  if (base.attempts === 0 && (typeof legacyBest === 'number' || (Array.isArray(legacyHistory) && legacyHistory.length > 0))) {
    base.attempts = Math.max(1, Array.isArray(legacyHistory) ? legacyHistory.length : 0);
  }
  return base;
}

function loadAllProgress() {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4);
      const nat = normalizeTopicProgress(parsed.natures);
      const phr = normalizeTopicProgress(parsed.phrases);
      const evals = parsed.evaluations || {};
      return {
        natures: nat,
        phrases: phr,
        evaluations: {
          natures: normalizeEvalMeta(evals.natures, parsed.natures?.bestExamL2, parsed.natures?.examHistory?.l2),
          phrases: normalizeEvalMeta(evals.phrases, parsed.phrases?.bestExamL2, parsed.phrases?.examHistory?.l2),
          general: normalizeEvalMeta(evals.general)
        }
      };
    }
    const rawV3 = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (rawV3) {
      const old = JSON.parse(rawV3);
      return {
        natures: normalizeTopicProgress(old),
        phrases: normalizeTopicProgress(null),
        evaluations: {
          natures: normalizeEvalMeta(null, old?.bestExamL2),
          phrases: normalizeEvalMeta(null),
          general: normalizeEvalMeta(null)
        }
      };
    }
    return DEFAULT_ALL_PROGRESS;
  } catch {
    return DEFAULT_ALL_PROGRESS;
  }
}

function loadSavedTopic() {
  try {
    const saved = localStorage.getItem(TOPIC_STORAGE_KEY);
    return saved === 'phrases' ? 'phrases' : 'natures';
  } catch {
    return 'natures';
  }
}

function buildLocalEvaluationQuestions(mode, attemptIndex = 0) {
  if (mode === 'natures') {
    if (attemptIndex === 0) return shuffle(EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 20);
  }
  if (mode === 'phrases') {
    if (attemptIndex === 0) return shuffle(PHRASES_EXAM_BANK_L2).slice(0, 20);
    if (attemptIndex === 1) return shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 20);
    return shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 20);
  }
  // mode === 'general' : 10 questions Natures + 10 questions Types & Formes mélangées
  if (attemptIndex === 0) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2).slice(0, 10)
    ]);
  }
  if (attemptIndex === 1) {
    return shuffle([
      ...shuffle(EXAM_BANK_L2_S2).slice(0, 10),
      ...shuffle(PHRASES_EXAM_BANK_L2_S2).slice(0, 10)
    ]);
  }
  return shuffle([
    ...shuffle([...EXAM_BANK_L2_S2, ...EXAM_BANK_L2]).slice(0, 10),
    ...shuffle([...PHRASES_EXAM_BANK_L2_S2, ...PHRASES_EXAM_BANK_L2]).slice(0, 10)
  ]);
}

async function callGeminiWithBackoff(systemInstruction, messages, apiKey) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;

  const contents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.rawText || m.text || '' }]
  }));

  const payload = {
    contents,
    systemInstruction: {
      parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }]
    }
  };

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        if (attempt < delays.length) {
          await new Promise((r) => setTimeout(r, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (text) return text;
      throw new Error('Réponse vide');
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}




async function generateAdaptiveExam({ mode, allProgress, evalMeta, apiKey, signal }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) {
    throw new Error('NO_API_KEY');
  }

  const naturesStats = allProgress.natures?.stats || {};
  const phrasesStats = allProgress.phrases?.stats || {};
  const combinedStats =
    mode === 'natures'
      ? naturesStats
      : mode === 'phrases'
      ? phrasesStats
      : { ...naturesStats, ...phrasesStats };

  const combinedErrors =
    mode === 'natures'
      ? allProgress.natures?.recentErrors || []
      : mode === 'phrases'
      ? allProgress.phrases?.recentErrors || []
      : [...(allProgress.natures?.recentErrors || []), ...(allProgress.phrases?.recentErrors || [])].slice(0, 10);

  const validSheets =
    mode === 'natures'
      ? NATURES_SHEETS
      : mode === 'phrases'
      ? PHRASES_SHEETS
      : ALL_SHEETS;
  const validNatureIds = validSheets.map((s) => s.id);

  const refScore = typeof evalMeta?.lastScore === 'number' ? evalMeta.lastScore : evalMeta?.bestScore;
  let adaptiveDirective = 'Niveau d\'évaluation complet et rigoureux (précision des notions et pièges classiques).';
  if (typeof refScore === 'number') {
    if (refScore < 12) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : consolide les fondamentaux avec des phrases claires tout en gardant le niveau d'exigence de l'évaluation, en ciblant prioritairement les notions ratées.`;
    } else if (refScore < 17) {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : bon niveau intermédiaire — mélange un tiers de révision ciblée sur les erreurs récentes et deux tiers de pièges précis.`;
    } else {
      adaptiveDirective = `Dernier résultat de ${refScore}/20 : excellent niveau — augmente subtilement la richesse des phrases, les homonymes délicats et les cumuls avancés.`;
    }
  }

  const weakStats = Object.entries(combinedStats)
    .map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, rate, wrong: s.wrong };
    })
    .filter((x) => x.wrong > 0 && validNatureIds.includes(x.id))
    .sort((a, b) => a.rate - b.rate)
    .slice(0, 5);

  const weakSummary = weakStats.length
    ? weakStats.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
    : 'Aucune lacune particulière détectée.';

  const recentErrorsSummary = combinedErrors
    .slice(0, 8)
    .map((e) => `- "${e.sentence}" (cible: ${e.target}) : répondu "${e.chosen}" au lieu de "${e.correct}"`)
    .join('\n') || 'Aucune erreur récente.';

  const avoidList = (evalMeta?.seenSentences || []).slice(-40).join(' | ');

  const naturesSpec = `LE CONTE, GENRE ET STRUCTURE :
- Définition du conte, merveilleux, personnages typés, formules, distinctions fable, nouvelle, mythe, légende, sous-genres étiologique, randonnée, avertissement.
- Schéma narratif en cinq temps, schéma actantiel de Greimas, Propp 1928, 31 fonctions, 7 sphères d'action.
- "target" EXACTEMENT dans "sentence", "prompt" explicite et court.`;

  const phrasesSpec = `CONTE, AUTEURS ET CLASSE :
- Perrault 1697, Madame d'Aulnoy, Grimm 1812, Andersen, versions comparées, fonctions du conte, Bettelheim 1976, conte à l'école primaire.
- QCM et 3 à 4 questions "axes" de classement.
- Format EXACT "axes" : {"label":"Auteur","options":["Perrault","Grimm"],"answer":0}
- Pour "axes", "target": "" et situation dans "sentence".`;

  const modeRules =
    mode === 'natures'
      ? `SUJET DEMANDÉ : 20 questions QCM exclusivement sur LE CONTE, GENRE ET STRUCTURE.\n${naturesSpec}`
      : mode === 'phrases'
      ? `SUJET DEMANDÉ : 20 questions exclusivement sur CONTE, AUTEURS ET CLASSE (dont 4 questions de type "axes" d'analyse de mot et 16 QCM).\n${phrasesSpec}`
      : `SUJET DEMANDÉ : ÉVALUATION GÉNÉRALE MÉLANGÉE — EXACTEMENT 10 questions sur les phonèmes et la phonologie + EXACTEMENT 10 questions sur le système orthographique (dont 2 à 3 questions de type "axes").\n\n${naturesSpec}\n\n${phrasesSpec}`;

  const systemInstruction = `Tu es un enseignant expert du conte et de la littérature de jeunesse. Tu crées un sujet d'évaluation inédit de EXACTEMENT 20 questions en français.

${modeRules}

ADAPTATION AU PROFIL :
- Calibrage : ${adaptiveDirective}
- Points faibles à retravailler en priorité : ${weakSummary}
- Erreurs récentes :
${recentErrorsSummary}
- Phrases déjà vues à NE PAS réutiliser : ${avoidList || 'aucune'}

CONTRAINTES ABSOLUES DE FIABILITÉ :
0. QUESTIONS COURTES ET DU COURS UNIQUEMENT : énoncé bref (une phrase courte), options très courtes (1 à 4 mots, jamais de phrases complètes ni d'explications dans les options), uniquement les notions et exemples du cours décrits ci-dessus, rien qui n'y figure pas. L'élève doit pouvoir répondre d'un clic, sans long texte à lire.
1. Retourne UNIQUEMENT un tableau JSON valide de 20 objets (aucun texte avant ou après).
2. Pour un QCM classique, chaque objet contient :
   - "natureId" : une des valeurs exactes suivantes : ${validNatureIds.join(', ')}
   - "sentence" : phrase française naturelle, inédite et sans faute
   - "target" : mot ou groupe exact présent dans sentence (pour morphologie lexicale) ou "" (pour les questions axes)
   - "prompt" : consigne OBLIGATOIRE, explicite et courte, qui nomme l'élément visé et demande exactement ce que les options permettent de trancher (ex. si les options sont « pluriel fautif / pluriel correct », le prompt demande si le pluriel est correct). INTERDITS : les libellés génériques « quelle est la nature précise ou le groupe ? », « quelle est la bonne réponse ? » ou tout énoncé qui ne correspond pas aux options.
   - "options" : tableau de EXACTEMENT 4 choix TOUS DIFFÉRENTS les uns des autres (jamais deux options exactement identiques, jamais deux options qui disent la même chose avec d'autres mots ; des options proches mais réellement différentes restent possibles), courts et parallèles dans leur formulation, sans ambiguïté grammaticale, une seule réponse défendable. Pour une question d'orthographe ou de pluriel, propose 4 graphies différentes et demande laquelle est correcte, plutôt que des phrases « oui car… / non on devrait écrire… ». Évite les cas où deux graphies sont admises (rectifications de 1990, pluriels de composés discutés comme abat-jour/abat-jours) : choisis un exemple sans ambiguïté.
   - "answer" : entier 0, 1, 2 ou 3
   - "hint", "expRight", "expWrong", "testTip"
3. Pour une question "axes" (uniquement sur le système orthographique), chaque objet contient :
   - "type": "axes"
   - "natureId": "decomposition"
   - "sentence", "target": "", "prompt", "axes" (2 ou 3 axes binaires d'analyse du mot)
   - "hint", "expRight", "expWrong", "testTip"`;

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(cleanKey)}`;
  const payload = {
    contents: [{ role: 'user', parts: [{ text: 'Génère maintenant le tableau JSON de 20 questions inédites.' }] }],
    systemInstruction: { parts: [{ text: systemInstruction + " N'utilise jamais de notation LaTeX (pas de $...$, pas de \\rightarrow) : écris les flèches et symboles directement en Unicode (→, ←, ↔, ×, ≤, ≥)." }] },
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.75
    }
  };

  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  let parsed = JSON.parse(cleaned);
  if (!Array.isArray(parsed) && Array.isArray(parsed?.questions)) {
    parsed = parsed.questions;
  }
  if (!Array.isArray(parsed)) {
    throw new Error('Format de sujet invalide');
  }

  const validated = [];
  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue;
    const sentence = String(item.sentence || '').trim();
    if (!sentence) continue;

    // Cas question interactive "axes" (4 couples d'opposés + Emphatique)
    if (item.type === 'axes' && Array.isArray(item.axes) && item.axes.length >= 2 && mode !== 'natures') {
      const cleanAxes = [];
      let allAxesValid = true;
      for (const ax of item.axes) {
        const opts = Array.isArray(ax?.options) ? ax.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
        const ans = Number(ax?.answer);
        if (opts.length < 2 || opts.length > 3 || !Number.isInteger(ans) || ans < 0 || ans >= opts.length) {
          allAxesValid = false;
          break;
        }
        cleanAxes.push({
          label: String(ax.label || `Couple ${cleanAxes.length + 1}`).trim(),
          options: opts,
          answer: ans,
          optional: Boolean(ax.optional || opts[0]?.toLowerCase() === 'absente')
        });
      }
      if (allAxesValid && cleanAxes.length >= 2) {
        validated.push({
          type: 'axes',
          natureId: 'grapheme',
          sentence,
          target: '',
          prompt: String(item.prompt || 'Analyse ce mot sur chaque axe :').trim(),
          axes: cleanAxes,
          hint: String(item.hint || 'Repère les graphèmes du mot un par un.').trim(),
          expRight: String(item.expRight || formatAxesSummary(cleanAxes)).trim(),
          expWrong: String(item.expWrong || 'Relis chaque axe de l\'analyse un par un.').trim(),
          testTip: String(item.testTip || 'Lettre, phonème et graphème : trois choses différentes.').trim()
        });
      }
      continue;
    }

    const rawPrompt = String(item.prompt || '').trim();
    if (!rawPrompt || /nature précise|bonne réponse/i.test(rawPrompt)) continue;
    const options = Array.isArray(item.options) ? item.options.map((o) => String(o || '').trim()).filter(Boolean) : [];
    const answer = Number(item.answer);
    if (options.length !== 4 || !Number.isInteger(answer) || answer < 0 || answer > 3) continue;
    if (new Set(options.map((o) => o.toLowerCase().trim())).size !== 4) continue;

    let natureId = validNatureIds.includes(item.natureId) ? item.natureId : '';
    if (!natureId) {
      const guessTopic = mode === 'phrases' ? 'phrases' : mode === 'natures' ? 'natures' : (item.target ? 'natures' : 'phrases');
      const mapped = mapNatureNameToId(item.natureId || options[answer], guessTopic);
      natureId = validNatureIds.includes(mapped) ? mapped : validNatureIds[0];
    }

    const isPhraseQuestion = PHRASES_SHEET_IDS.has(natureId);
    let target = String(item.target || '').trim();
    if (isPhraseQuestion) {
      target = '';
    } else if (target && !sentence.toLowerCase().includes(target.toLowerCase())) {
      continue;
    }

    validated.push({
      natureId,
      sentence,
      target,
      prompt: String(
        item.prompt || (isPhraseQuestion ? 'Analyse ce mot :' : 'Quel est le procédé de formation (ou la notion précise) ?')
      ).trim(),
      options,
      answer,
      hint: String(item.hint || 'Repère les graphèmes du mot un par un.').trim(),
      expRight: String(item.expRight || `La bonne réponse est bien « ${options[answer]} ».`).trim(),
      expWrong: String(item.expWrong || 'Relis bien le mot, graphème par graphème, pour éviter ce piège.').trim(),
      testTip: String(item.testTip || 'Vérifie toujours avec la règle de la fiche liée.').trim()
    });
  }

  if (validated.length < 12) {
    throw new Error('Sujet incomplet');
  }

  if (validated.length < 20) {
    const fallbackPool = buildLocalEvaluationQuestions(mode, 1);
    const existingSentences = new Set(validated.map((q) => q.sentence.toLowerCase()));
    for (const fb of fallbackPool) {
      if (validated.length >= 20) break;
      if (!existingSentences.has(fb.sentence.toLowerCase())) {
        validated.push(fb);
        existingSentences.add(fb.sentence.toLowerCase());
      }
    }
  }

  return validated.slice(0, 20);
}


// ============================================================================
// 6. COMPOSANT PRINCIPAL
// ============================================================================

const EVAL_CATALOG = [
  {
    id: 'natures',
    title: 'Le conte, genre et structure',
    subtitle: 'Définition, distinctions, schéma narratif, actants et merveilleux.',
  },
  {
    id: 'phrases',
    title: 'Conte, auteurs et classe',
    subtitle: 'Perrault, Grimm, Andersen, fonctions et conte à l\'école.',
  },
  {
    id: 'general',
    title: 'Évaluation générale',
    subtitle: 'Genre, structure, auteurs et classe mélangés.'
  }
];

export default function App() {
  const [topic, setTopic] = useState(loadSavedTopic); // 'natures' | 'phrases'
  const [tab, setTab] = useState('parcours'); // 'parcours' | 'fiches' | 'examen'
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeStepId, setActiveStepId] = useState(null);
  const [examConfig, setExamConfig] = useState(null);
  const [examLoading, setExamLoading] = useState(null); // { mode, title, done } | null
  const [confirmReset, setConfirmReset] = useState(false);
  const [apiKey, setApiKey] = useState(loadApiKey);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const examAbortRef = useRef(null);

  const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;
  const progress = allProgress[topic] || DEFAULT_TOPIC_PROGRESS;

  const handleSelectTopic = useCallback((nextTopic) => {
    setTopic(nextTopic);
    setConfirmReset(false);
    try {
      localStorage.setItem(TOPIC_STORAGE_KEY, nextTopic);
    } catch {
      // ignore
    }
  }, []);

  const handleUpdateApiKey = useCallback((newKey) => {
    const trimmed = (newKey || '').trim();
    setApiKey(trimmed);
    saveApiKey(trimmed);
  }, []);

  const [liveContext, setLiveContext] = useState({
    screen: 'Parcours (accueil)',
    exercise: null
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore
    }
  }, [allProgress]);

  const recordResult = useCallback(
    (natureId, isCorrect, errorMeta = null) => {
      setAllProgress((prevAll) => {
        const targetTopic = NATURES_SHEET_IDS.has(natureId)
          ? 'natures'
          : PHRASES_SHEET_IDS.has(natureId)
          ? 'phrases'
          : topic;
        const prev = prevAll[targetTopic] || DEFAULT_TOPIC_PROGRESS;
        const key = natureId || 'general';
        const current = prev.stats[key] || { right: 0, wrong: 0 };
        const updatedStats = {
          ...prev.stats,
          [key]: {
            right: current.right + (isCorrect ? 1 : 0),
            wrong: current.wrong + (isCorrect ? 0 : 1)
          }
        };
        let updatedErrors = prev.recentErrors;
        if (!isCorrect && errorMeta) {
          updatedErrors = [errorMeta, ...prev.recentErrors].slice(0, 10);
        }
        return {
          ...prevAll,
          [targetTopic]: { ...prev, stats: updatedStats, recentErrors: updatedErrors }
        };
      });
    },
    [topic]
  );

  const markStepDone = useCallback(
    (stepId) => {
      setAllProgress((prevAll) => {
        const prev = prevAll[topic] || DEFAULT_TOPIC_PROGRESS;
        return {
          ...prevAll,
          [topic]: {
            ...prev,
            completedSteps: prev.completedSteps.includes(stepId)
              ? prev.completedSteps
              : [...prev.completedSteps, stepId]
          }
        };
      });
    },
    [topic]
  );

  const saveEvaluationResult = useCallback((mode, score, questions) => {
    setAllProgress((prevAll) => {
      const prevMeta = prevAll.evaluations?.[mode] || { ...DEFAULT_EVAL_META };
      const newSentences = (questions || []).map((q) => q?.sentence).filter(Boolean);
      const mergedSeen = Array.from(new Set([...(prevMeta.seenSentences || []), ...newSentences])).slice(-60);
      const updatedMeta = {
        attempts: (prevMeta.attempts || 0) + 1,
        bestScore: prevMeta.bestScore === null ? score : Math.max(prevMeta.bestScore, score),
        lastScore: score,
        seenSentences: mergedSeen
      };

      const nextAll = {
        ...prevAll,
        evaluations: {
          ...prevAll.evaluations,
          [mode]: updatedMeta
        }
      };

      if (mode === 'natures' || mode === 'phrases') {
        const tProg = prevAll[mode] || DEFAULT_TOPIC_PROGRESS;
        nextAll[mode] = {
          ...tProg,
          bestExamL2: tProg.bestExamL2 === null ? score : Math.max(tProg.bestExamL2, score)
        };
      }

      return nextAll;
    });
  }, []);

  const handleStartEvaluation = useCallback(
    async (mode) => {
      const meta = allProgress.evaluations?.[mode] || DEFAULT_EVAL_META;
      const item = EVAL_CATALOG.find((e) => e.id === mode) || EVAL_CATALOG[0];
      const attempts = meta.attempts || 0;

      // 1re fois : toujours le sujet fixe déjà prêt (fonctionne immédiatement sans clé API)
      if (attempts === 0) {
        const questions = buildLocalEvaluationQuestions(mode, 0);
        setExamConfig({
          mode,
          title: item.title,
          questions,
          isRetryErrors: false
        });
        return;
      }

      // 2e fois et suivantes : si clé API configurée, barre de chargement + création d'un nouveau sujet adapté
      if (apiKey) {
        if (examAbortRef.current) {
          try {
            examAbortRef.current.abort();
          } catch {
            // ignore
          }
        }
        const controller = new AbortController();
        examAbortRef.current = controller;

        setExamLoading({ mode, title: item.title, done: false });

        try {
          const generated = await generateAdaptiveExam({
            mode,
            allProgress,
            evalMeta: meta,
            apiKey,
            signal: controller.signal
          });

          if (controller.signal.aborted) return;
          setExamLoading({ mode, title: item.title, done: true });
          await new Promise((r) => setTimeout(r, 260));
          if (controller.signal.aborted) return;

          setExamLoading(null);
          setExamConfig({
            mode,
            title: item.title,
            questions: generated,
            isRetryErrors: false
          });
          return;
        } catch (err) {
          if (err?.name === 'AbortError') return;
          // Secours silencieux sur la 2e banque locale si erreur réseau/API
          setExamLoading(null);
        }
      }

      // Sans clé API (ou secours réseau) : lance une nouvelle série locale variée
      const fallbackQuestions = buildLocalEvaluationQuestions(mode, attempts);
      setExamConfig({
        mode,
        title: item.title,
        questions: fallbackQuestions,
        isRetryErrors: false
      });
    },
    [allProgress, apiKey]
  );

  const handleCancelExamLoading = useCallback(() => {
    if (examAbortRef.current) {
      try {
        examAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    setExamLoading(null);
  }, []);

  const handleReset = () => {
    setAllProgress((prevAll) => ({
      ...prevAll,
      [topic]: normalizeTopicProgress(null),
      evaluations: {
        ...prevAll.evaluations,
        [topic]: { ...DEFAULT_EVAL_META }
      }
    }));
    setConfirmReset(false);
  };

  useEffect(() => {
    if (activeStepId === null && examConfig === null && examLoading === null) {
      const topicLabel = topic === 'natures' ? 'Le conte, genre et structure' : 'Conte, auteurs et classe';
      const labels = {
        parcours: `${topicLabel} — Parcours (${activeSteps.length} étapes)`,
        fiches: `${topicLabel} — Fiches de révision`,
        examen: 'Évaluations /20'
      };
      setLiveContext({ screen: labels[tab] || 'Accueil', exercise: null });
    }
  }, [tab, topic, activeStepId, examConfig, examLoading, activeSteps.length]);

  const nextStep = activeSteps.find((s) => !progress.completedSteps.includes(s.id)) || activeSteps[0];

  const assistantProgress = useMemo(() => {
    if (examConfig?.mode === 'general' || tab === 'examen') {
      return {
        ...progress,
        stats: { ...(allProgress.natures?.stats || {}), ...(allProgress.phrases?.stats || {}) },
        recentErrors: [
          ...(allProgress.natures?.recentErrors || []),
          ...(allProgress.phrases?.recentErrors || [])
        ].slice(0, 10)
      };
    }
    return progress;
  }, [allProgress, progress, examConfig, tab]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1917] font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {activeStepId !== null ? (
        <StepPlayer
          step={activeSteps.find((s) => s.id === activeStepId)}
          totalSteps={activeSteps.length}
          allSteps={activeSteps}
          onClose={() => setActiveStepId(null)}
          onComplete={() => markStepDone(activeStepId)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onNextStep={
            activeStepId < activeSteps.length
              ? () => setActiveStepId(activeStepId + 1)
              : () => {
                  setActiveStepId(null);
                  setTab('examen');
                }
          }
        />
      ) : examLoading !== null ? (
        <ExamLoadingScreen
          title={examLoading.title}
          done={examLoading.done}
          onCancel={handleCancelExamLoading}
        />
      ) : examConfig !== null ? (
        <ExamPlayer
          mode={examConfig.mode}
          examTitle={examConfig.title}
          initialQuestions={examConfig.questions}
          isRetryErrors={Boolean(examConfig.isRetryErrors)}
          onClose={() => setExamConfig(null)}
          onRecordResult={recordResult}
          onContextChange={setLiveContext}
          onFinish={(score) => {
            if (!examConfig.isRetryErrors) {
              saveEvaluationResult(examConfig.mode, score, examConfig.questions);
            }
          }}
          onRetryErrors={(wrongQs) =>
            setExamConfig({
              ...examConfig,
              questions: wrongQs,
              isRetryErrors: true
            })
          }
          onNewEvaluation={() => {
            const m = examConfig.mode;
            setExamConfig(null);
            handleStartEvaluation(m);
          }}
        />
      ) : (
        <>
          <header className="sticky top-0 z-20 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E5E0]">
            <div className="max-w-2xl mx-auto px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-2">
              <button
                onClick={() => setTab('parcours')}
                className="font-bold text-base sm:text-lg tracking-tight text-[#1C1917] shrink-0"
              >
                ConteMaître
              </button>

              <nav className="hidden sm:flex items-center gap-1">
                {[
                  { id: 'parcours', label: 'Parcours' },
                  { id: 'fiches', label: 'Fiches' },
                  { id: 'examen', label: 'Examen' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setTab(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition shrink-0 ${
                      tab === item.id
                        ? 'bg-[#1C1917] text-white'
                        : 'text-stone-500 hover:text-[#1C1917] hover:bg-stone-200/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-0.5 shrink-0">
                <a
                  href="https://valouche-22.github.io/Les-Maitres/"
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Les Maîtres"
                  aria-label="Retour au menu des Maîtres"
                >
                  <LayoutGrid className="w-4 h-4" />
                </a>
                <button
                  onClick={() => setShowKeyModal(true)}
                  className="p-2 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
                  title="Clé API"
                  aria-label="Paramètres clé API"
                >
                  <Key className="w-4 h-4" />
                </button>
              </div>
            </div>
          </header>

          <main className="max-w-2xl mx-auto px-4 sm:px-5 py-5 sm:py-8 pb-36 sm:pb-24 space-y-6">
            {/* SÉLECTEUR DE CHAPITRE (UNIQUEMENT SUR PARCOURS ET FICHES) */}
            {tab !== 'examen' && (
              <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-stone-200/60 border border-[#E7E5E0]">
                <button
                  type="button"
                  onClick={() => handleSelectTopic('natures')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'natures'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Genre et structure</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'natures' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.natures.completedSteps.length}/{STEPS_DATA.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTopic('phrases')}
                  className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 ${
                    topic === 'phrases'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  <span className="truncate">Auteurs et classe</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full tabular-nums ${
                      topic === 'phrases' ? 'bg-indigo-50 text-indigo-700' : 'bg-stone-200/80 text-stone-500'
                    }`}
                  >
                    {allProgress.phrases.completedSteps.length}/{PHRASES_STEPS_DATA.length}
                  </span>
                </button>
              </div>
            )}

            {tab === 'parcours' && (
              <div className="space-y-6 sm:space-y-8">
                <div className="space-y-3">
                  <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">
                      {topic === 'natures' ? 'Parcours : Le conte, genre et structure' : 'Parcours : Conte, auteurs et classe'}
                    </h1>
                    <p className="text-xs sm:text-sm text-stone-500 mt-1">
                      {topic === 'natures'
                        ? 'Définition, distinctions, schéma narratif, actants, merveilleux et pièges classiques.'
                        : 'Perrault, Grimm, Andersen, fonctions du conte et usage en classe.'}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-stone-500">
                    <span>{progress.completedSteps.length} / {activeSteps.length} étapes terminées</span>
                    <span>{Math.round((progress.completedSteps.length / activeSteps.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-stone-200/80 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${(progress.completedSteps.length / activeSteps.length) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {activeSteps.map((s) => {
                    const done = progress.completedSteps.includes(s.id);
                    const isCurrent = s.id === nextStep.id;
                    const exoCount = s.cards.filter((c) => c.type !== 'memo').length;
                    return (
                      <div
                        key={s.id}
                        className={`p-4 sm:p-5 rounded-3xl border transition duration-200 ${
                          isCurrent
                            ? 'bg-white border-indigo-200 shadow-xs'
                            : 'bg-white/80 border-[#E7E5E0] hover:bg-white'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                          <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                                done
                                  ? 'bg-emerald-100 text-emerald-700'
                                  : isCurrent
                                  ? 'bg-indigo-100 text-indigo-700'
                                  : 'bg-stone-100 text-stone-500'
                              }`}
                            >
                              {done ? <Check className="w-4 h-4" /> : s.id}
                            </div>
                            <div className="min-w-0">
                              <div className="font-semibold text-[#1C1917] text-sm sm:text-base">{s.title}</div>
                              <div className="text-xs text-stone-500 mt-0.5 leading-relaxed">
                                {s.subtitle} · {exoCount} exercices
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => setActiveStepId(s.id)}
                            className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                              isCurrent
                                ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                                : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                            }`}
                          >
                            {done ? 'Refaire' : isCurrent && progress.completedSteps.length > 0 ? 'Reprendre' : 'Commencer'}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 text-center">
                  {!confirmReset ? (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="text-xs text-stone-400 hover:text-stone-600 transition py-2"
                    >
                      Réinitialiser ma progression ({topic === 'natures' ? 'Genre et structure' : 'Auteurs et classe'})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2.5 rounded-2xl border border-[#E7E5E0] text-xs">
                      <span className="text-stone-600">Remettre à zéro ce chapitre ?</span>
                      <button onClick={handleReset} className="font-semibold text-rose-600 hover:underline">
                        Oui
                      </button>
                      <button onClick={() => setConfirmReset(false)} className="text-stone-400 hover:text-stone-600">
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {tab === 'fiches' && <SheetsView topic={topic} />}

            {tab === 'examen' && (
              <ExamIntroView
                evaluations={allProgress.evaluations}
                onStart={handleStartEvaluation}
              />
            )}
          </main>

          {/* BARRE DE NAVIGATION MOBILE FIXE EN BAS (3 ONGLETS) */}
          <nav
            className="sm:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E7E5E0] px-2 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
            aria-label="Navigation mobile"
          >
            <div className="grid grid-cols-3 gap-1 max-w-md mx-auto">
              {[
                { id: 'parcours', label: 'Parcours', Icon: Map },
                { id: 'fiches', label: 'Fiches', Icon: BookOpen },
                { id: 'examen', label: 'Examen', Icon: GraduationCap }
              ].map(({ id, label, Icon }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    onClick={() => setTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition active:scale-95 ${
                      active ? 'text-indigo-600 bg-indigo-50/70 font-semibold' : 'text-stone-500'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-[11px] leading-tight">{label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      {/* MODAL CLÉ API & PARTAGE P2P */}
      {showKeyModal && (
        <ApiKeyP2PModal
          apiKey={apiKey}
          onSaveKey={handleUpdateApiKey}
          onClose={() => setShowKeyModal(false)}
        />
      )}

      {/* ASSISTANT DISCRET */}
      <FloatingAssistant
        topic={examConfig?.mode === 'phrases' ? 'phrases' : examConfig?.mode === 'natures' ? 'natures' : topic}
        liveContext={liveContext}
        progress={assistantProgress}
        onRecordResult={recordResult}
        apiKey={apiKey}
        onOpenKeyModal={() => setShowKeyModal(true)}
      />
    </div>
  );
}


// ============================================================================
// 7. BLOC DE CORRECTION PÉDAGOGIQUE + FICHE INTÉGRÉE
// ============================================================================

function InlineSheetDrawer({ natureId }) {
  const [open, setOpen] = useState(false);
  const sheet = ALL_SHEETS.find((s) => s.id === natureId);
  if (!sheet) return null;

  const categoryLabels = {
    variable: 'Notion du cours',
    invariable: 'Procédé de formation',
    type: 'Système orthographique',
    forme: 'Familles et analyse'
  };

  return (
    <div className="pt-2 border-t border-black/5">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 hover:text-indigo-900 transition"
      >
        <BookOpen className="w-3.5 h-3.5" />
        {open ? 'Masquer la fiche liée' : `Voir la fiche liée (${sheet.name})`}
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-3 p-4 rounded-2xl bg-white border border-[#E7E5E0] space-y-3 text-left">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              {categoryLabels[sheet.category] || 'Fiche'} — {sheet.name}
            </div>
            <p className="text-xs text-stone-600 mt-1">{sheet.summary}</p>
          </div>
          <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
            {sheet.items.map((it, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                <div className="font-semibold text-[#1C1917]">
                  {it.title} <span className="font-normal text-stone-500">— {it.desc}</span>
                </div>
                <div className="font-mono text-[11px] text-stone-700">{it.words}</div>
                <div className="italic text-stone-500">Ex : {it.example}</div>
              </div>
            ))}
          </div>
          {sheet.pitfalls && (
            <div className="text-xs text-amber-900 bg-amber-50/80 border border-amber-200/70 p-2.5 rounded-xl">
              <strong>Piège à éviter :</strong> {sheet.pitfalls}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function FeedbackBlock({ isCorrect, correctLabel, explanationRight, explanationWrong, testTip, natureId, onContinue, continueLabel = 'Continuer (Entrée)' }) {
  return (
    <div
      className={`rounded-3xl p-5 border space-y-3.5 ${
        isCorrect ? 'bg-emerald-50/80 border-emerald-200' : 'bg-amber-50/80 border-amber-200'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        ) : (
          <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        )}
        <div className="text-sm space-y-1.5 flex-1">
          <div className={`font-bold ${isCorrect ? 'text-emerald-900' : 'text-amber-950'}`}>
            {isCorrect ? 'Bonne réponse ! Pourquoi tu as eu bon :' : `Pas tout à fait — Bonne réponse : ${correctLabel}`}
          </div>
          {isCorrect ? (
            <p className="text-stone-700 leading-relaxed">{explanationRight}</p>
          ) : (
            <div className="space-y-1.5 text-stone-700 leading-relaxed">
              <p>{explanationWrong}</p>
              <p className="text-stone-800"><strong>Pourquoi « {correctLabel} » :</strong> {explanationRight}</p>
            </div>
          )}
          {testTip && (
            <div className="text-xs font-medium text-stone-700 bg-white/80 px-3 py-2 rounded-xl border border-black/5">
              💡 <strong>Test infaillible :</strong> {testTip}
            </div>
          )}
        </div>
      </div>

      <InlineSheetDrawer natureId={natureId} />

      <button
        onClick={onContinue}
        className={`w-full py-3.5 sm:py-3 rounded-2xl font-semibold text-sm text-white transition active:scale-[0.98] ${
          isCorrect ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#1C1917] hover:bg-stone-800'
        }`}
      >
        {continueLabel === 'Continuer (Entrée)' ? (
          <>
            Continuer <span className="hidden sm:inline">(Entrée)</span>
          </>
        ) : (
          continueLabel
        )}
      </button>
    </div>
  );
}



// ============================================================================
// 8. LECTEUR D'ÉTAPE (MODE FOCUS + COUPLES D'OPPOSÉS + ARDOISE + BOUCLE ERREURS)
// ============================================================================


// File d'une étape + réactivation : 2 questions des étapes précédentes
// reviennent dans l'étape en cours pour ancrer les notions avant l'oubli.
function buildStepQueue(step, allSteps) {
  const base = step.cards.map((c, i) => ({ ...shuffleCard(c), _uid: `${step.id}_${i}`, _isRetry: false }));
  if (!allSteps || step.id <= 1) return base;
  const pool = [];
  allSteps
    .filter((s) => s.id < step.id)
    .forEach((s) => {
      s.cards.forEach((c, i) => {
        if (['qcm', 'duel', 'clickword', 'axes'].includes(c.type)) {
          pool.push({ ...shuffleCard(c), _uid: `rev_${s.id}_${i}`, _isRetry: false, _isReview: true, _reviewFrom: s.id, _reviewTitle: s.title });
        }
      });
    });
  if (pool.length === 0) return base;
  // Choix déterministe qui tourne selon l'étape : les rappels changent d'une étape à l'autre
  const picks = [];
  const startIdx = (step.id * 3) % pool.length;
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k * Math.max(1, Math.floor(pool.length / 2))) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid) && !picks.some((x) => x.natureId === cand.natureId)) picks.push(cand);
  }
  for (let k = 0; k < pool.length && picks.length < 2; k++) {
    const cand = pool[(startIdx + k) % pool.length];
    if (!picks.some((x) => x._uid === cand._uid)) picks.push(cand);
  }
  const queue = [...base];
  // Un rappel au tiers du parcours, un autre avant la dernière carte (souvent l'ardoise finale)
  const pos1 = Math.min(3, queue.length - 1);
  queue.splice(pos1, 0, picks[0]);
  if (picks[1]) queue.splice(Math.max(pos1 + 2, queue.length - 1), 0, picks[1]);
  return queue;
}

function StepPlayer({ step, totalSteps, allSteps, onClose, onComplete, onRecordResult, onContextChange, onNextStep }) {
  const [queue, setQueue] = useState(() => buildStepQueue(step, allSteps));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [axesSelection, setAxesSelection] = useState({});
  const [axesSubmitted, setAxesSubmitted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [ardoiseRevealed, setArdoiseRevealed] = useState(false);
  const [ardoiseChecked, setArdoiseChecked] = useState({});
  const [ardoiseTimerOn, setArdoiseTimerOn] = useState(false);
  const [ardoiseSeconds, setArdoiseSeconds] = useState(0);
  const [firstTryCorrect, setFirstTryCorrect] = useState(0);
  const [seenIds, setSeenIds] = useState({});

  useEffect(() => {
    setQueue(buildStepQueue(step, allSteps));
    setIndex(0);
    setFinished(false);
    setSelectedOpt(null);
    setAxesSelection({});
    setAxesSubmitted(false);
    setShowHint(false);
    setArdoiseRevealed(false);
    setArdoiseChecked({});
    setArdoiseTimerOn(false);
    setArdoiseSeconds(0);
    setFirstTryCorrect(0);
    setSeenIds({});
  }, [step]);

  const card = queue[index];
  const interactiveTotal = useMemo(() => buildStepQueue(step, allSteps).filter((c) => c.type !== 'memo').length, [step, allSteps]);

  useEffect(() => {
    if (!ardoiseTimerOn || ardoiseRevealed || card?.type !== 'ardoise') return;
    const id = setInterval(() => setArdoiseSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [ardoiseTimerOn, ardoiseRevealed, card]);

  useEffect(() => {
    if (finished || !card) {
      onContextChange({ screen: `Étape ${step.id} terminée (${step.title})`, exercise: null });
      return;
    }
    if (card.type === 'memo') {
      onContextChange({ screen: `Étape ${step.id} : ${step.title} (Mémo)`, exercise: null });
      return;
    }
    if (card.type === 'ardoise') {
      onContextChange({
        screen: `Étape ${step.id} : ${step.title} (Exercice sur ardoise)`,
        exercise: { type: 'ardoise', sentence: card.prompt, target: card.title, prompt: card.prompt, options: card.checklist, userChoice: null, correctAnswer: card.checklist.join(' ; ') }
      });
      return;
    }
    if (card.type === 'axes') {
      const expectedStr = formatAxesSummary(card.axes);
      const userStr = axesSubmitted
        ? formatAxesSummary(card.axes, axesSelection)
        : null;
      onContextChange({
        screen: `Étape ${step.id} : ${step.title}`,
        exercise: {
          type: 'axes',
          sentence: card.sentence || '',
          target: '',
          prompt: card.prompt,
          options: card.axes.map((a) => a.options.join(' / ')),
          userChoice: userStr,
          correctAnswer: expectedStr,
          explanation: card.explanationRight
        }
      });
      return;
    }
    const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
    const optionsList = card.type === 'clickword' ? card.tokens : card.options;
    onContextChange({
      screen: `Étape ${step.id} : ${step.title}`,
      exercise: {
        type: card.type,
        sentence: card.type === 'duel' ? `A : ${card.sentenceA} | B : ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || '',
        target: card.target || card.word || '',
        prompt: card.prompt,
        options: optionsList,
        userChoice: selectedOpt !== null ? optionsList[selectedOpt] : null,
        correctAnswer: optionsList[correctIdx],
        explanation: card.explanationRight
      }
    });
  }, [step, card, finished, selectedOpt, axesSubmitted, axesSelection, onContextChange]);

  const goNext = useCallback(
    (shouldRepeat = false) => {
      let nextQueue = queue;
      if (shouldRepeat && card) {
        nextQueue = [...queue, { ...card, _uid: `${card._uid}_r${queue.length}`, _isRetry: true }];
        setQueue(nextQueue);
      }
      if (index + 1 >= nextQueue.length) {
        setFinished(true);
        onComplete();
      } else {
        setIndex((i) => i + 1);
        setSelectedOpt(null);
        setAxesSelection({});
        setAxesSubmitted(false);
        setShowHint(false);
        setArdoiseRevealed(false);
        setArdoiseChecked({});
        setArdoiseTimerOn(false);
        setArdoiseSeconds(0);
      }
    },
    [queue, card, index, onComplete]
  );

  const handleArdoiseDecision = useCallback(
    (isMastered) => {
      if (!card) return;
      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isMastered) setFirstTryCorrect((n) => n + 1);
      }
      onRecordResult(
        card.natureId,
        isMastered,
        !isMastered
          ? {
              sentence: card.prompt,
              target: card.title,
              chosen: 'À revoir sur ardoise',
              correct: card.checklist[0] || card.title,
              natureId: card.natureId
            }
          : null
      );
      goNext(!isMastered);
    },
    [card, seenIds, onRecordResult, goNext]
  );

  const handleAnswer = useCallback(
    (choiceIdx) => {
      if (selectedOpt !== null || !card) return;
      setSelectedOpt(choiceIdx);
      const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
      const isRight = choiceIdx === correctIdx;
      const optionsList = card.type === 'clickword' ? card.tokens : card.options;

      const baseId = card._uid.split('_r')[0];
      if (!seenIds[baseId]) {
        setSeenIds((prev) => ({ ...prev, [baseId]: true }));
        if (isRight) setFirstTryCorrect((n) => n + 1);
      }

      onRecordResult(
        card.natureId,
        isRight,
        !isRight
          ? {
              sentence: card.type === 'duel' ? `${card.sentenceA} / ${card.sentenceB}` : card.type === 'clickword' ? card.tokens.join(' ') : card.sentence || card.prompt,
              target: card.target || card.word || '',
              chosen: optionsList[choiceIdx],
              correct: optionsList[correctIdx],
              natureId: card.natureId
            }
          : null
      );
    },
    [selectedOpt, card, seenIds, onRecordResult]
  );

  const allAxesPicked =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((_, idx) => axesSelection[idx] !== undefined);

  const axesAllRight =
    card?.type === 'axes' &&
    Array.isArray(card.axes) &&
    card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

  const handleSubmitAxes = useCallback(() => {
    if (!card || card.type !== 'axes' || axesSubmitted || !allAxesPicked) return;
    setAxesSubmitted(true);
    const isRight = card.axes.every((ax, idx) => axesSelection[idx] === ax.answer);

    const baseId = card._uid.split('_r')[0];
    if (!seenIds[baseId]) {
      setSeenIds((prev) => ({ ...prev, [baseId]: true }));
      if (isRight) setFirstTryCorrect((n) => n + 1);
    }

    onRecordResult(
      card.natureId,
      isRight,
      !isRight
        ? {
            sentence: card.sentence,
            target: card.prompt,
            chosen: formatAxesSummary(card.axes, axesSelection),
            correct: formatAxesSummary(card.axes),
            natureId: card.natureId
          }
        : null
    );
  }, [card, axesSubmitted, allAxesPicked, axesSelection, seenIds, onRecordResult]);

  useEffect(() => {
    if (finished || !card) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (card.type === 'memo' && e.key === 'Enter') {
        e.preventDefault();
        goNext(false);
        return;
      }
      if (card.type === 'axes') {
        if (e.key.toLowerCase() === 'h' && !axesSubmitted && card.hint) {
          e.preventDefault();
          setShowHint((h) => !h);
          return;
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          if (!axesSubmitted && allAxesPicked) handleSubmitAxes();
          else if (axesSubmitted) goNext(!axesAllRight);
        }
        return;
      }
      if (e.key.toLowerCase() === 'h' && selectedOpt === null && card.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if ((card.type === 'qcm' || card.type === 'duel') && selectedOpt === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < card.options.length) handleAnswer(idx);
      } else if (selectedOpt !== null && e.key === 'Enter') {
        e.preventDefault();
        const correctIdx = card.type === 'clickword' ? card.correctIndex : card.answer;
        goNext(selectedOpt !== correctIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, card, selectedOpt, axesSubmitted, allAxesPicked, axesAllRight, goNext, handleAnswer, handleSubmitAxes]);

  const progressPct = finished ? 100 : Math.round((index / queue.length) * 100);
  const correctIdx =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.correctIndex : card.answer
      : -1;
  const optionsList =
    card && card.type !== 'memo' && card.type !== 'ardoise' && card.type !== 'axes'
      ? card.type === 'clickword' ? card.tokens : card.options
      : [];
  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-20">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? queue.length : index + 1}/{queue.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-6 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1C1917]">Étape {step.id} terminée !</h2>
                <p className="text-sm text-stone-500 mt-1">
                  Réussi du premier coup : {firstTryCorrect} / {interactiveTotal}
                </p>
              </div>
              <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                <button
                  onClick={onNextStep}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  {step.id < totalSteps ? 'Étape suivante' : 'Passer à l\'Examen'}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={onClose} className="w-full py-3 rounded-2xl text-stone-500 hover:bg-stone-100 text-sm font-medium transition">
                  Retour au parcours
                </button>
              </div>
            </div>
          ) : card.type === 'memo' ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                {card.tag}
              </span>
              <h2 className="text-2xl font-bold text-[#1C1917]">{card.title}</h2>
              <p className="text-sm sm:text-base text-stone-700 whitespace-pre-line leading-relaxed">
                {card.body}
              </p>
              {card.tip && (
                <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/70 flex gap-3 text-sm text-amber-900">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <span>{card.tip}</span>
                </div>
              )}
              <button
                onClick={() => goNext(false)}
                className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition inline-flex items-center justify-center gap-2"
              >
                Commencer les exercices <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : card.type === 'ardoise' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit cet exercice sur ardoise pour bien ancrer
                </div>
              )}
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                    <PenTool className="w-3.5 h-3.5" /> {card.title}
                  </span>

                  {!ardoiseRevealed && (
                    <button
                      type="button"
                      onClick={() => setArdoiseTimerOn((t) => !t)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition ${
                        ardoiseTimerOn
                          ? 'bg-stone-100 border-stone-300 text-[#1C1917]'
                          : 'bg-white border-[#E7E5E0] text-stone-400 hover:text-stone-600'
                      }`}
                    >
                      <Timer className="w-3.5 h-3.5" />
                      {ardoiseTimerOn ? formatTime(ardoiseSeconds) : 'Chrono'}
                    </button>
                  )}
                </div>

                <p className="text-base sm:text-lg font-medium text-[#1C1917] leading-relaxed whitespace-pre-line">{card.prompt}</p>

                {!ardoiseRevealed ? (
                  <button
                    onClick={() => setArdoiseRevealed(true)}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    J'ai écrit sur mon ardoise — Vérifier
                  </button>
                ) : (
                  <div className="space-y-4 pt-2 border-t border-[#E7E5E0]">
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Coche ce que tu as bien écrit sur ton ardoise :
                    </div>
                    <div className="space-y-2">
                      {card.checklist.map((item, idx) => {
                        const isChecked = Boolean(ardoiseChecked[idx]);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setArdoiseChecked((c) => ({ ...c, [idx]: !c[idx] }))}
                            className={`w-full text-left p-3.5 rounded-2xl border text-sm transition flex items-start gap-3 ${
                              isChecked
                                ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                                : 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-700 hover:border-stone-300'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition ${
                                isChecked ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-stone-300'
                              }`}
                            >
                              {isChecked && <Check className="w-3.5 h-3.5" />}
                            </div>
                            <span>{item}</span>
                          </button>
                        );
                      })}
                    </div>

                    {card.tip && (
                      <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                        💡 {card.tip}
                      </div>
                    )}

                    <InlineSheetDrawer natureId={card.natureId} />

                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <button
                        onClick={() => handleArdoiseDecision(false)}
                        className="py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 font-semibold text-sm transition"
                      >
                        À revoir
                      </button>
                      <button
                        onClick={() => handleArdoiseDecision(true)}
                        className="py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                      >
                        C'est bon !
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : card.type === 'axes' ? (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 shadow-xs">
                <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-2 leading-relaxed">
                  {card.sentence}
                </div>

                <p className="text-sm sm:text-base font-semibold text-stone-600 text-center">{card.prompt}</p>

                <div className="space-y-2.5">
                  {card.axes.map((ax, axIdx) => {
                    const picked = axesSelection[axIdx];
                    const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                    return (
                      <div key={axIdx} className="space-y-1">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                          {ax.label}
                        </div>
                        <div className={`grid ${cols} gap-2`}>
                          {ax.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            let cls = isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                              : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40';
                            if (axesSubmitted) {
                              if (optIdx === ax.answer) {
                                cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                              } else if (isSelected) {
                                cls = 'bg-amber-50 border-amber-400 text-amber-950 line-through';
                              } else {
                                cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                              }
                            }
                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={axesSubmitted}
                                onClick={() => setAxesSelection((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!axesSubmitted && (
                  <div className="space-y-3 pt-1">
                    <button
                      type="button"
                      disabled={!allAxesPicked}
                      onClick={handleSubmitAxes}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Valider mes choix
                    </button>

                    {card.hint && (
                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => setShowHint((h) => !h)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          {showHint ? (
                            'Masquer l\'indice'
                          ) : (
                            <>
                              Indice & méthode <span className="hidden sm:inline">(H)</span>
                            </>
                          )}
                        </button>
                        {showHint && (
                          <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                            <strong>Méthode :</strong> {card.hint}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {axesSubmitted && (
                <FeedbackBlock
                  isCorrect={axesAllRight}
                  correctLabel={formatAxesSummary(card.axes)}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(!axesAllRight)}
                />
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {card._isRetry && (
                <div className="text-center text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  On revoit tes erreurs pour bien ancrer
                </div>
              )}
              {card._isReview && !card._isRetry && (
                <div className="text-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 py-1.5 px-3 rounded-full w-fit mx-auto">
                  Réactivation — rappel de l'étape {card._reviewFrom} : {card._reviewTitle}
                </div>
              )}

              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-xs">
                {card.type === 'duel' && (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 text-center">
                      Duel de piège{card.word ? ` — Indice : « ${card.word} »` : ''}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">A</span>
                      {renderHighlighted(card.sentenceA, card.word)}
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-base sm:text-lg text-[#1C1917]">
                      <span className="text-xs font-bold text-stone-400 mr-2">B</span>
                      {renderHighlighted(card.sentenceB, card.word)}
                    </div>
                  </div>
                )}

                {card.type === 'qcm' && card.sentence && (
                  <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                    {renderHighlighted(card.sentence, card.target)}
                  </div>
                )}

                <p className="text-base font-semibold text-stone-700 text-center">{card.prompt}</p>

                {(card.type === 'qcm' || card.type === 'duel') && (
                  <div className="space-y-2.5">
                    {card.options.map((opt, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50/30';
                      if (answered) {
                        if (idx === card.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        else if (idx === selectedOpt) cls = 'bg-amber-50 border-amber-400 text-amber-950';
                        else cls = 'bg-white border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition active:scale-[0.99] flex items-center justify-between gap-2 ${cls}`}
                        >
                          <span>{opt}</span>
                          <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {card.type === 'clickword' && (
                  <div className="flex flex-wrap justify-center gap-2.5 py-3">
                    {card.tokens.map((tok, idx) => {
                      const answered = selectedOpt !== null;
                      let cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400 hover:bg-indigo-50';
                      if (answered) {
                        if (idx === card.correctIndex) cls = 'bg-emerald-100 border-emerald-500 text-emerald-900';
                        else if (idx === selectedOpt) cls = 'bg-amber-100 border-amber-400 text-amber-950';
                        else cls = 'bg-[#FAF9F6] border-[#E7E5E0] text-stone-400';
                      }
                      return (
                        <button
                          key={idx}
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`px-4 py-2.5 rounded-2xl border text-lg font-medium transition ${cls}`}
                        >
                          {tok}
                        </button>
                      );
                    })}
                  </div>
                )}

                {selectedOpt === null && card.hint && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => setShowHint((h) => !h)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {showHint ? (
                        'Masquer l\'indice'
                      ) : (
                        <>
                          Indice & méthode <span className="hidden sm:inline">(H)</span>
                        </>
                      )}
                    </button>
                    {showHint && (
                      <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                        <strong>Méthode :</strong> {card.hint}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {selectedOpt !== null && (
                <FeedbackBlock
                  isCorrect={selectedOpt === correctIdx}
                  correctLabel={optionsList[correctIdx]}
                  explanationRight={card.explanationRight}
                  explanationWrong={card.explanationWrong}
                  testTip={card.testTip}
                  natureId={card.natureId}
                  onContinue={() => goNext(selectedOpt !== correctIdx)}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 9. ONGLET FICHES (ACCORDÉON + MODE MASQUER + 4 COUPLES + EMPHATIQUE)
// ============================================================================

const PHRASES_COUPLES_OVERVIEW = [
  { id: '1', left: 'Phonogramme', right: 'transcrit un son' },
  { id: '2', left: 'Morphogramme', right: 'marque genre, nombre, famille' },
  { id: '3', left: 'Logogramme', right: 'distingue les homophones' }
];

function SheetsView({ topic }) {
  const [openId, setOpenId] = useState(null);
  const [hideMode, setHideMode] = useState(false);
  const [revealed, setRevealed] = useState({});

  useEffect(() => {
    setOpenId(null);
    setRevealed({});
  }, [topic]);

  const toggleRow = (key) => {
    if (!hideMode) return;
    setRevealed((r) => ({ ...r, [key]: !r[key] }));
  };

  const sheetsSource = topic === 'natures' ? NATURES_SHEETS : PHRASES_SHEETS;
  const pitfallsSource = topic === 'natures' ? CLASSIC_PITFALLS_MEMO : PHRASES_PITFALLS_MEMO;

  const renderGroup = (title, colorClass, category) => (
    <div className="space-y-3">
      <h2 className={`text-xs font-bold uppercase tracking-wider px-1 ${colorClass}`}>{title}</h2>
      <div className="space-y-2.5">
        {sheetsSource.filter((s) => s.category === category).map((sheet) => {
          const isOpen = openId === sheet.id;
          return (
            <div key={sheet.id} className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
              <button
                onClick={() => setOpenId(isOpen ? null : sheet.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
              >
                <div className="pr-2">
                  <div className="font-semibold text-[#1C1917]">{sheet.name}</div>
                  <div className="text-xs text-stone-500 mt-0.5">{sheet.summary}</div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-stone-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-stone-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
                  {sheet.cours && (
                    <div className="space-y-3 pb-2">
                      {sheet.cours.split('\n\n').map((para, pi) => (
                        <p key={pi} className="text-sm sm:text-base text-stone-700 leading-relaxed">{para}</p>
                      ))}
                    </div>
                  )}
                  {sheet.pitfalls && (
                    <div className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-950">
                      <strong>Piège à éviter :</strong> {sheet.pitfalls}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-[#1C1917]">Fiches de cours</h1>
          <p className="text-sm text-stone-500 mt-1">
            Renforcement ciblé sur le genre du conte ({topic === 'natures' ? 'Le conte, genre et structure' : 'Conte, auteurs et classe'}).
          </p>
        </div>
        <button
          onClick={() => {
            setHideMode((h) => !h);
            setRevealed({});
          }}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold border transition ${
            hideMode
              ? 'bg-indigo-600 text-white border-indigo-600'
              : 'bg-white text-stone-600 border-[#E7E5E0] hover:border-stone-300'
          }`}
        >
          {hideMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Mode révision {hideMode ? 'actif' : '(masquer)'}
        </button>
      </div>

      {topic === 'natures' ? (
        <>
          {renderGroup('Définir et distinguer le conte', 'text-indigo-600', 'variable')}
          {renderGroup('Structure et merveilleux', 'text-emerald-600', 'invariable')}
        </>
      ) : (
        <>
          {renderGroup('Auteurs et recueils', 'text-indigo-600', 'variable')}
          {renderGroup('Fonctions et conte à l\'école', 'text-emerald-600', 'invariable')}
        </>
      )}

      <div className="space-y-3 pt-2">
        <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 px-1">
          {topic === 'natures'
            ? 'Mémo des pièges classiques (Genre et structure)'
            : 'Mémo des pièges classiques (Auteurs et classe)'}
        </h2>
        <div className="bg-white rounded-3xl border border-[#E7E5E0] overflow-hidden">
          <button
            onClick={() => setOpenId(openId === 'pitfalls' ? null : 'pitfalls')}
            className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-stone-50/60 transition"
          >
            <div>
              <div className="font-semibold text-[#1C1917]">
                {topic === 'natures' ? 'Les pièges incontournables sur les phonèmes' : 'Les pièges incontournables sur le système orthographique'}
              </div>
              <div className="text-xs text-stone-500 mt-0.5">
                {topic === 'natures'
                  ? 'lettre ou phonème, syllabe graphique ou phonique, sourde ou sonore...'
                  : 'phonogramme ou morphogramme, valeur auxiliaire ou zéro, homophones...'}
              </div>
            </div>
            {openId === 'pitfalls' ? <ChevronUp className="w-4 h-4 text-stone-400" /> : <ChevronDown className="w-4 h-4 text-stone-400" />}
          </button>

          {openId === 'pitfalls' && (
            <div className="px-5 pb-5 pt-2 border-t border-[#E7E5E0]/70 space-y-2.5">
              {pitfallsSource.map((p, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0]/80 text-xs space-y-1">
                  <div className="font-bold text-indigo-800">{p.word}</div>
                  <div className="text-stone-700">• {p.caseA}</div>
                  <div className="text-stone-700">• {p.caseB}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ============================================================================
// 10. ONGLET EXAMEN (3 ÉVALUATIONS SIMPLES + BARRE DE CHARGEMENT)
// ============================================================================

function ExamLoadingScreen({ title, done, onCancel }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (done) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [done]);

  const statusText = done
    ? 'Prêt !'
    : seconds < 8
    ? 'Analyse du parcours…'
    : seconds < 25
    ? 'Création du nouveau questionnaire…'
    : 'Vérification des questions et corrigés…';

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#E7E5E0] p-7 sm:p-8 space-y-6 shadow-xs">
        <div className="space-y-1 text-center">
          <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {title}
          </div>
          <h2 className="text-xl font-bold text-[#1C1917]">
            Préparation de l'évaluation
          </h2>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-stone-200 border-t-indigo-600 animate-spin" />
          <div className="text-xs text-stone-500">
            {statusText}
          </div>
          {!done && seconds >= 30 && (
            <div className="text-[11px] text-stone-400 text-center">
              Ça peut prendre un moment, l'IA rédige et vérifie chaque question.
            </div>
          )}
        </div>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-2xl text-xs font-medium text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}

function ExamIntroView({ evaluations, onStart }) {
  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Évaluations /20</h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          20 questions par évaluation, avec correction détaillée et fiches liées.
        </p>
      </div>

      <div className="space-y-3">
        {EVAL_CATALOG.map((item, idx) => {
          const meta = evaluations?.[item.id] || DEFAULT_EVAL_META;
          const doneOnce = (meta.attempts || 0) > 0;
          const isGeneral = item.id === 'general';

          return (
            <div
              key={item.id}
              className={`p-5 rounded-3xl border transition duration-200 ${
                isGeneral
                  ? 'bg-white border-indigo-200 shadow-xs'
                  : 'bg-white/90 border-[#E7E5E0] hover:bg-white'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5 ${
                      doneOnce
                        ? 'bg-emerald-100 text-emerald-700'
                        : isGeneral
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {doneOnce ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#1C1917] text-sm sm:text-base">
                        {item.title}
                      </span>
                      {meta.bestScore !== null && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                          Record : {meta.bestScore}/20
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onStart(item.id)}
                  className={`w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-2xl text-xs font-semibold shrink-0 transition active:scale-[0.98] inline-flex items-center justify-center gap-1.5 ${
                    isGeneral
                      ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                      : 'bg-[#1C1917] hover:bg-stone-800 text-white'
                  }`}
                >
                  {doneOnce ? 'Nouveau sujet' : 'Commencer'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}



function isExamAnswerCorrect(item, ans) {
  if (!item) return false;
  if (item.type === 'axes') {
    if (!ans || typeof ans !== 'object') return false;
    return item.axes.every((ax, idx) => ans[idx] === ax.answer);
  }
  return ans === item.answer;
}

function ExamPlayer({
  mode,
  examTitle,
  initialQuestions: rawQuestions,
  isRetryErrors,
  onClose,
  onRecordResult,
  onContextChange,
  onFinish,
  onRetryErrors,
  onNewEvaluation
}) {
  const initialQuestions = useMemo(() => (rawQuestions || []).map(shuffleCard), [rawQuestions]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [draftAxes, setDraftAxes] = useState({});
  const [finished, setFinished] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [correctionMode, setCorrectionMode] = useState(null); // 'immediate' | 'end'
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    setIndex(0);
    setAnswers({});
    setDraftAxes({});
    setFinished(false);
    setShowHint(false);
    setCorrectionMode(null);
    setFeedback(null);
  }, [initialQuestions]);

  const q = initialQuestions[index];
  const getQuestionPrompt = useCallback((item) => {
    if (item?.prompt) return item.prompt;
    if (item?.target) return `À propos de « ${item.target} » : quelle est la bonne réponse ?`;
    return 'Quelle est la bonne réponse ?';
  }, []);

  useEffect(() => {
    if (finished || !q) {
      onContextChange({ screen: `Évaluation « ${examTitle} » terminée`, exercise: null });
      return;
    }
    const isAxes = q.type === 'axes';
    onContextChange({
      screen: `Évaluation « ${examTitle} » (Question ${index + 1}/${initialQuestions.length})`,
      exercise: {
        type: isAxes ? 'axes' : 'exam',
        sentence: q.sentence,
        target: q.target || '',
        prompt: getQuestionPrompt(q),
        options: isAxes ? q.axes.map((a) => a.options.join(' / ')) : q.options,
        userChoice: null,
        correctAnswer: isAxes ? formatAxesSummary(q.axes) : q.options[q.answer],
        explanation: q.expRight
      }
    });
  }, [finished, q, index, initialQuestions.length, examTitle, onContextChange, getQuestionPrompt]);

  const advanceWithAnswer = useCallback(
    (recordedAns, isRight, chosenStr, correctStr) => {
      onRecordResult(
        q.natureId,
        isRight,
        !isRight
          ? {
              sentence: q.sentence,
              target: q.target || getQuestionPrompt(q),
              chosen: chosenStr,
              correct: correctStr,
              natureId: q.natureId
            }
          : null
      );
      const updated = { ...answers, [index]: recordedAns };
      setAnswers(updated);
      if (correctionMode === 'immediate') {
        setFeedback({ isRight, chosenStr, correctStr });
        return;
      }
      setDraftAxes({});
      setShowHint(false);
      if (index + 1 >= initialQuestions.length) {
        const finalScore = initialQuestions.reduce(
          (acc, item, i) => acc + (isExamAnswerCorrect(item, updated[i]) ? 1 : 0),
          0
        );
        setFinished(true);
        onFinish(finalScore);
      } else {
        setIndex((i) => i + 1);
      }
    },
    [answers, index, initialQuestions, q, onFinish, onRecordResult, getQuestionPrompt, correctionMode]
  );

  const continueAfterFeedback = useCallback(() => {
    setFeedback(null);
    setDraftAxes({});
    setShowHint(false);
    if (index + 1 >= initialQuestions.length) {
      const finalScore = initialQuestions.reduce(
        (acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0),
        0
      );
      setFinished(true);
      onFinish(finalScore);
    } else {
      setIndex((i) => i + 1);
    }
  }, [answers, index, initialQuestions, onFinish]);

  const handlePick = useCallback(
    (optIdx) => {
      const isRight = optIdx === q.answer;
      advanceWithAnswer(optIdx, isRight, q.options[optIdx], q.options[q.answer]);
    },
    [q, advanceWithAnswer]
  );

  const allDraftAxesPicked =
    q?.type === 'axes' &&
    Array.isArray(q.axes) &&
    q.axes.every((_, idx) => draftAxes[idx] !== undefined);

  const handleSubmitDraftAxes = useCallback(() => {
    if (!q || q.type !== 'axes' || !allDraftAxesPicked) return;
    const isRight = q.axes.every((ax, idx) => draftAxes[idx] === ax.answer);
    const chosenStr = formatAxesSummary(q.axes, draftAxes);
    const correctStr = formatAxesSummary(q.axes);
    advanceWithAnswer({ ...draftAxes }, isRight, chosenStr, correctStr);
  }, [q, allDraftAxesPicked, draftAxes, advanceWithAnswer]);

  useEffect(() => {
    if (finished || !q || correctionMode === null) return;
    const onKeyDown = (e) => {
      if (feedback) {
        if (e.key === 'Enter') {
          e.preventDefault();
          continueAfterFeedback();
        }
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'h' && q.hint) {
        e.preventDefault();
        setShowHint((h) => !h);
        return;
      }
      if (q.type === 'axes') {
        if (e.key === 'Enter' && allDraftAxesPicked) {
          e.preventDefault();
          handleSubmitDraftAxes();
        }
        return;
      }
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < q.options.length) handlePick(idx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, q, allDraftAxesPicked, handlePick, handleSubmitDraftAxes, correctionMode, feedback, continueAfterFeedback]);

  const score = initialQuestions.reduce((acc, item, i) => acc + (isExamAnswerCorrect(item, answers[i]) ? 1 : 0), 0);
  const wrongItems = initialQuestions.filter((item, i) => !isExamAnswerCorrect(item, answers[i]));
  const progressPct = finished ? 100 : Math.round(((index + 1) / initialQuestions.length) * 100);

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col pb-24">
      <div className="max-w-2xl w-full mx-auto px-4 sm:px-5 pt-4 sm:pt-6 pb-3 sm:pb-4 flex items-center gap-3 sm:gap-4">
        <button onClick={onClose} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 hover:text-[#1C1917] transition">
          <X className="w-4 h-4" /> Quitter
        </button>
        <div className="flex-1 h-2 bg-stone-200/80 rounded-full overflow-hidden">
          <div className="h-full bg-indigo-600 rounded-full transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
        <span className="text-xs font-medium text-stone-400 tabular-nums">
          {finished ? initialQuestions.length : index + 1}/{initialQuestions.length}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-5 py-4 sm:py-6">
        <div className="max-w-2xl w-full">
          {finished ? (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-[#E7E5E0] p-8 text-center space-y-5 shadow-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {isRetryErrors ? 'Rattrapage des erreurs' : examTitle}
                </div>
                <div className="text-5xl font-bold text-indigo-600">
                  {score} <span className="text-2xl text-stone-300">/ {initialQuestions.length}</span>
                </div>
                <div className="space-y-2.5 pt-2 max-w-sm mx-auto">
                  {wrongItems.length > 0 && (
                    <button
                      onClick={() => onRetryErrors(wrongItems)}
                      className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition inline-flex items-center justify-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rejouer uniquement mes erreurs ({wrongItems.length})
                    </button>
                  )}
                  <button
                    onClick={onNewEvaluation}
                    className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Nouvelle évaluation
                  </button>
                  <button onClick={onClose} className="w-full py-2.5 rounded-2xl text-stone-500 hover:text-stone-800 text-sm transition">
                    Retour aux évaluations
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-500 px-1">Correction détaillée</h3>
                {initialQuestions.map((item, i) => {
                  const isOk = isExamAnswerCorrect(item, answers[i]);
                  const isAxes = item.type === 'axes';
                  const userLabel = isAxes
                    ? formatAxesSummary(item.axes, answers[i])
                    : item.options[answers[i]];
                  const correctLabel = isAxes
                    ? formatAxesSummary(item.axes)
                    : item.options[item.answer];
                  return (
                    <div key={i} className="bg-white rounded-3xl border border-[#E7E5E0] p-5 space-y-2.5 text-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="font-medium text-[#1C1917]">{renderHighlighted(item.sentence, item.target)}</div>
                        {isOk ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <XCircle className="w-5 h-5 text-amber-600 shrink-0" />}
                      </div>
                      {item.prompt && <div className="text-xs text-stone-500">{item.prompt}</div>}
                      {!isOk && <div className="text-xs text-amber-800">Ta réponse : {userLabel}</div>}
                      <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {correctLabel}</div>
                      <p className="text-xs text-stone-600">{isOk ? item.expRight : `${item.expWrong} ${item.expRight}`}</p>
                      <div className="text-xs text-stone-500">💡 {item.testTip}</div>
                      <InlineSheetDrawer natureId={item.natureId} />
                    </div>
                  );
                })}
              </div>
            </div>
          ) : correctionMode === null ? (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-5 shadow-xs text-center">
              <div className="text-xs font-semibold uppercase tracking-wider text-stone-400">{examTitle}</div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917]">Comment veux-tu la correction ?</h2>
              <div className="space-y-2.5 pt-1">
                <button
                  onClick={() => setCorrectionMode('immediate')}
                  className="w-full py-4 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition text-left"
                >
                  Au fur et à mesure
                  <span className="block text-xs font-normal text-indigo-100 mt-0.5">Tu vois la bonne réponse et l'explication après chaque question, pour apprendre de tes erreurs tout de suite.</span>
                </button>
                <button
                  onClick={() => setCorrectionMode('end')}
                  className="w-full py-4 px-5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold transition text-left"
                >
                  À la fin, comme un vrai examen
                  <span className="block text-xs font-normal text-stone-300 mt-0.5">Aucun retour avant la dernière question, puis la correction détaillée complète.</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-[#E7E5E0] p-6 sm:p-8 space-y-6 shadow-xs">
              {mode === 'general' && (
                <div className="text-center">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500 text-[11px] font-medium">
                    {PHRASES_SHEET_IDS.has(q.natureId) ? 'Auteurs et classe' : 'Genre et structure'}
                  </span>
                </div>
              )}
              <div className="text-xl sm:text-2xl font-medium text-[#1C1917] text-center py-3 leading-relaxed">
                {renderHighlighted(q.sentence, q.target)}
              </div>
              <p className="text-sm font-semibold text-stone-500 text-center">
                {getQuestionPrompt(q)}
              </p>

              {q.type === 'axes' ? (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    {q.axes.map((ax, axIdx) => {
                      const picked = draftAxes[axIdx];
                      const cols = ax.options.length === 3 ? 'grid-cols-3' : 'grid-cols-2';
                      return (
                        <div key={axIdx} className="space-y-1">
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 px-1">
                            {ax.label}
                          </div>
                          <div className={`grid ${cols} gap-2`}>
                            {ax.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={!!feedback}
                                  onClick={() => setDraftAxes((prev) => ({ ...prev, [axIdx]: optIdx }))}
                                  className={`px-3 py-3 rounded-2xl border text-xs sm:text-sm transition active:scale-[0.98] text-center ${
                                    feedback && optIdx === ax.answer
                                      ? 'bg-emerald-600 border-emerald-600 text-white font-semibold shadow-xs'
                                      : feedback && isSelected
                                      ? 'bg-amber-500 border-amber-500 text-white font-semibold shadow-xs'
                                      : isSelected
                                      ? 'bg-indigo-600 border-indigo-600 text-white font-semibold shadow-xs'
                                      : 'bg-[#FAF9F6] border-[#E7E5E0] text-[#1C1917] hover:border-indigo-300 hover:bg-indigo-50/40'
                                  }`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {!feedback && (
                  <button
                    type="button"
                    disabled={!allDraftAxesPicked}
                    onClick={handleSubmitDraftAxes}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-35 text-white font-semibold text-sm transition active:scale-[0.98]"
                  >
                    Valider mes choix
                  </button>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      disabled={!!feedback}
                      onClick={() => handlePick(idx)}
                      className={`w-full text-left px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl border text-sm sm:text-base transition flex items-center justify-between gap-2 ${
                        feedback && idx === q.answer
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
                          : feedback && answers[index] === idx
                          ? 'border-amber-500 bg-amber-50 text-amber-900'
                          : 'border-[#E7E5E0] hover:border-indigo-400 hover:bg-indigo-50/40 text-[#1C1917] active:scale-[0.99]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="hidden sm:inline text-xs text-stone-400 font-mono">{idx + 1}</span>
                    </button>
                  ))}
                </div>
              )}

              {feedback && (
                <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 text-sm ${feedback.isRight ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`}>
                  <div className={`font-bold ${feedback.isRight ? 'text-emerald-800' : 'text-amber-800'}`}>
                    {feedback.isRight ? 'Exact !' : 'Pas tout à fait.'}
                  </div>
                  {!feedback.isRight && <div className="text-xs text-amber-800">Ta réponse : {feedback.chosenStr}</div>}
                  <div className="text-xs font-semibold text-emerald-700">Bonne réponse : {feedback.correctStr}</div>
                  <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">{feedback.isRight ? q.expRight : `${q.expWrong || ''} ${q.expRight || ''}`}</p>
                  {q.testTip && <div className="text-xs text-stone-500">💡 {q.testTip}</div>}
                  <button
                    onClick={continueAfterFeedback}
                    className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition inline-flex items-center justify-center gap-2"
                  >
                    {index + 1 >= initialQuestions.length ? 'Voir mon résultat' : 'Question suivante'} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {q.hint && (
                <div className="pt-1 text-center">
                  <button onClick={() => setShowHint((h) => !h)} className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-400 hover:text-indigo-600 transition">
                    <HelpCircle className="w-3.5 h-3.5" /> {showHint ? 'Masquer l\'indice' : 'Indice & méthode (H)'}
                  </button>
                  {showHint && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 text-left">
                      <strong>Méthode :</strong> {q.hint}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// 11. ASSISTANT DISCRET (GÉNÉRATEUR DE QCM À LA VOLÉE + MARKDOWN PROPRE)
// ============================================================================

function ChatQcmCard({ qcm, onAnswered, onFollowUp }) {
  const [picked, setPicked] = useState(null);

  const handleChoose = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    onAnswered(idx === qcm.correctIndex, qcm.options[idx]);
  };

  return (
    <div className="mt-2 p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] space-y-2.5 text-xs">
      {qcm.nature && (
        <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
          Exercice sur mesure · {qcm.nature}
        </div>
      )}
      {qcm.phrase && (
        <div className="text-sm font-medium text-[#1C1917] leading-relaxed">
          {renderEqualHighlighted(qcm.phrase)}
        </div>
      )}
      <div className="font-semibold text-stone-700">{renderInlineMarkdown(qcm.question)}</div>
      <div className="space-y-1.5">
        {qcm.options.map((opt, idx) => {
          let cls = 'bg-white border-[#E7E5E0] text-[#1C1917] hover:border-indigo-400';
          if (picked !== null) {
            if (idx === qcm.correctIndex) cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
            else if (idx === picked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
            else cls = 'bg-white border-[#E7E5E0] text-stone-400';
          }
          return (
            <button
              key={idx}
              disabled={picked !== null}
              onClick={() => handleChoose(idx)}
              className={`w-full text-left px-3 py-2 rounded-xl border transition ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="space-y-2">
          <div
            className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
              picked === qcm.correctIndex
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            <div className="font-bold">
              {picked === qcm.correctIndex ? 'Bonne réponse !' : `Pas tout à fait — Bonne réponse : ${qcm.options[qcm.correctIndex]}`}
            </div>
            {qcm.explication && <MarkdownText text={qcm.explication} />}
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => onFollowUp(`Crée-moi un autre QCM sur ce même point (${qcm.nature}) avec une nouvelle phrase.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Un autre sur ce point
            </button>
            <button
              type="button"
              onClick={() => onFollowUp(`Explique-moi autrement la règle de ce QCM (${qcm.nature}) avec une astuce simple.`)}
              className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-indigo-300 text-[11px] text-stone-600 transition"
            >
              Explique autrement
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FloatingAssistant({ topic, liveContext, progress, onRecordResult, apiKey, onOpenKeyModal }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      rawText: 'Bonjour ! Je suis là si tu bloques sur un exercice d\'orthographe (phonèmes, syllabes, graphèmes), si tu veux comprendre un piège ou t\'entraîner sur un point précis.',
      segments: [{ type: 'text', content: 'Bonjour ! Je suis là si tu bloques sur un exercice d\'orthographe (phonèmes, syllabes, graphèmes), si tu veux comprendre un piège ou t\'entraîner sur un point précis.' }]
    }
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const buildSystemPrompt = useCallback(() => {
    const activeSteps = topic === 'natures' ? STEPS_DATA : PHRASES_STEPS_DATA;

    const statsEntries = Object.entries(progress.stats).map(([id, s]) => {
      const total = s.right + s.wrong;
      const rate = total > 0 ? Math.round((s.right / total) * 100) : 100;
      const sheet = ALL_SHEETS.find((n) => n.id === id);
      return { id, name: sheet ? sheet.name : id, right: s.right, wrong: s.wrong, rate };
    });
    const weak = statsEntries.filter((e) => e.wrong > 0).sort((a, b) => a.rate - b.rate).slice(0, 3);

    const statsSummary = statsEntries.length
      ? statsEntries.map((e) => `${e.name}: ${e.right}/${e.right + e.wrong} (${e.rate}%)`).join(', ')
      : 'Aucune statistique enregistrée.';

    const weakSummary = weak.length
      ? weak.map((w) => `${w.name} (${w.rate}% de réussite)`).join(', ')
      : 'Aucune lacune détectée pour le moment.';

    const errorsSummary = progress.recentErrors.length
      ? progress.recentErrors
          .map((e, i) => `${i + 1}. "${e.sentence}" (cible: "${e.target}") -> choisi "${e.chosen}", attendu "${e.correct}" (${e.natureId})`)
          .join('\n')
      : 'Aucune erreur récente.';

    const currentExoSummary = liveContext.exercise
      ? `Exercice affiché : "${liveContext.exercise.sentence}" | Cible : "${liveContext.exercise.target}" | Consigne : "${liveContext.exercise.prompt}" | Choix : ${(liveContext.exercise.options || []).join(', ')} | Réponse élève : ${liveContext.exercise.userChoice || 'pas encore répondu'} | Bonne réponse : ${liveContext.exercise.correctAnswer}`
      : 'Aucun exercice affiché à l\'écran.';

    return `Tu es un tuteur de littérature calme, spécialiste du conte,, précis, concis et bienveillant intégré dans la plateforme "ConteMaître".
Tu aides un étudiant de L1 Licence professorat des écoles (ISFEC Bretagne) à réviser l'orthographe pour son partiel, à partir de son cours.

RÉFÉRENTIEL EXACT DU COURS :
- Phonème = plus petit son qui distingue le sens (sac/lac) ; 36 phonèmes ; lettre ≠ phonème.
- API : 16 phonèmes vocaliques (12 oraux, 4 nasaux), consonnes sourdes/sonores, occlusives/constrictives, semi-consonnes [j], [w], [ɥ].
- Syllabe = attaque + noyau + coda ; ouverte/fermée ; syllabes graphiques ≠ phoniques ; e caduc.
- Graphème = unité graphique minimale ; digramme, trigramme, signe diacritique.
- Plurisystème de Catach : phonogrammes, morphogrammes grammaticaux et lexicaux, logogrammes grammaticaux et lexicaux.
- Valeurs des lettres : de base, de position, auxiliaire, zéro. Erreurs d'élèves selon Catach.
- Chapitre actif : ${topic === 'natures' ? 'Le conte, genre et structure' : 'Conte, auteurs et classe'}
- Écran actif : ${liveContext.screen}
- Étapes du parcours terminées dans ce chapitre : ${progress.completedSteps.length}/${activeSteps.length} (${progress.completedSteps.join(', ') || 'aucune'})
- ${currentExoSummary}
- Statistiques : ${statsSummary}
- Notions les plus faibles : ${weakSummary}
- 10 dernières erreurs :
${errorsSummary}

PROTOCOLE DE CRÉATION DE QCM INTERACTIFS :
Dès que l'élève te demande un exercice, un QCM, de s'entraîner, ou que tu estimes utile de tester un point précis sur ses lacunes (dans le chapitre actif par défaut), INVENTE toi-même un QCM original en utilisant STRICTEMENT ce format exact :
[[QCM]]
QUESTION: La consigne courte
PHRASE: La phrase complète avec le mot cible entouré de ==mot== si pertinent (facultatif si question pure de cours ou portant sur toute la phrase)
OPTIONS: Choix 1 | Choix 2 | Choix 3 | Choix 4
REPONSE: 0
NATURE: Nom de la notion travaillée (ex: Phonème, Graphème, Morphogramme...)
EXPLICATION: Explication claire et rigoureuse + test infaillible pour retenir
[[/QCM]]
(REPONSE est l'index 0, 1, 2 ou 3 de la bonne réponse dans OPTIONS. Vérifie toujours que REPONSE correspond exactement au bon choix !)`;
  }, [topic, liveContext, progress]);

  const sendMessage = async (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', rawText: trimmed, segments: [{ type: 'text', content: trimmed }] };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const replyRaw = await callGeminiWithBackoff(buildSystemPrompt(), newMessages.slice(-10), apiKey);
      const segments = parseAssistantResponse(replyRaw);
      setMessages((prev) => [...prev, { role: 'assistant', rawText: replyRaw, segments }]);
    } catch (err) {
      const isNoKey = err?.message === 'NO_API_KEY';
      const errText = isNoKey
        ? 'Aucune clé API n\'est configurée. Clique sur l\'icône clé en haut pour en ajouter une.'
        : 'Désolé, je n\'ai pas réussi à joindre l\'assistant pour le moment. Vérifie ta clé ou réessaie dans un instant.';
      setMessages((prev) => [...prev, { role: 'assistant', rawText: errText, segments: [{ type: 'text', content: errText }] }]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 px-4 py-2.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1C1917] sm:bg-white/95 border border-[#1C1917] sm:border-[#E7E5E0] text-white sm:text-stone-600 hover:sm:text-[#1C1917] hover:sm:border-stone-300 shadow-md sm:shadow-xs text-xs font-semibold sm:font-medium transition active:scale-95"
        aria-label="Ouvrir l'assistant d'aide"
      >
        <MessageCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-white/80 sm:text-stone-400" />
        Aide
      </button>
    );
  }

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-5 sm:right-5 z-50 sm:w-[380px] sm:h-[540px] sm:max-h-[82vh] bg-white sm:rounded-3xl sm:border border-[#E7E5E0] shadow-xl flex flex-col overflow-hidden">
      <div className="px-4 py-3.5 sm:py-3 border-b border-[#E7E5E0] flex items-center justify-between bg-[#FAF9F6]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-indigo-600 sm:text-stone-400" />
          <span className="text-sm sm:text-xs font-semibold text-[#1C1917]">Assistant orthographe</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            title="Clé API"
            aria-label="Configurer la clé API"
          >
            <Key className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 sm:p-1 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>
      </div>

      {!apiKey && (
        <div className="px-4 py-2 bg-stone-50 border-b border-[#E7E5E0] flex items-center justify-between gap-2 text-xs text-stone-600">
          <span>Clé API non configurée.</span>
          <button
            type="button"
            onClick={() => onOpenKeyModal?.()}
            className="px-2.5 py-1 rounded-xl bg-[#1C1917] text-white font-medium text-[11px] shrink-0 active:scale-95 transition"
          >
            Configurer
          </button>
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
            {m.segments.map((seg, sIdx) =>
              seg.type === 'text' ? (
                <div
                  key={sIdx}
                  className={`max-w-[90%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-[#1C1917] text-white rounded-br-md'
                      : 'bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] rounded-bl-md'
                  }`}
                >
                  {m.role === 'user' ? seg.content : <MarkdownText text={seg.content} />}
                </div>
              ) : (
                <div key={sIdx} className="w-full">
                  <ChatQcmCard
                    qcm={seg.qcm}
                    onAnswered={(isRight, chosenLabel) => {
                      const natureId = mapNatureNameToId(seg.qcm.nature, topic);
                      onRecordResult(
                        natureId,
                        isRight,
                        !isRight
                          ? {
                              sentence: seg.qcm.phrase || seg.qcm.question,
                              target: seg.qcm.nature,
                              chosen: chosenLabel,
                              correct: seg.qcm.options[seg.qcm.correctIndex],
                              natureId
                            }
                          : null
                      );
                    }}
                    onFollowUp={(msg) => sendMessage(msg)}
                  />
                </div>
              )
            )}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 text-xs text-stone-400 px-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Réflexion...
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[#E7E5E0] bg-[#FAF9F6]/70 space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                liveContext.exercise
                  ? 'Aide-moi sur l\'exercice affiché sans me donner tout de suite la réponse.'
                  : 'Par quoi me conseilles-tu de commencer dans ce chapitre ?'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            {liveContext.exercise ? 'Aide sur cet exo' : 'Conseil révision'}
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => sendMessage('Quelles sont mes lacunes actuelles d\'après mes erreurs ?')}
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Mes lacunes
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() =>
              sendMessage(
                topic === 'natures'
                  ? 'Crée-moi un QCM sur mesure sur la morphologie lexicale (mes lacunes ou un piège classique).'
                  : 'Crée-moi un QCM sur mesure sur le système orthographique (mes lacunes ou un piège classique).'
              )
            }
            className="px-2.5 py-1 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-[11px] text-stone-600 transition"
          >
            Crée-moi un QCM
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pose une question ou demande un exercice..."
            className="flex-1 bg-white border border-[#E7E5E0] rounded-2xl px-3.5 py-2 text-xs text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-400"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="p-2.5 sm:p-2 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white transition"
            aria-label="Envoyer"
          >
            <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
}





// ============================================================================
// 13. GESTION CLÉ API + PARTAGE DOUBLE TECHNO (WEBRTC P2P + RELAIS HTTPS E2EE)
// ============================================================================

function ApiKeyP2PModal({ apiKey, onSaveKey, onClose }) {
  const [mode, setMode] = useState('manual'); // 'manual' | 'receive' | 'share'

  // --- État Partage (Host) ---
  const [shareCode, setShareCode] = useState('');
  const [hostStatus, setHostStatus] = useState('idle'); // 'idle' | 'starting' | 'waiting' | 'error'
  const [hostError, setHostError] = useState('');
  const [copied, setCopied] = useState(false);
  const [pendingReq, setPendingReq] = useState(null); // { reqId, deviceName, conn?, via }
  const [sentCount, setSentCount] = useState(0);
  const hostPeerRef = useRef(null);
  const hostEsRef = useRef(null);
  const hostRelayRef = useRef(null); // { topic, cryptoKey, senderId }
  const seenReqIdsRef = useRef(new Set());

  // --- État Réception (Client) ---
  const [codeInput, setCodeInput] = useState('');
  const [clientStatus, setClientStatus] = useState('idle'); // 'idle' | 'connecting' | 'waiting_approval' | 'success' | 'error'
  const [clientMessage, setClientMessage] = useState('');
  const clientPeerRef = useRef(null);
  const clientEsRef = useRef(null);
  const clientTimeoutRef = useRef(null);
  const clientDoneRef = useRef(false);

  // --- État Manuel ---
  const [manualKey, setManualKey] = useState(apiKey || '');
  const [manualSaved, setManualSaved] = useState(false);

  const cleanupHost = useCallback(() => {
    if (hostPeerRef.current) {
      try {
        hostPeerRef.current.destroy();
      } catch {
        // ignore
      }
      hostPeerRef.current = null;
    }
    if (hostEsRef.current) {
      try {
        hostEsRef.current.close();
      } catch {
        // ignore
      }
      hostEsRef.current = null;
    }
    hostRelayRef.current = null;
    seenReqIdsRef.current.clear();
    setPendingReq(null);
    setHostStatus('idle');
    setShareCode('');
  }, []);

  const cleanupClient = useCallback(() => {
    if (clientTimeoutRef.current) {
      clearTimeout(clientTimeoutRef.current);
      clientTimeoutRef.current = null;
    }
    if (clientPeerRef.current) {
      try {
        clientPeerRef.current.destroy();
      } catch {
        // ignore
      }
      clientPeerRef.current = null;
    }
    if (clientEsRef.current) {
      try {
        clientEsRef.current.close();
      } catch {
        // ignore
      }
      clientEsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupHost();
      cleanupClient();
    };
  }, [cleanupHost, cleanupClient]);

  const switchMode = (nextMode) => {
    if (nextMode !== 'share') cleanupHost();
    if (nextMode !== 'receive') {
      cleanupClient();
      setClientStatus('idle');
      setClientMessage('');
    }
    setMode(nextMode);
  };

  // --- Démarrer le partage (Double techno : WebRTC + Relais HTTPS/SSE E2EE) ---
  const startSharing = async () => {
    if (!apiKey) {
      setHostError('Ajoute d\'abord ta clé API dans l\'onglet « Ma clé ».');
      setHostStatus('error');
      return;
    }
    cleanupHost();
    setHostError('');
    setHostStatus('starting');

    try {
      const code = generateP2PCode(5);
      const senderId = `host_${Math.random().toString(36).slice(2, 10)}`;
      const { topic, cryptoKey } = await deriveRelayContext(code);
      hostRelayRef.current = { topic, cryptoKey, senderId };

      const handleIncomingRequest = (reqId, deviceName, conn = null) => {
        const key = reqId || `${deviceName}_${Date.now()}`;
        if (seenReqIdsRef.current.has(key)) {
          // Si on reçoit la même demande sur le 2e canal, on attache juste la connexion WebRTC si dispo
          if (conn) {
            setPendingReq((curr) => (curr && curr.reqId === key ? { ...curr, conn } : curr));
          }
          return;
        }
        seenReqIdsRef.current.add(key);
        setPendingReq({
          reqId: key,
          deviceName: typeof deviceName === 'string' ? deviceName : 'Un appareil',
          conn
        });
      };

      // Techno 1 : Relais HTTPS/SSE chiffré de bout en bout (fonctionne sur tous les mobiles 4G/5G/iOS/Android)
      subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.type === 'REQUEST_KEY') handleIncomingRequest(payload.reqId, payload.deviceName, null);
      }).then((sub) => { hostEsRef.current = sub; }).catch(() => {});

      // Dès que le canal HTTPS est prêt, on affiche immédiatement le code (pas besoin d'attendre WebRTC)
      setShareCode(code);
      setHostStatus('waiting');

      // Techno 2 : WebRTC P2P direct (en parallèle, silencieux si bloqué par un réseau mobile/pare-feu)
      loadPeerJS()
        .then((Peer) => {
          if (!hostRelayRef.current || hostRelayRef.current.senderId !== senderId) return;
          const peer = new Peer(`${P2P_PREFIX}${code}`, PEER_CONFIG);
          hostPeerRef.current = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (data) => {
              if (data && data.type === 'REQUEST_KEY') {
                handleIncomingRequest(data.reqId, data.deviceName, conn);
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE reste actif
          });
        })
        .catch(() => {
          // Silencieux : le relais HTTPS E2EE reste actif
        });
    } catch (err) {
      setHostError(err?.message || 'Impossible d\'ouvrir le partage.');
      setHostStatus('error');
    }
  };

  const handleApproveRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);
    let sent = false;

    // Envoi via WebRTC si connecté
    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'API_KEY', reqId: req.reqId, apiKey });
        sent = true;
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 1200);
      } catch {
        // fallback sur relais
      }
    }

    // Envoi via Relais HTTPS E2EE (garantit la réception sur mobile)
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'API_KEY',
          reqId: req.reqId,
          senderId,
          apiKey
        });
        sent = true;
      } catch {
        // ignore si WebRTC a déjà envoyé
      }
    }

    if (sent) {
      setSentCount((c) => c + 1);
    } else {
      setHostError('Échec de l\'envoi. Demande à l\'autre appareil de réessayer.');
    }
  };

  const handleRejectRequest = async () => {
    if (!pendingReq) return;
    const req = pendingReq;
    setPendingReq(null);

    if (req.conn && req.conn.open) {
      try {
        req.conn.send({ type: 'REJECTED', reqId: req.reqId });
        setTimeout(() => {
          try {
            req.conn.close();
          } catch {
            // ignore
          }
        }, 400);
      } catch {
        // ignore
      }
    }
    if (hostRelayRef.current) {
      try {
        const { topic, cryptoKey, senderId } = hostRelayRef.current;
        await sendRelayMessage(topic, cryptoKey, {
          type: 'REJECTED',
          reqId: req.reqId,
          senderId
        });
      } catch {
        // ignore
      }
    }
  };

  const handleCopyCode = async () => {
    if (!shareCode) return;
    try {
      await navigator.clipboard.writeText(shareCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  // --- Demander la clé via code (Double techno : Relais HTTPS/SSE E2EE + WebRTC P2P) ---
  const requestKeyByCode = async (e) => {
    if (e) e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleaned.length < 4 || cleaned.length > 5) {
      setClientStatus('error');
      setClientMessage('Entre le code de 4 ou 5 caractères affiché sur l\'autre écran.');
      return;
    }

    cleanupClient();
    clientDoneRef.current = false;
    setClientStatus('connecting');
    setClientMessage('Envoi de la demande...');

    const reqId = `req_${Math.random().toString(36).slice(2, 10)}`;
    const senderId = `client_${Math.random().toString(36).slice(2, 10)}`;
    const deviceName = detectDeviceLabel();

    const finishSuccess = (receivedKey) => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      onSaveKey(receivedKey.trim());
      setManualKey(receivedKey.trim());
      cleanupClient();
      setClientStatus('success');
      setClientMessage('Clé API reçue et enregistrée sur cet appareil.');
    };

    const finishRejected = () => {
      if (clientDoneRef.current) return;
      clientDoneRef.current = true;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('La demande a été refusée par l\'autre appareil.');
    };

    clientTimeoutRef.current = setTimeout(() => {
      if (clientDoneRef.current) return;
      cleanupClient();
      setClientStatus('error');
      setClientMessage('Aucune réponse : vérifie que le code est exact et que l\'autre écran est ouvert sur « Partager ».');
    }, 30000);

    try {
      const { topic, cryptoKey } = await deriveRelayContext(cleaned);

      // Techno 1 : Relais HTTPS/SSE E2EE (écoute d'abord, puis POST de la demande)
      const sub = await subscribeRelay(topic, cryptoKey, (payload) => {
        if (payload.senderId === senderId) return;
        if (payload.reqId && payload.reqId !== reqId) return;
        if (payload.type === 'API_KEY' && typeof payload.apiKey === 'string' && payload.apiKey.trim()) finishSuccess(payload.apiKey);
        else if (payload.type === 'REJECTED') finishRejected();
      });
      clientEsRef.current = sub;

      // Envoie la demande chiffrée sur le relais HTTPS
      await sendRelayMessage(topic, cryptoKey, {
        type: 'REQUEST_KEY',
        reqId,
        senderId,
        deviceName
      });

      if (!clientDoneRef.current) {
        setClientStatus('waiting_approval');
        setClientMessage('Demande envoyée — valide sur l\'autre écran pour recevoir la clé.');
      }

      // Techno 2 : WebRTC P2P en parallèle (silencieux si bloqué sur mobile)
      loadPeerJS()
        .then((Peer) => {
          if (clientDoneRef.current) return;
          const peer = new Peer(PEER_CONFIG);
          clientPeerRef.current = peer;
          peer.on('open', () => {
            if (clientDoneRef.current) return;
            const conn = peer.connect(`${P2P_PREFIX}${cleaned}`, { reliable: true });
            conn.on('open', () => {
              conn.send({ type: 'REQUEST_KEY', reqId, deviceName });
            });
            conn.on('data', (data) => {
              if (data && data.type === 'API_KEY' && typeof data.apiKey === 'string' && data.apiKey.trim()) {
                finishSuccess(data.apiKey);
              } else if (data && data.type === 'REJECTED') {
                finishRejected();
              }
            });
          });
          peer.on('error', () => {
            // Silencieux : le relais HTTPS E2EE gère la transmission
          });
        })
        .catch(() => {
          // Silencieux
        });
    } catch {
      if (!clientDoneRef.current) {
        cleanupClient();
        setClientStatus('error');
        setClientMessage('Impossible d\'envoyer la demande. Vérifie ta connexion internet.');
      }
    }
  };

  const maskedKey = apiKey
    ? `${apiKey.slice(0, 6)}••••••••${apiKey.slice(-4)}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#E7E5E0] shadow-xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E7E5E0] bg-[#FAF9F6] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4 text-stone-500" />
            <h2 className="font-bold text-sm sm:text-base text-[#1C1917]">Clé API</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-stone-400 hover:text-[#1C1917] hover:bg-stone-200/60 transition"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Onglets */}
        <div className="px-4 pt-3 pb-1 bg-white">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-stone-100 text-xs font-semibold">
            <button
              type="button"
              onClick={() => switchMode('manual')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'manual' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              Ma clé
            </button>
            <button
              type="button"
              onClick={() => switchMode('receive')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'receive' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              Recevoir
            </button>
            <button
              type="button"
              onClick={() => switchMode('share')}
              className={`py-2 rounded-xl transition flex items-center justify-center gap-1.5 ${
                mode === 'share' ? 'bg-white text-[#1C1917] shadow-xs' : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              <Share2 className="w-3.5 h-3.5" />
              Partager
            </button>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* ONGLET MA CLÉ (PAR DÉFAUT) */}
          {mode === 'manual' && (
            <div className="space-y-4">
              {apiKey && (
                <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="font-mono text-emerald-900 truncate">{maskedKey}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveKey('');
                      setManualKey('');
                    }}
                    className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-100 transition shrink-0"
                    title="Supprimer la clé"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-stone-700">Clé API Google Gemini</label>
                <input
                  type="password"
                  value={manualKey}
                  onChange={(e) => {
                    setManualKey(e.target.value);
                    setManualSaved(false);
                  }}
                  placeholder="AIzaSy..."
                  className="w-full px-3.5 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-sm font-mono text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-indigo-500"
                />
                <p className="text-[11px] text-stone-500 leading-relaxed">
                  Stockée uniquement dans ton navigateur (localStorage).
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSaveKey(manualKey);
                  setManualSaved(true);
                  setTimeout(() => setManualSaved(false), 2000);
                }}
                disabled={!manualKey.trim()}
                className="w-full py-3 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition"
              >
                {manualSaved ? 'Clé enregistrée !' : 'Enregistrer'}
              </button>
            </div>
          )}

          {/* ONGLET RECEVOIR */}
          {mode === 'receive' && (
            <div className="space-y-4">
              <div className="text-xs text-stone-600 leading-relaxed">
                Entre le code à 5 caractères affiché sur un autre appareil connecté pour lui demander sa clé.
              </div>

              <form onSubmit={requestKeyByCode} className="space-y-3">
                <input
                  type="text"
                  inputMode="text"
                  autoCapitalize="characters"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={5}
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="EX: K7M9P"
                  disabled={clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full text-center font-mono text-2xl sm:text-3xl font-bold tracking-[0.25em] py-3.5 px-4 rounded-2xl bg-[#FAF9F6] border border-[#E7E5E0] text-[#1C1917] placeholder:text-stone-300 focus:outline-none focus:border-indigo-500 uppercase"
                />

                <button
                  type="submit"
                  disabled={codeInput.trim().length < 4 || clientStatus === 'connecting' || clientStatus === 'waiting_approval'}
                  className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 disabled:opacity-40 text-white font-semibold text-sm transition active:scale-[0.98] inline-flex items-center justify-center gap-2"
                >
                  {clientStatus === 'connecting' || clientStatus === 'waiting_approval' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {clientStatus === 'connecting' ? 'Envoi...' : 'En attente de validation...'}
                    </>
                  ) : (
                    'Demander la clé'
                  )}
                </button>
              </form>

              {clientMessage && (
                <div
                  className={`p-3.5 rounded-2xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                    clientStatus === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : clientStatus === 'error'
                      ? 'bg-rose-50 border-rose-200 text-rose-900'
                      : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                  }`}
                >
                  {clientStatus === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : clientStatus === 'error' ? (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  ) : (
                    <Loader2 className="w-4 h-4 text-indigo-600 animate-spin shrink-0 mt-0.5" />
                  )}
                  <span>{clientMessage}</span>
                </div>
              )}

              {clientStatus === 'success' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition"
                >
                  Fermer
                </button>
              )}
            </div>
          )}

          {/* ONGLET PARTAGER */}
          {mode === 'share' && (
            <div className="space-y-4">
              {!apiKey ? (
                <div className="p-4 rounded-2xl bg-stone-50 border border-[#E7E5E0] text-xs text-stone-600 space-y-2.5">
                  <p>Ajoute d'abord ta clé dans l'onglet <strong>Ma clé</strong> pour pouvoir la partager.</p>
                  <button
                    type="button"
                    onClick={() => switchMode('manual')}
                    className="px-3 py-1.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs"
                  >
                    Aller à Ma clé
                  </button>
                </div>
              ) : (
                <>
                  <div className="text-xs text-stone-600 leading-relaxed">
                    Affiche un code temporaire pour transmettre ta clé de manière chiffrée à un autre appareil (mobile ou PC).
                  </div>

                  {hostStatus === 'idle' || hostStatus === 'error' ? (
                    <button
                      type="button"
                      onClick={startSharing}
                      className="w-full py-3.5 rounded-2xl bg-[#1C1917] hover:bg-stone-800 text-white font-semibold text-sm transition active:scale-[0.98]"
                    >
                      Générer un code
                    </button>
                  ) : hostStatus === 'starting' ? (
                    <div className="py-6 flex flex-col items-center gap-2 text-xs text-stone-500">
                      <Loader2 className="w-5 h-5 animate-spin text-stone-500" />
                      Préparation...
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-[#E7E5E0] text-center space-y-2.5">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                          Code à saisir sur l'autre appareil
                        </div>
                        <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[0.28em] text-[#1C1917] select-all pl-2">
                          {shareCode}
                        </div>
                        <div className="flex items-center justify-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyCode}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-stone-300 text-xs font-medium text-stone-600 transition"
                          >
                            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                            {copied ? 'Copié' : 'Copier'}
                          </button>
                          <button
                            type="button"
                            onClick={cleanupHost}
                            className="px-3 py-1.5 rounded-full bg-white border border-[#E7E5E0] hover:border-rose-200 text-xs font-medium text-stone-500 hover:text-rose-600 transition"
                          >
                            Arrêter
                          </button>
                        </div>
                      </div>

                      {pendingReq ? (
                        <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200 space-y-3">
                          <div className="flex items-start gap-2.5">
                            <Smartphone className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                            <div className="text-xs text-indigo-950">
                              <div className="font-bold">Demande reçue</div>
                              <p className="mt-0.5">
                                <strong>{pendingReq.deviceName}</strong> demande ta clé API.
                              </p>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={handleRejectRequest}
                              className="py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-xs hover:bg-stone-50 transition"
                            >
                              Refuser
                            </button>
                            <button
                              type="button"
                              onClick={handleApproveRequest}
                              className="py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition"
                            >
                              Accepter et envoyer
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center gap-2 text-xs text-stone-500 py-1">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          En attente d'une demande...
                        </div>
                      )}

                      {sentCount > 0 && (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          Clé transmise ({sentCount} appareil{sentCount > 1 ? 's' : ''}).
                        </div>
                      )}
                    </div>
                  )}

                  {hostError && (
                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                      {hostError}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
