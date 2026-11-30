const Message = require("../models/messageModel");

exports.createMessage = (req, res) => {
  Message.create(req.body, (err) => {
    if (err) return res.status(500).json({ error: "Erreur lors de l'envoi" });
    res.status(201).json({ message: "Message envoyé avec succès !" });
  });
};

exports.getMessages = (req, res) => {
  Message.getAll((err, results) => {
    if (err) return res.status(500).json({ error: "Erreur serveur" });
    res.json(results);
  });
};

exports.deleteMessage = (req, res) => {
  Message.delete(req.params.id, (err) => {
    if (err) return res.status(500).json({ error: "Erreur de suppression" });
    res.json({ message: "Message supprimé" });
  });
};
