# Journal des versions

Toutes les évolutions notables du portfolio LUCHRIST sont consignées ici.
Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et la numérotation suit le [versionnage sémantique](https://semver.org/lang/fr/).

## [Unreleased]

### Ajouté

- Refonte V2 (maquette Figma « Portfolio LUCHRIST — UI/UX Redesign ») : cartes de projet éditoriales avec visuel, catégorie, résumé et lien « Découvrir le projet ».
- Catégorie des projets dans l'API (`category`, migration V6) : Fintech, Commerce, Éducation, Projet collaboratif.
- Logo officiel de WIMO.
- Pied de page avec appel à l'action « Un projet en tête ? », navigation complète et réseaux ; sur /contact, il remercie de la visite sans renvoyer vers la page.
- Menu mobile (moins de 900 px) : bouton hamburger, panneau « Navigation » fermé par ×, Échap, un clic dehors ou un lien ; le focus entre dans le panneau puis revient au bouton.
- Résumé d'une phrase sur les cartes de projet (`cardSummary`, migration V7), en français et en anglais ; la description complète s'affiche au dépliage et dans le CV.
- Bouton rouge compact `button--accent` (44 px) pour les actions de Contact et du CV.

### Modifié

- Accueil : « Projets sélectionnés » en grille 2 × 2, chiffres clés sans zéro initial et libellés détaillés, slogan sans guillemet, pastille du métier en bleu.
- Accueil : réseaux de la zone bleue affichés par leur nom (LinkedIn, GitHub, GitLab).
- Header : menu centré, séparateur avant les préférences, mot-symbole sur une étiquette blanche.
- Boutons du design system : action principale bleue, action secondaire au contour bleu (50 px de haut).
- Surfaces blanches en thème clair, fond uni sans halos, aplats bleus en dégradé.
- Médaillons de logo : le logo reste entier, sans être rogné.
- Bannière des pages : dégradé bleu, sur-titre, titre et introduction, ligne rouge de 6 px ; plus de compteur.
- Projets : grille de cartes qui se déplient sur place (bouton « Voir les détails » / « Masquer les détails », avec `aria-expanded`) ; un lien `/projets#id` ouvre la carte visée. Le lien vers le dépôt reste une action distincte.
- Vesty Shop s'affiche par son nom tant que son logo officiel manque ; le logo en spirale, nommé à tort `vesty-shop-logo.png`, est renommé `superapp-reference-logo.png` (ressource SuperApp, non affichée).
- Outils : introduction « Les technologies et outils que j'utilise pour concevoir, développer et tester mes applications. »
- Outils : tuiles sobres par catégorie, nom seul.
- À propos : carte d'identité bleue, cartes grises (En bref, valeurs, entreprise, parcours).
- CV : en-tête bleu clair avec « Me contacter », cartes grises en deux colonnes ; l'impression A4 reste inchangée.
- Contact : cartes grises (e-mail, formulaire, WhatsApp) et liste des réseaux à droite.

### Supprimé

- Texte des technologies qui défilait autour de la photo et le long de la bande rouge : la ligne rouge est désormais continue.
- Cartes de projet retournables, détails séparés et bouton d'ouverture associé (remplacés par la carte dépliable).
- Outils : icônes, compteurs, « utilisé dans » et description de catégorie. Contact : logos des réseaux. À propos : badge de disponibilité.

## [2.0.0] — 2026-11-06

### Ajouté

- API V2 : lecture du profil, des projets, des outils et du parcours.
- Contact avec validation, honeypot et erreurs au format ProblemDetail.
- Limitation des envois par e-mail et par adresse réseau.
- Envoi SMTP après enregistrement, suivi des tentatives et relance automatique.
- Documentation OpenAPI et interface Swagger configurables.
- Orchestration Docker complète : frontend, API Java 21, PostgreSQL 18 et profil Mailpit local.
- Sauvegardes quotidiennes à 02:30 (Africa/Douala), rétention configurable et restauration documentée.
- Catégorie « IA & automatisation » dans la boîte à outils et le CV.
- Message « contenu momentanément indisponible » avec un bouton Réessayer quand l’API ne répond pas.

### Modifié

- Frontend branché sur les endpoints de l’API, avec proxy local de développement.
- Formulaire de contact transmis à l’API, avec retour dédié à la limite d’envois.
- Page contact utilisable même sans l’API : formulaire et bouton WhatsApp restent affichés.
- Swagger : URL de serveur relative et schéma de contact limité aux champs réels, avec exemples.
- Réponses des endpoints de lecture déclarées en `application/json`.

### Supprimé

- Envoi du formulaire de contact par Web3Forms.
- Fichiers JSON statiques des données, remplacés par l’API.

### Sécurité

- Secrets fournis uniquement par variables d’environnement.
- Base de données jamais exposée hors du réseau Docker.
- Adresse IP des visiteurs jamais stockée.
- Purge quotidienne des messages de contact après 180 jours.

## [1.0.0] — 2026-10-24

### Ajouté

- **Accueil** : élément signature (bande rouge et anneau autour de la photo, avec les compétences qui défilent en continu), chiffres clés animés, projets mis en avant.
- **Projets** : cartes qui se retournent pour révéler le détail de chaque projet (WIMO, Vesty Shop, Sekouh, SuperApp), avec logos et captures.
- **Outils** : boîte à outils par catégorie, avec les icônes officielles des technologies.
- **À propos** : présentation, valeurs, qualités et parcours en frise chronologique.
- **CV** : version écran, mise en page imprimable A4 sur deux pages, téléchargement des PDF publics en français et en anglais.
- **Contact** : formulaire avec protection anti-spam et états d'envoi (succès, erreur, champs invalides), bouton WhatsApp sans numéro visible.
- Site bilingue français / anglais, thèmes clair et sombre.
- Animations et transitions de page, désactivées automatiquement avec l'option « réduire les animations ».
- **Docker** : image nginx légère construite en deux étapes, configuration générée au démarrage depuis les variables d'environnement, cache optimisé, en-têtes de sécurité et healthcheck.
- Tests unitaires et tests de contrat des données.

### Sécurité et confidentialité

- Aucun numéro de téléphone ni aucune clé dans le dépôt ou dans l'image Docker.
- Aucun numéro d'appel publié en ligne ; le CV complet n'est générable qu'en local.
