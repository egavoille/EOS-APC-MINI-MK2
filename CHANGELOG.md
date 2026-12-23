# Changelog

## 1.1.0 — 2026-12-23

Nouveautés

- **Animations des LED** : bouton « ✦ Animations », 39 effets et 42 animations prêtes à l'emploi. Couleurs, vitesse, déclenchement et zone réglables, aperçu et test sur la manette. Chaque commande peut lancer une animation en plus de son action Eos. Les animations sont incluses dans l'export.
- **Clavier Ion Xe** : le bouton « ⌨ Ion Xe » affiche le clavier de la console, on clique une touche pour l'associer.
- **1 146 touches Eos** dans la liste, avec recherche (une cinquantaine auparavant).
- **Pages de faders Eos** : un fader, un Go ou un Stop/Back de fader peut viser une page précise. « Banque » garde l'ancien comportement, qui suit les boutons Bank ±.
- **Mode vumètre du fader** (option, durée réglable) : la colonne de pads au-dessus du fader montre sa valeur ; pour le master, la colonne de boutons de droite.
- **10 langues** : russe, portugais, néerlandais, japonais et chinois simplifié s'ajoutent au français, à l'anglais, à l'espagnol, à l'italien et à l'allemand.
- Animation de démarrage : un grand E, un grand O puis un grand S après la vague arc-en-ciel.
- Nouveau logo et nouvelle icône.

Changements et corrections

- « Master (fader 0) » renommé « Master de restitution » : ce n'est pas le Grand Master. Pour un Grand Master posé sur un fader, choisir l'action fader, sa page et son numéro.
- La touche Clear envoyait `clear`, sans effet sur la ligne de commande. Elle envoie maintenant `clear_cmd` ; les commandes déjà enregistrées sont corrigées au chargement.
- Sécurité : le relais n'accepte que la page qu'il sert lui-même. Un autre site ouvert dans le navigateur ne peut plus lui envoyer de commandes.

## 1.0.0 — 2026-12-19

Première version.

- Schéma fidèle de l'APC mini mk2 : 64 pads RVB, 8 boutons du bas, 8 boutons de droite, Shift, 9 faders.
- Pages (cues, macros, subs, palettes, pupitre par défaut), commandes communes à toutes les pages, couche SHIFT.
- Actions Eos : touches, cues, macros, submasters, faders de banque, master, circuits, groupes, palettes, ligne de commande, OSC libre.
- LED RVB par SysEx (repli sur la palette d'usine sans SysEx), retour de la cue en cours / suivante, page active, faders montés.
- Prise de relais des faders, lecture de leur position au branchement, retour automatique au mode Session.
- Animation de démarrage : vague arc-en-ciel sur les pads, mode jeu, moniteur MIDI / OSC, export / import.
- Relais WebSocket ↔ OSC UDP sans dépendance (Node.js 16+), lanceurs Windows et macOS, port 8767.
- Interface en français, anglais, espagnol, italien et allemand ; 27 thèmes.
