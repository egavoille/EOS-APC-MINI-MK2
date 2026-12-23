<h1 align="center"><img src="docs/logo/logo-fr.png" alt="APC mini mk2 → Eos" width="440"></h1>

<p align="center">
  <b>Piloter une console ETC Eos avec une Akai Professional APC mini mk2.</b><br>
  Pads, boutons, faders et LED remappables dans le navigateur, relais OSC sans dépendance, Windows et macOS.
</p>

<p align="center"><a href="README.en.md">English version</a></p>

<p align="center"><img src="docs/screenshots/interface.png" alt="Interface" width="900"></p>

## Fonctionnalités

- **64 pads RVB, 16 boutons, 9 faders** : chaque commande se règle en cliquant sur le schéma de la manette.
- **Pages** : chaque page donne aux pads un autre rôle (cues, macros, subs, palettes, pupitre…). Une commande peut aussi être **identique sur toutes les pages** (∞).
- **SHIFT** : le bouton Shift donne une seconde action à chaque pad et bouton.
- **Actions Eos** : touches, cues, macros, submasters (bump et niveau), faders (Go, Stop/Back, niveau, page de banque), master de restitution, sélection de circuit ou de groupe, palettes et presets, ligne de commande, changement de page, OSC libre.
- **Les 1 146 touches Eos** : liste complète avec recherche, ou **clavier de l'ETC Ion Xe** affiché à l'écran : on clique une touche pour l'associer.
- **Pages de faders Eos** : chaque fader peut viser une page de faders précise de la console, ou suivre la banque en cours.
- **Animations des LED** : 39 effets et 42 animations prêtes à l'emploi (feu, pluie, radar, gyrophare, cœur, compte à rebours…), à lancer depuis n'importe quel pad ou bouton, en plus de sa commande Eos.
- **Mode vumètre** (option) : quand on bouge un fader, la colonne de pads au-dessus montre son niveau.
- **LED** : la couleur de chaque pad se choisit librement et s'allume sur la manette. Faible au repos, pleine à l'appui, sur la **cue en cours**, la **page active** ou un fader de banque monté ; la **cue suivante** clignote.
- **Prise de relais des faders** : après un changement de page, un fader n'agit qu'une fois passé par la valeur de sa nouvelle cible (repère jaune sur le schéma).
- **Retour console** : cue en cours, cue suivante, ligne de commande, noms et niveaux des faders de banque.
- **Numéroter la suite** : pose 64 cues, macros ou subs d'un coup à partir d'un numéro.
- **Mode jeu** pour essayer sans manette, **moniteur MIDI / OSC**, export / import de la configuration.
- **10 langues** (français, anglais, espagnol, italien, allemand, russe, portugais, néerlandais, japonais, chinois simplifié) et **27 thèmes**.

## Prérequis

- **Node.js 16 ou plus récent** (version LTS conseillée) : <https://nodejs.org>. Aucune autre dépendance.
- **Chrome ou Edge** : le Web MIDI ne fonctionne pas dans Safari.
- Une console **ETC Eos** (ou Nomad) joignable en réseau, avec l'OSC activé.

## Installation

1. Télécharge le projet (**Code › Download ZIP**) et décompresse-le.
2. Branche l'APC mini mk2 en USB.
3. Lance-le :
   - **Windows** : double-clic sur `start.bat`.
   - **macOS** : double-clic sur `start.command`. Si macOS le bloque : clic droit › Ouvrir, ou dans le Terminal : `chmod +x start.command`.
   - Ou dans un terminal, depuis le dossier : `npm start`.
4. La page s'ouvre sur <http://localhost:8767>. Laisse la fenêtre du relais ouverte.

Chrome demande l'autorisation **SysEx** : accepte-la, c'est ce qui permet d'allumer les pads en couleurs RVB. Sans elle, les pads prennent la couleur la plus proche de la palette de la manette.

Le port 8767 permet de faire tourner l'appli en même temps que Launch Control XL 3 → Eos (8765) et nanoKEY2 → EOS (8766). Pour en changer : `PORT=8768 node server.js`.

## Réglages de l'Eos

