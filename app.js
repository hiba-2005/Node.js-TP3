import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import indexRoutes from './routes/index.js';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 🔥 IMPORTANT pour ES Modules (remplace __dirname)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration d’EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', indexRoutes);

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).render('pages/home', {
    title: 'Page non trouvée',
    users: [],
    error: '404 – Ressource introuvable'
  });
});

// Démarrage
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});