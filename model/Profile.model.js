const { db } = require("../config/db.postgres");

class Profile {
  static async findAll() {
    return db.any(
      `SELECT p.*, u.email AS user_email
       FROM profiles p
       JOIN users u ON u.id = p.user_id
       ORDER BY p.id ASC`
    );
  }

  static async findById(id) {
    return db.oneOrNone(
      `SELECT p.*, u.email AS user_email
       FROM profiles p
       JOIN users u ON u.id = p.user_id
       WHERE p.id = $1`,
      [id]
    );
  }

  static async createOne({ user_id, display_name, bio }) {
    return db.one(
      "INSERT INTO profiles (user_id, display_name, bio) VALUES ($1, $2, $3) RETURNING *",
      [user_id, display_name, bio]
    );
  }

  static async updateOne(id, { display_name, bio }) {
    return db.oneOrNone(
      `UPDATE profiles
       SET display_name = COALESCE($2, display_name),
           bio = COALESCE($3, bio)
       WHERE id = $1
       RETURNING *`,
      [id, display_name, bio]
    );
  }

  static async deleteOne(id) {
    return db.result("DELETE FROM profiles WHERE id = $1", [id]);
  }
}

module.exports = Profile;