Dans *Setup › System › Show Control › OSC* (et dans le Shell/ECU, active « UDP Strings & OSC » sur l'interface réseau) :

| Réglage | Valeur |
|---|---|
| OSC RX | activé, port UDP **8000** |
| OSC TX | activé, port UDP **8001** |
| OSC UDP TX IP | l'adresse de l'ordinateur (affichée sur la page) |

Puis, dans la page, saisis l'IP de la console et clique sur **Appliquer** : le voyant « Eos répond » passe au vert.

## Configuration par défaut

| Commande | Action | Avec SHIFT |
|---|---|---|
| Boutons de droite 1 à 5 (Clip Stop … Select) | pages 1 à 5 (LED verte = page active) | |
| Drum / Note | page précédente / suivante | |
| Stop All Clips | **GO** | Stop/Back |
| Boutons du bas 1 à 8 | Go du fader de banque 1 à 8 (LED rouge si le fader est monté) | Stop/Back du fader |
| Faders 1 à 8 | faders de banque 1 à 8 | |
| Fader 9 | master de restitution (fader 0 d'Eos) | |
| Shift | SHIFT | |

| Page | Pads (de gauche à droite, du haut vers le bas) |
|---|---|
| **Cues** | cues 1 à 64 de la liste 1 |
| **Macros** | macros 1 à 64 |
| **Subs** | bumps des submasters 1 à 64 |
| **Palettes** | intensité 1–16, focus 1–16, couleur 1–16, faisceau 1–16 |
| **Pupitre** | Live, Blind, Chan, Group, chiffres, Thru, @, Full, Out, Enter, Clear, Record, Update, Last, Next, Stop, Go… |

<p align="center"><img src="docs/screenshots/manette.png" alt="Manette" width="49%"> <img src="docs/screenshots/manette-shift.png" alt="Couche SHIFT" width="49%"></p>

## Utilisation

1. **Clique une commande** du schéma (ou appuie sur la vraie manette : *Suivre l'APC Mini* la sélectionne).
2. Dans l'éditeur, choisis le **type d'action** et ses paramètres. Le message exact envoyé à l'Eos s'affiche dessous ; *Tester* l'envoie.
3. Le bloc **Avec SHIFT** règle la seconde action. Vide, SHIFT + la commande fait l'action normale.
4. Le bloc **LED** règle la couleur du pad et son comportement (automatique, toujours allumée, éteinte).
5. Le bloc **Animation** choisit l'animation que la commande joue sur les pads.

Tout est enregistré automatiquement dans le navigateur. *Exporter* / *Importer* permettent de sauvegarder ou copier une configuration.

### Pages

Les onglets au-dessus du schéma : clic = page active (sur la vraie manette aussi). `+` ajoute une page ; la barre dessous renomme, colore, déplace, duplique, vide ou supprime la page. La couleur d'une page sert aussi aux pads qui y mènent.

### Touches Eos

Pour l'action *Touche Eos*, le bouton **⌨ Ion Xe** ouvre le clavier de la console. Un clic sur une touche l'associe ; la recherche sous le clavier donne accès aux 1 146 touches.

<p align="center"><img src="docs/screenshots/clavier-ion-xe.png" alt="Clavier Ion Xe" width="800"></p>

### Pages de faders et Grand Master

Un fader, un Go ou un Stop/Back de fader a un champ **Page de faders Eos** : une page fixe de 1 à 100, ou **Banque** pour suivre les boutons Bank.

« Master de restitution » (fader 0) n'est **pas** le Grand Master. Pour piloter un Grand Master posé sur un fader de la console, choisis l'action fader, avec sa page et son numéro.

### Animations et vumètre

Le bouton **✦ Animations** ouvre l'éditeur : effet, deux couleurs, vitesse, déclenchement (une fois, tant qu'on appuie, marche/arrêt) et zone (grille, pad, rangée, colonne). L'aperçu tourne en direct et *Tester sur l'APC Mini* joue l'animation sur la manette.

<p align="center"><img src="docs/screenshots/animations.png" alt="Éditeur d'animations" width="800"></p>

Le **mode vumètre** s'active dans le bloc Connexion, avec sa durée d'affichage. Le master utilise la colonne de boutons de droite.

<p align="center"><img src="docs/screenshots/vumetre.png" alt="Mode vumètre" width="49%"></p>

### Messages OSC

| Action | Message |
|---|---|
| Touche Eos | `/eos/key/<nom>` 1 à l'appui, 0 au relâché |
| Cue | `/eos/cue/<liste>/<cue>/fire` |
| Macro | `/eos/macro/<n>/fire` |
| Submaster | bump `/eos/sub/<n>/fire` 1/0 · niveau `/eos/sub/<n>` 0–1 |
| Fader de banque | `/eos/fader/1/<n>` 0–1 · `/eos/fader/1/<n>/fire` · `/eos/fader/1/<n>/stop` · `/eos/fader/1/page/±1` |
| Fader d'une page fixe P | banque créée par `/eos/fader/<P+1>/config/<P>/10`, puis `/eos/fader/<P+1>/<n>` |
| Master de restitution | `/eos/fader/0/1` 0–1 |
| Circuit / groupe | `/eos/chan <n>` · `/eos/group <n>` |
| Palette / preset | `/eos/ip/fire <n>` (ip, fp, cp, bp, preset) |
| Ligne de commande | `/eos/newcmd "texte"` (ou `/eos/cmd`). Finir par `#` pour valider. |
| OSC libre | adresse et arguments au choix : `1`, `0.5`, `"texte"`, `$vel` (0–127), `$n` (0–1), message au relâché en option |

Avec un **utilisateur Eos** renseigné, les adresses deviennent `/eos/user/<n>/…`.

## Bon à savoir

- **Windows** : un port MIDI ne peut être ouvert que par une seule appli à la fois. Ferme Ableton ou tout autre logiciel qui utilise l'APC.
- Si la manette passe en mode **Note** ou **Drum** (Shift + Note / Drum), la page la remet en mode Session.
- Le relâché d'un pad correspond toujours à son appui, même si on a changé de page ou lâché SHIFT entre-temps (pas de touche Eos « coincée »).
- Messages MIDI de l'APC mini mk2 : pads notes 0–63 (0 = en bas à gauche), boutons du bas 100–107, boutons de droite 112–119, Shift 122, faders CC 48–56, tout sur le canal 1. Couleurs RVB par SysEx `F0 47 7F 4F 24 …`.

## Langues

<p align="center"><img src="docs/screenshots/langues.png" alt="Menu des langues" width="400"></p>

La langue suit celle du navigateur au premier lancement ; le menu à drapeaux en haut à droite permet d'en changer. Les traductions n'ont pas toutes été relues par une personne de langue maternelle, en particulier le japonais et le chinois : les corrections sont les bienvenues (fichier `i18n.js`).

## Thèmes

<p align="center"><img src="docs/screenshots/themes.png" alt="Thèmes" width="900"></p>

Le bouton ◧ en haut à droite ouvre la liste : Base, Régie (dont « Nuit rouge » pour le noir), Matériel, Ordinateurs d'époque, Jeux et ambiances, Graphique.

## Structure du projet

```
index.html        l'application (page unique : schéma, éditeur, LED, thèmes)
i18n.js           textes de l'interface en 10 langues
server.js         relais WebSocket ↔ OSC UDP, sans dépendance
start.bat         lancement Windows
start.command     lancement macOS
fonts/            polices libres (SIL OFL) pour les thèmes
docs/             icône et captures
tests/            test du relais (npm test, Node.js 22+)
```

## Licence et crédits

- Code sous licence **MIT** ([LICENSE](LICENSE)).
- Polices sous **SIL Open Font License 1.1** : Inter, Poppins, Pixelify Sans, Silkscreen, VT323, Press Start 2P, Share Tech Mono, Orbitron, DSEG (licences dans `fonts/`).
- Thèmes, relais et architecture repris de [Launch Control XL 3 → Eos](https://github.com/egavoille/EOS-Novation-XL3) ; pages et SHIFT inspirés de [nanoKEY2 → EOS](https://github.com/egavoille/KORG-NANOKEY2-EOS).

**Avertissement** : projet indépendant, sans lien avec Akai Professional / inMusic ni avec ETC. Akai Professional, APC et ETC Eos sont des marques de leurs propriétaires respectifs. Les noms des produits ne servent qu'à indiquer le matériel compatible.
