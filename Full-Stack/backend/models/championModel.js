const db = require("../config/db");

const Champion = {
  create: (data, callback) => {
    const sql = "INSERT INTO champions (nom, image, qualif, age, actif) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [data.nom, data.image, data.qualif, data.age, data.actif], callback);
  },
  getAll: (callback) => {
    db.query("SELECT * FROM champions ORDER BY id", callback);
  },
  getById: (id, callback) => {
    db.query("SELECT * FROM champions WHERE id=?", [id], callback);
  },
  update: (id, data, callback) => {
    const sql = "UPDATE champions SET nom=?, image=?, qualif=?, age=?, actif=? WHERE id=?";
    db.query(sql, [data.nom, data.image, data.qualif, data.age, data.actif, id], callback);
  },
  delete: (id, callback) => {
    db.query("DELETE FROM champions WHERE id=?", [id], callback);
  },
};

module.exports = Champion;
