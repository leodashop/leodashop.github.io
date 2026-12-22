# Application Leoda Nails : contexte et historique

Fichier de mémoire du projet. À relire avant toute mise à jour.
Dernière mise à jour : 22 décembre 2026.

> Ce dépôt est **public** : ne jamais écrire ici d'e-mail, de mot de passe ni de nom de famille.

## En bref

Application de réservation pour **Leoda Nails**, le salon de prothésiste ongulaire de la petite sœur du propriétaire du compte.

| Quoi | Lien |
|---|---|
| **Page des clientes (lien à partager)** | **https://leoda-nails.web.app/** (Firebase Hosting) |
| **Agenda du salon** (privé, avec connexion) | **https://leoda-nails.web.app/agenda.html** |
| Copie de secours, sur GitHub Pages | https://leodashop.github.io/ et …/agenda.html |
| Code source | https://github.com/leodashop/leodashop.github.io |
| Base de données | https://console.firebase.google.com, projet **eoda-nails** (il manque le « L », c'est voulu) |

Principe : la cliente choisit une prestation, un jour et une heure, puis saisit son prénom, son numéro et une remarque. Elle appuie sur « Réserver » : son créneau est **gardé tout de suite** pour tout le monde. Elle envoie ensuite sa demande par **WhatsApp** au salon, avec une référence. Le salon confirme dans l'agenda.
- Pas de paiement en ligne : la cliente règle au salon.
- Numéro WhatsApp du salon : +237 655 848 718.

## Souhaits du propriétaire (à respecter)

- Toujours répondre **en français, avec des phrases simples**.
- Une app **très simple, avec peu de boutons**.
- **Proposer** la prochaine amélioration la plus utile, mais **ne pas la développer sans son accord**.
- Commits signés **Leodashop / leodashop@users.noreply.github.com** (déjà réglé dans le dépôt), pour ne pas exposer d'e-mail personnel.
- Ne jamais envoyer de vrai message WhatsApp pendant les tests.
- Le lien de l'agenda n'apparaît nulle part sur la page des clientes : c'est un lien séparé.
- Ne pas toucher aux autres projets (dossier `app/`, dépôt `fiche-musculation`).

## Fichiers

| Fichier | Rôle |
|---|---|
| `config.js` | **Réglages partagés** : nom, WhatsApp, horaires, jours fermés, prestations (durée en minutes, prix), configuration Firebase. C'est ici qu'on change les prix et les prestations. |
| `index.html` | Page des clientes : CSS et JS dans le fichier. Charge `config.js`, puis Firebase *firestore-lite* (v13.5.1) à la demande. Si `FIREBASE=null`, la page marche en mode « WhatsApp seulement ». |
| `agenda.html` | Espace du salon : connexion e-mail et mot de passe (Firebase Auth), réservations en direct, 3 onglets (À venir, Passées, **Tableau de bord**), et « Bloquer du temps ». Page en `noindex`. |
| `firestore.rules` | **Règles de sécurité**. Toute modification doit être recollée par le propriétaire dans la console Firebase (Firestore, puis Règles, puis Publier). |
| `sw.js` | Copie hors connexion (cache `salon-v7`). Augmenter le numéro après un changement d'image. |
| `manifest.webmanifest` / `agenda.webmanifest` | Deux apps installables : « Leoda Nails » et « Agenda Leoda ». |
| `img/couverture.mp4` + `img/couverture-video.webp` | Vidéo de couverture en boucle (4 s, vidéo du salon) et son image fixe. |

### Prestations actuelles (`config.js`, durées estimées validées)

| Prestation | Durée | Prix |
|---|---|---|
| Vernis semi-permanent (sans capsules) | 45 min | 1 000 FCFA |
| Pose capsules + semi-permanent avec nail art | 2 h | 2 500 FCFA |
| Construction au polygel sans nail art | 1 h 30 | 5 000 FCFA |
| Construction au polygel avec nail art | 2 h | 6 000 FCFA |
| Construction au gel sans nail art | 1 h 30 | 5 000 FCFA |
| Construction au gel avec nail art | 2 h | 6 000 FCFA |
| Construction à la résine sans nail art | 2 h | 6 000 FCFA |
| Construction à la résine avec nail art | 2 h 30 | 7 000 FCFA |
| Gainage sans nail art | 1 h | 2 500 FCFA |
| Gainage mains avec nail art | 1 h 30 | 3 500 FCFA |
| Gainage pieds avec nail art | 1 h 30 | 3 500 FCFA |

Les durées ne doivent **pas dépasser 3 h**, limite fixée par les règles de sécurité.

### Horaires

Du lundi au samedi, de 9 h à 18 h, fermé le dimanche. Créneaux toutes les 30 min, sur 30 jours affichés. Aucun jour férié fermé : le 25 décembre et le 1er janvier ont été rouverts à la demande.

## Base de données (Firebase, offre gratuite Spark)

