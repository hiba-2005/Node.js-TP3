# 📘 TP 3 — Application Web Express + PostgreSQL + EJS

## 🎯 Objectif

Ce projet consiste à développer une application web complète en utilisant :

* **Node.js**
* **Express.js**
* **PostgreSQL (pg + Pool)**
* **EJS (moteur de templates)**

L’application permet de gérer des utilisateurs avec les opérations CRUD :

* ➕ Ajouter un utilisateur
* 📄 Afficher les utilisateurs
* ✏️ Modifier un utilisateur
* 🗑️ Supprimer un utilisateur

---

## 🏗️ Structure du projet

```
mon-projet-express/
├── config/
│   └── db.js
├── middlewares/
│   └── validateUser.js
├── public/
│   ├── css/style.css
│   └── js/main.js
├── routes/
│   └── index.js
├── views/
│   ├── partials/
│   │   ├── header.ejs
│   │   └── footer.ejs
│   └── pages/
│       └── home.ejs
├── 
├── app.js
└── package.json
```

---

## ⚙️ Installation

### 1. Cloner ou créer le projet

```bash
mkdir mon-projet-express
cd mon-projet-express
```

---

### 2. Installer les dépendances

```bash
npm install express ejs pg dotenv express-validator
npm install --save-dev nodemon
```



---

## 🗄️ Base de données PostgreSQL

### Création de la base

```sql
CREATE DATABASE TP3Nodejs;
```

---

### Création de la table

```sql
CREATE TABLE utilisateurs (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---



---

## 🚀 Lancer l’application

```bash
npm run dev
```

Puis ouvrir dans le navigateur :

```
http://localhost:3000
```

---

## 🔄 Fonctionnalités

### ✔️ CRUD complet

| Action    | Route               | Méthode |
| --------- | ------------------- | ------- |
| Afficher  | `/`                 | GET     |
| Ajouter   | `/users`            | POST    |
| Modifier  | `/users/:id/edit`   | POST    |
| Supprimer | `/users/:id/delete` | POST    |

---

## 🧠 Technologies utilisées

* **Express.js** : serveur web
* **EJS** : rendu des vues dynamiques
* **pg (Pool)** : connexion PostgreSQL
* **express-validator** : validation des données
* **CSS + JS** : interface utilisateur dynamique

---

## 🔒 Sécurité

* Validation des champs avec `express-validator`
* Requêtes SQL paramétrées (`$1, $2, ...`)
* Gestion des erreurs avec `try/catch`

---

## 🎨 Interface

* Design moderne avec CSS avancé
* Animation et interaction avec JavaScript
* Confirmation avant suppression
* Effets visuels (hover, focus, animation)


https://github.com/user-attachments/assets/502c0cde-6ab7-4c77-a8e9-f21fb0c15677


---

## 📌 Améliorations possibles

* 🔍 Recherche d’utilisateur
* 🌙 Mode sombre
* 🔔 Notifications (toast)
* 📊 Tableau admin
* 🔐 Authentification (login/register)

---

## 👨‍💻 Auteur
Nom : Ouirouane Hiba

Projet réalisé dans le cadre du TP de développement web full-stack.

---

## ✅ Conclusion

Ce projet met en pratique :

* la création d’un serveur Node.js
* l’intégration d’une base de données PostgreSQL
* la gestion des routes et du CRUD
* le rendu dynamique avec EJS
* l’amélioration UX/UI avec CSS et JavaScript

---

🚀 Application fonctionnelle et évolutive !
