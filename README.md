
# TD React – Introduction à React avec Vite

## Présentation du projet

j'ai réalisé ce projet de **TD React.js** afin de découvrir les bases du développement d’une application web avec **React** et **Vite**, et  d’apprendre à créer des composants, gérer l’état avec les hooks (`useState`, `useEffect`), manipuler des données JSON, et déployer une application sur **GitHub Pages**.

---

## Fonctionnalités principales

1. **Affichage d’un message personnalisé** :
   Le composant principal `App.tsx` affiche un message de bienvenue avec mon nom.
2. **Gestion d’un compteur** :

   * Un état `compteur` initialisé à 0.
   * Un bouton “+” pour incrémenter la valeur.
   * Un bouton “Réinitialiser” pour remettre le compteur à zéro.
   * Le titre de la page est mis à jour à chaque modification du compteur grâce au hook `useEffect`.
3. **Importation et affichage de données JSON** :

   * Un fichier `SuperHeros.json` contient une liste de super-héros.
   * L’application affiche le nombre total de super-héros ainsi que leurs noms.
4. **Recherche dynamique** :
   Un champ de saisie permet de filtrer la liste des super-héros selon le nom tapé.
5. **Mise en ligne du projet** :
   Le projet est déployé avec **GitHub Pages** à l’adresse suivante :
   [https://fahmi545-maker.github.io/td-react-intro/](https://fahmi545-maker.github.io/td-react-intro/)

---

## Technologies utilisées

* **React.js** : pour la création des composants.
* **Vite** : pour la configuration et le lancement rapide du projet.
* **TypeScript** : pour un code plus sûr et typé.
* **HTML / CSS** : pour la structure et la mise en forme.
* **GitHub Pages** : pour le déploiement du site.

---

## Installation et exécution du projet

### 1. Cloner le projet

```bash
git clone https://github.com/Fahmi545-maker/td-react-intro.git
cd td-react-intro
```

### 2. Installer les dépendances

```bash
npm install
```

### 3. Lancer le serveur de développement

```bash
npm run dev
```

Le projet sera accessible à l’adresse : [http://localhost:5173](http://localhost:5173)

### 4. Construire la version finale

```bash
npm run build
```

### 5. Déployer sur GitHub Pages

```bash
npm run deploy
```

---

## Structure du projet

```
td-react-intro/
├── public/
├── src/
│   ├── App.tsx
│   ├── SuperHeros.json
│   ├── main.tsx
│   └── index.css
├── package.json
├── vite.config.ts
└── tsconfig.json
```

---

## Objectif pédagogique

Ce TD m’a permis de comprendre :

* comment créer et structurer une application React,
* comment utiliser les hooks `useState` et `useEffect`,
* comment importer et afficher des données JSON,
* et comment déployer une application web avec Vite sur GitHub Pages.

---
