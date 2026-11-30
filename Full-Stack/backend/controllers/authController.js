const User = require("../models/userModel");

exports.register = (req, res) => {
  const username = (req.body.username || "").trim();
  const password = req.body.password || "";

  if (username.length < 3) {
    return res.status(400).json({ error: "Nom d'utilisateur : 3 caractères minimum" });
  }
  if (password.length < 4) {
    return res.status(400).json({ error: "Mot de passe : 4 caractères minimum" });
  }

  User.findByUsername(username, (err, rows) => {
    if (err) return res.status(500).json({ error: "Erreur serveur" });
    if (rows.length > 0) {
      return res.status(409).json({ error: "Ce nom d'utilisateur existe déjà" });
    }

    User.create(username, password, (err, result) => {
      if (err) {
        return res.status(500).json({ error: "Erreur lors de la création du compte" });
      }
      res.status(201).json({
        message: "Compte créé avec succès",
        username,
        role:"user",
      });
    });
  });
};

exports.login = (req, res) => {
  const { username, password } = req.body;

  User.findByUsername(username, (err, rows) => {
    if (err) return res.status(500).json({ error: "Erreur serveur" });

    const user = rows[0];
    if (!user || password !== user.password) {
      return res.status(401).json({ error: "Identifiants incorrects" });
    }

res.json({
  message: "Connexion réussie",
  username: user.username,
  role: user.role,
});

  });
};
