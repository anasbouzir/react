const db = require("../config/db");

const User = {
  create: (username, passwordHash, callback) => {
    const sql = "INSERT INTO users (username, password,role) VALUES (?, ?,'user')";
    db.query(sql, [username, passwordHash], callback);
  },
  findByUsername: (username, callback) => {
    const sql = "SELECT * FROM users WHERE username = ?";
    db.query(sql, [username], callback);
  },
};

module.exports = User;
