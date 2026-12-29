# Fonctio — application

App mobile Expo/React Native sur les droits des agents publics français.
Compte GitHub `fonctiopoint`, package `com.theguy03.fonctio`.
Freemium : app gratuite + module Retraite Pro annoncé à 1,99 €/mois.

> Projet **sans aucun rapport** avec AMAROK (rations pour chiens, `Desktop\AMAROK`).
> Ne jamais mélanger les deux, ni leurs mémoires, ni leurs artifacts.

## Où vit le contenu

Tout le contenu juridique tient dans `src/data/fiches.js` — 1 979 lignes, 209 Ko,
**10 modules, 43 fiches** (l'app a été recentrée depuis 14 modules / 58 fiches).

Le fichier est **autonome** : aucun `import`, du pur data plus trois utilitaires.
Il peut donc être évalué tel quel par un script Node, ce qui permet d'en extraire
une fiche exacte sans regex. C'est la propriété sur laquelle reposent tous les
outils d'écriture de l'admin — ne pas la casser en y ajoutant un import.

`src/data/veille.js` est la **surcouche de veille** : entrées append-only affichées
en tête des fiches concernées. Écrite par l'admin entre les marqueurs
`@veille:start` / `@veille:end`. Champ `integre` : `false` = bandeau ambre
« évolution à connaître », `true` = marqueur de fraîcheur discret.

Les entrées `integre: false` s'annoncent d'elles-mêmes sur l'accueil, trois au plus,
selon le versant (`getNouveautes`). « Ne plus afficher » retient l'identifiant de
chaque notice : la suivante s'affichera quand même. `NOUVEAUTES` dans `fiches.js` ne
sert plus qu'à annoncer un changement de l'app elle-même.

## Les trois versants — le piège central

Le versant actif vient de `VersantContext` (AppNavigator). Chaque fiche décline :

- `droits[]`, `etapes[]`, `pieges[]` acceptent un tag `versants: ['fpt','fph']` ;
  sans tag = visible partout
- `versantNotes: { fpe, fpt, fph }` → encart « Pour vous »
- Tableaux : `tableaux[versant]`, puis `tableauFpe`/`Fpt`/`Fph`, puis `tableau`
  avec `versants: []` — résolus dans cet ordre par `resolveTableau()`
- `resume` et `ciblePublic` **ne sont pas filtrables** par versant → toujours les
  rédiger en neutre
- `pieges` est soit une chaîne, soit `{texte, versants}` — toute itération doit
  normaliser, sinon `[object Object]`

**Le décret 2024-641 du 27 juin 2024 ne s'applique QU'À L'ÉTAT** (son titre dit
« des fonctionnaires et des agents contractuels de l'État »). Ne jamais l'étendre
à la FPT ni à la FPH. Textes propres à chaque versant :

| Sujet | FPE | FPT | FPH |
|---|---|---|---|
| Titulaires, congés de santé | 86-442 | 87-602 | **88-386** |
| Contractuels | 86-83 | 88-145 | **91-155** (art. 10 CMO, 11 CGM, 12 AT/MP) |
| Conseil médical (11/03/2022) | 2022-353 | 2022-350 | **2022-351** |
| CITIS | 2019-122 | 2019-301 | **2020-566** |
| Positions | 85-986 | 86-68 | 88-976 |
| Reclassement | 84-1051 | 85-1054 | 89-376 |

Conséquence : contractuels FPT **et** FPH partagent le régime progressif
(4 mois → 1+1, 2 ans → 2+2, 3 ans → 3+3) ; seule la FPE est à 3 mois + 9 mois.
Le CGM est à 50 % en années 2-3 partout sauf FPE (60 %).

Les lois 84-16 / 84-53 / 86-33 sont **abrogées depuis le 01/03/2022** (CGFP,
ord. 2021-1574). Codification à droit constant : le fond reste juste, mais toute
source doit être citée en articles du CGFP (L. 822-x congés santé, L. 823-x TPT,
L. 826-x inaptitude/ATI, L. 522-x avancement).

## Le simulateur

`src/screens/SimulateurScreen.js` — 1 016 lignes. Deux natures de valeurs :

- **Données modifiables** : `MAX_MOIS` (8 durées) et 11 constantes `TAUX_*`,
  `SMIC_MENSUEL`, `PLAFOND_*`, `JOURS_MOIS`. L'admin sait les écrire en sécurité.
- **Logique de calcul** : les `case 'cmo':` de `calculerProjection`. Flux de
  contrôle — à modifier à la main uniquement.

Le SMIC n'intervient QUE pour les contractuels dont l'employeur ne verse plus
rien : ils basculent sur les IJ de la Sécurité sociale, plafonnées à 1,4 SMIC
depuis le 01/04/2025. Un titulaire n'atteint jamais cette branche.

## Vérifier un changement de contenu

Pas de suite de tests. Le réflexe utile : un script Node ponctuel qui évalue
`src/data/fiches.js` et boucle sur les 43 fiches × 3 versants pour détecter
sections vides, tableaux manquants, numérotation d'étapes trouée, fuites
inter-versants et `[object Object]`.

Puis `npx expo export --platform android` pour confirmer que ça bundle
(~3,2 MB Hermes). **Attention** : bundle et tsc ne prouvent RIEN du rendu ni du
comportement runtime RN. Présenter comme « compile », jamais comme « vérifié ».

## Niveau de validation attendu

Proposer des options — jamais trancher seul — pour une **direction visuelle** ou
un choix de produit. Trancher seul, sans demander, pour un **correctif dans une
direction déjà actée**.

## Déploiement

`.github/workflows/eas-update.yml` est en `workflow_dispatch` **seul** — pousser
sur `main` ne livre rien aux utilisateurs. Il faut déclencher le workflow (bouton
« Déployer » de l'admin). Marge utile : on peut pousser du code sans risque.

### `runtimeVersion` est FIXE — ne pas le relier à la version

`app.json` porte `"runtimeVersion": "1"`, une chaîne fixe, **volontairement
découplée de `version`**. Une OTA n'est livrée que si son runtime est
*exactement* celui du binaire installé.

Le 18/09/2026, la politique était `appVersion`. La version est passée à 1.2.1
trois heures après le build 1.2.0 du magasin : à partir de là, chaque OTA est
partie en runtime 1.2.1 vers des testeurs qui en avaient 1.2.0. **Trois mises à
jour de suite ne sont jamais arrivées, sans le moindre message d'erreur** — le
serveur répond « aucune mise à jour pour ce runtime », ce qui est indiscernable
de « vous êtes à jour ».

Deux règles qui en découlent :

- Changer `version` n'a plus aucun effet sur les OTA. Bumper librement.
- **Ne bumper `runtimeVersion` que lorsque la couche NATIVE change** : ajout ou
  mise à jour d'un module natif (`expo-*` avec du code natif,
  `react-native-screens`, `gesture-handler`, `safe-area-context`, `reanimated`),
  changement de SDK Expo. Le bumper impose un nouveau build du magasin.
  Une modification purement JavaScript — écrans, données, navigation — n'y
  touche jamais.

Avant de publier, vérifier à qui l'on parle :

```bash
npx eas-cli build:list --limit 3    # le runtime des binaires installés
npx eas-cli channel:list            # la branche servie par chaque canal
```

Si le runtime d'un binaire diffère de celui du config, l'OTA ne l'atteindra pas.

#### Publier vers un ANCIEN runtime

`eas update` n'a pas de drapeau `--runtime-version` : le runtime se lit dans
`app.json`. Pour servir une build restée sur un runtime antérieur — la build
`preview` du 04/09/2026 est en `1.2.1` —, il faut basculer `app.json` le temps
de la publication.

Le faire **en une seule commande, avec le retour en arrière après un `;`** et
non un `&&`, pour qu'il ait lieu même si la publication échoue :

```bash
python -c "..." && npx eas-cli update --branch preview --environment preview   --non-interactive --message "..." ; git checkout -- app.json
```

Puis vérifier, toujours, que `app.json` est revenu à `"runtimeVersion": "1"` :

```bash
grep runtimeVersion app.json && git status --short -- app.json
```

Un `app.json` laissé en `1.2.1` enverrait les OTA suivantes vers un runtime que
plus aucune build du magasin ne porte — l'incident du 18/09, à l'identique et
sans message d'erreur.

## OneDrive

Le dossier est synchronisé OneDrive : des fichiers
`nom (# Name clash <date> <hash> #).js` apparaissent pendant les sessions
d'édition intensive, en laissant l'original privé des dernières modifications.
Arrivé sur `fiches.js` le 14/08/2026. Toujours `find src -name "*Name clash*"`
avant un build, et **differ avant de supprimer**.
