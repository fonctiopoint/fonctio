// src/data/veille.js
// ─────────────────────────────────────────────────────────────────────────────
// SURCOUCHE DE VEILLE JURIDIQUE
//
// Ce fichier est la seule cible d'écriture de la veille automatique.
// fiches.js reste écrit à la main et n'est JAMAIS modifié par une machine.
//
// Chaque entrée signale qu'un texte est paru et sur quelles fiches il porte.
// L'app affiche ces entrées en tête des fiches concernées, ce qui permet de
// publier une information juridique en quelques minutes (eas update) sans
// attendre la réécriture complète de la fiche.
//
// CYCLE DE VIE D'UNE ENTRÉE
//   1. La veille détecte un texte      → entrée créée avec integre: false
//   2. L'app affiche « ⚖️ Évolution non encore intégrée » sur la fiche
//   3. Tu réécris la fiche dans fiches.js quand tu as le temps
//   4. Tu passes integre: true         → l'entrée devient un marqueur de
//                                        fraîcheur discret « À jour au … »
//
// Une entrée n'est jamais supprimée : elle constitue l'historique de la fiche.
//
// CHAMPS
//   id         identifiant stable, sert de clé de déduplication
//   date       date du texte (AAAA-MM-JJ)
//   publie     date de publication au JO
//   rectificatif  date d'un éventuel rectificatif au JO, sinon null
//   vigueur    entrée en vigueur, ou null si immédiate
//   fiches     ids de fiches concernées, tels qu'ils figurent dans fiches.js
//   versants   'fpe' | 'fpt' | 'fph' — RESTREINDRE quand le texte ne vise
//              qu'un versant (ex. décret 2024-641 : État uniquement)
//   portee     'info'   → contexte, ne change aucun droit
//              'modif'  → modifie un droit ou une procédure
//              'refonte'→ change le régime en profondeur
//   titre      formulation courte, orientée agent
//   resume     ce qui change concrètement, 1 à 3 phrases
//   source     { texte, url } — url vers Légifrance de préférence
//   integre    true si le texte de la fiche reflète déjà ce changement
// ─────────────────────────────────────────────────────────────────────────────

export const VEILLE = [
  /* @veille:start — zone gérée par l'admin Fonctio — ne pas éditer à la main */
  {
    id: "decret-2026-1196",
    date: "2026-12-18",
    publie: "2026-12-18",
    rectificatif: null,
    vigueur: "2027-01-01",
    fiches: ["cmo-contractuels", "cgm"],
    versants: ["fpe", "fpt", "fph"],
    portee: "info",
    titre: "Le salaire minimum à Mayotte passe à 10,03 euros de l'heure",
    resume: "Le salaire minimum légal à Mayotte est porté à 10,03 euros brut de l'heure, soit 1 521,22 euros brut par mois pour 35 heures. C'est une hausse de 3,30 %. Cette valeur ne vaut qu'à Mayotte et ne concerne que les contrats de droit privé.",
    source: {
      texte: "Décret n° 2026-1196 du 17 décembre 2026 portant relèvement du salaire minimum de croissance à Mayotte",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055279332",
    },
    integre: false,
  },
  {
    id: "decret-99-581",
    date: "2026-12-16",
    publie: "2026-12-16",
    rectificatif: null,
    vigueur: "2027-01-01",
    fiches: ["sft"],
    versants: ["fpe"],
    portee: "modif",
    titre: "Le supplément de points des personnels techniques de l'aviation civile fixé pour 2027",
    resume: "Le supplément de points de salaire versé à certains métiers techniques de l'aviation civile est reconduit pour l'année qui vient. Il va de 55 à 75 points selon le métier, dans la limite d'un nombre d'emplois fixé pour chacun. Il faut aussi une ancienneté minimale dans les fonctions : vérifiez auprès de votre service si vous y avez droit.",
    source: {
      texte: "Arrêté du 16 novembre 2026 pris en application du décret n° 99-581 du 9 juillet 1999 relatif à l'attribution d'une nouvelle bonification indiciaire au profit des personnels techniques gérés par la direction générale de l'aviation civile",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055260799",
    },
    integre: false,
  },
  {
    id: "decret-2026-1082",
    date: "2026-11-26",
    publie: "2026-11-26",
    rectificatif: null,
    vigueur: "2026-12-01",
    fiches: ["cmo-contractuels", "cgm"],
    versants: ["fpe", "fpt", "fph"],
    portee: "info",
    titre: "Le SMIC passe à 1 897,35 € brut par mois",
    resume: "Le salaire minimum horaire brut monte à 12,51 €, soit 1 897,35 € par mois pour 35 heures, une hausse de 1,6 %. À Mayotte, il est porté à 9,71 € de l'heure. Les agents publics dont la rémunération est inférieure à ce seuil reçoivent une indemnité qui complète la différence.",
    source: {
      texte: "Décret n° 2026-1082 du 25 novembre 2026 portant relèvement du salaire minimum de croissance",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055143987",
    },
    integre: false,
  },
  {
    id: "decret-2026-987",
    date: "2026-10-24",
    publie: "2026-10-24",
    rectificatif: null,
    vigueur: "2029-01-01",
    fiches: ["psc-reforme", "prevoyance"],
    versants: ["fpt"],
    portee: "modif",
    titre: "Prévoyance FPT : un socle minimum de 90 % du net garanti, au plus tard en 2029",
    resume: "En arrêt maladie, dès le passage à demi-traitement, le contrat de prévoyance devra compléter votre paie jusqu'à 90 % du net (traitement, nouvelle bonification indiciaire et primes). Cela s'applique à la fin du contrat collectif en cours dans votre collectivité, et au plus tard le 1er janvier 2029. Demandez à votre employeur quand ce contrat prend fin.",
    source: {
      texte: "Décret n° 2026-987 du 23 octobre 2026 relatif à la protection sociale complémentaire en matière de couverture du risque prévoyance des agents publics territoriaux",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055012074",
    },
    integre: false,
  },
  /* @veille:end */
];

// ─── Utilitaires ──────────────────────────────────────────────────────────────

const parPlusRecent = (a, b) => (b.date || '').localeCompare(a.date || '');

/** Entrées concernant une fiche, filtrées par versant, plus récentes d'abord. */
export const getMajsForFiche = (ficheId, versant) =>
  VEILLE
    .filter(v => v.fiches?.includes(ficheId))
    .filter(v => !versant || !v.versants || v.versants.includes(versant))
    .sort(parPlusRecent);

/** Entrées pas encore répercutées dans le texte de la fiche. */
export const getMajsEnAttente = (ficheId, versant) =>
  getMajsForFiche(ficheId, versant).filter(v => !v.integre);

// Une notice reste une nouveauté tant que la fiche ne la reflète pas, dans la
// limite de trois : au-delà, le bloc pousserait les modules hors de l'écran.
const MAX_NOUVEAUTES = 3;

/** Les notices annoncées sur l'accueil, plus récentes d'abord. */
export const getNouveautes = (versant) =>
  VEILLE
    .filter(v => !v.integre && v.fiches?.length)
    .filter(v => !versant || !v.versants || v.versants.includes(versant))
    .sort(parPlusRecent)
    .slice(0, MAX_NOUVEAUTES);
