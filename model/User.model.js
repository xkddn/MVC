const { db } = require("../config/db.postgres");

class User {
  static toPublic(user) {
    if (!user) return null;
    const { password_hash, ...rest } = user;
    return rest;
  }

  static async findByEmail(email) {
    return db.oneOrNone("SELECT * FROM users WHERE email = $1", [email]);
  }

  static async createOne({ email, passwordHash, role = "user" }) {
    return db.one(
      "INSERT INTO users (email, password_hash, role) VALUES ($1, $2, $3) RETURNING *",
      [email, passwordHash, role]
    );
  }

  static async findAll() {
    const users = await db.any("SELECT * FROM users ORDER BY id ASC");
    return users.map(User.toPublic);
  }

  static async findById(id) {
    const user = await db.oneOrNone("SELECT * FROM users WHERE id = $1", [id]);
    return User.toPublic(user);
  }

  static async updateOne(id, { email, role }) {
    const updated = await db.oneOrNone(
      `UPDATE users
       SET email = COALESCE($2, email),
           role = COALESCE($3, role)
       WHERE id = $1
       RETURNING *`,
      [id, email, role]
    );
    return User.toPublic(updated);
  }

  static async deleteOne(id) {
    return db.result("DELETE FROM users WHERE id = $1", [id]);
  }
}

module.exports = User;
