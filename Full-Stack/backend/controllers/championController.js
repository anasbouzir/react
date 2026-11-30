const Champion = require("../models/championModel");

const format = (c) => ({ ...c, actif: Boolean(c.actif) });

exports.createChampion = (req, res) => {
  Champion.create(req.body, (err, result) => {
    if (err) {
      res.status(500).json({ error: "Erreur lors de l'ajout du champion" });
    } else {
      res.status(201).json({ message: "Champion ajouté avec succès", id: result.insertId });
    }
  });
};

exports.getChampions = (req, res) => {
  Champion.getAll((err, results) => {
    if (err) {
      res.status(500).json({ error: "Erreur lors de la récupération des champions" });
    } else {
      res.json(results.map(format));
    }
  });
};

exports.getChampion = (req, res) => {
  Champion.getById(req.params.id, (err, results) => {
    if (err) {
      res.status(500).json({ error: "Erreur lors de la récupération du champion" });
    } else if (results.length === 0) {
      res.status(404).json({ error: "Champion introuvable" });
    } else {
      res.json(format(results[0]));
    }
  });
};

exports.updateChampion = (req, res) => {
  Champion.update(req.params.id, req.body, (err, result) => {
    if (err) {
      res.status(500).json({ error: "Erreur lors de la mise à jour du champion" });
    } else {
      res.json({ message: "Champion mis à jour avec succès" });
    }
  });
};

exports.deleteChampion = (req, res) => {
  Champion.delete(req.params.id, (err, result) => {
    if (err) {
      res.status(500).json({ error: "Erreur lors de la suppression du champion" });
    } else {
      res.json({ message: "Champion supprimé avec succès" });
    }
  });
};