- Firestore, base `(default)`, région europe-west1, mode production. Authentication par e-mail et mot de passe, avec les **inscriptions publiques désactivées**.
- `reservations/{id}` est **privé**. Il contient : prénom, tél, remarque, presta, options, prix, durée, jour (`AAAA-MM-JJ`), heure (en minutes depuis minuit), statut (`attente`, `confirmee` ou `annulee`), date de création (`cree`) et créneaux (liste des cases occupées).
- `occupe/{AAAA-MM-JJ_minutes}` est **public**, sans aucune donnée personnelle. Une case de 30 min y vaut `{jour, res}` pour une réservation, ou `{jour, bloque:true}` pour un blocage.
- Une réservation est un envoi groupé : la réservation et ses cases partent ensemble. Si une case existe déjà, tout est refusé : c'est ce qui empêche une double réservation.
- **Comptes autorisés** (UID dans `firestore.rules`, fonction `proprio()`) :
  - `hZNsKS9miSYqCzNHNuHYb6OWC7W2` : compte de la gérante ;
  - `uRHlz2XlcqUg4ehIxwLM7FmecQI3` : 2e compte, ajouté le 22/12/2026.
- **Ajouter un compte :** le propriétaire le crée dans Authentication, puis Users, puis Add user, et donne l'UID. On ajoute l'UID dans `firestore.rules`, puis le propriétaire recolle la fonction `proprio()` et publie. Tous les comptes ont les mêmes droits.
- **Retirer un accès :** supprimer le compte dans Authentication.
- Annuler une réservation la passe en `annulee` et supprime ses cases, ce qui libère le créneau.

## Tableau de bord (agenda)

Chiffre d'affaires estimé du jour, de la semaine et du mois, avec la comparaison au mois précédent à la même date. Sur 30 jours : chiffre d'affaires, panier moyen et taux d'annulation. Remplissage de la semaine, graphique des 8 dernières semaines, top 5 des prestations sur 90 jours, jours les plus demandés, clientes différentes et clientes revenues.

Seules les réservations **confirmées** comptent. Le calcul utilise les prix du site, ce qui en fait une estimation. L'agenda lit 120 jours d'historique.

## Publier une mise à jour

**Il faut publier aux deux endroits.** Les deux sites partagent la même base de données.

**A. Firebase Hosting (lien principal).** Ce lien a été ajouté le 22/12/2026, car `github.io` ne s'ouvrait pas chez des clientes au Cameroun, notamment sur les données mobiles LTE.
- Installer l'outil : `npm i --prefix <dossier> firebase-tools`.
- Connexion du propriétaire avec son compte Google : `firebase login --no-localhost`. Il le fait lui-même dans le terminal.
- Publier le site : `firebase deploy --only hosting` depuis ce dossier. Le site `leoda-nails` et le projet `eoda-nails` sont réglés dans `firebase.json` et `.firebaserc`.
- Les règles peuvent aussi se publier sans copier-coller : `firebase deploy --only firestore:rules`.
- Les fichiers internes (CONTEXTE.md, README.md, firestore.rules, firebase.json) ne sont pas publiés sur Firebase.

**B. GitHub Pages (copie de secours) :**

1. Modifier les fichiers et tester en local (serveur « fiche », port 8765 : `http://localhost:8765/leodashop/`).
2. `git commit`, puis `git -c credential.helper= -c credential.helper='!gh auth git-credential' push origin main`.
3. Attendre la fin de la mise en ligne : `gh api repos/leodashop/leodashop.github.io/pages/builds/latest`.
4. Comparer chaque fichier en ligne avec la version locale : `curl https://leodashop.github.io/FICHIER?c=… | cmp - FICHIER`.

Tester les règles sans compte : appels REST `https://firestore.googleapis.com/v1/projects/eoda-nails/databases/%28default%29/documents/...?key=<apiKey>`.
- Écrire `%28default%29` en toutes lettres.
- En zsh, écrire `${U}:commit` et non `$U:commit`.
- Il n'y a pas d'émulateur (Java n'est pas installé).

## Historique

1. Page de réservation publiée sur GitHub Pages. Le premier dépôt, personnel, a été supprimé au profit de l'organisation `leodashop`, pour que le lien ne porte pas le nom du propriétaire.
2. Calendrier de 30 jours en grille, sans défilement de côté.
3. Photos par prestation ajoutées, puis retirées à la demande. Couverture : vidéo en boucle du salon.
4. Champ « Prénom » seul. Vrais prix et nom **Leoda Nails**, avec les polices Bodoni Moda, Great Vibes et DM Sans.
5. Agenda en ligne Firebase : créneaux pris grisés, double réservation bloquée, espace du salon. Tests de sécurité réussis.
6. Correction de la case de date sur iPhone. 7 nouvelles prestations ajoutées.
7. Tableau de bord d'activité.
8. Deuxième compte autorisé.
9. Lien principal déplacé sur **Firebase Hosting** (`leoda-nails.web.app`), car `github.io` était inaccessible depuis le Cameroun. Ouverture confirmée au Cameroun le 22/12/2026. GitHub Pages reste en secours.

## Idées en attente (proposées, pas encore validées)

- **Rappels de demain** : un bouton dans l'agenda qui prépare un message WhatsApp de rappel pour chaque cliente du lendemain. C'est la prochaine idée proposée.
- Adresse Netlify (`leodashop.netlify.app`) : il faudrait que le propriétaire crée un compte Netlify. Priorité basse.
- Droits limités pour un compte, par exemple voir l'agenda sans le tableau de bord : possible si on le demande.
- Limiter le nombre de réservations par numéro contre les abus : pas fiable sans serveur. Pour l'instant, le salon annule simplement les fausses réservations.
- Orthographe du nom : « Leoda » a été retenu (le propriétaire avait dit « Lyoda »).
