import { body, validationResult } from 'express-validator';

const validateUser = [
  body('nom')
    .isLength({ min: 2 })
    .withMessage('Le nom doit contenir au moins 2 caractères')
    .trim(),

  body('prenom')
    .isLength({ min: 2 })
    .withMessage('Le prénom doit contenir au moins 2 caractères')
    .trim(),

  body('email')
    .isEmail()
    .withMessage('Email invalide')
    .normalizeEmail(),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).render('pages/home', {
        title: 'Erreur',
        users: [],
        error: errors.array().map(e => e.msg).join(', ')
      });
    }

    next();
  }
];

export default validateUser;