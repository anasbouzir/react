const db = require("../config/db");

const Message = {
  create: (data, callback) => {
    const sql = "INSERT INTO messages (nom, email, message) VALUES (?, ?, ?)";
    db.query(sql, [data.nom, data.email, data.message], callback);
  },
  getAll: (callback) => {
    db.query("SELECT * FROM messages ORDER BY id DESC", callback);
  },
  delete: (id, callback) => {
    db.query("DELETE FROM messages WHERE id = ?", [id], callback);
  },
};

module.exports = Message;