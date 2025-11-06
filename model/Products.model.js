const { db } = require("../config/db.postgres");

class Products {
  static async findAll() {
    return db.any("SELECT * FROM products ORDER BY id ASC");
  }

  static async findById(id) {
    return db.oneOrNone("SELECT * FROM products WHERE id = $1", [id]);
  }

  static async createOne({ name, price, description }) {
    try {
      const created = await db.one(
        "INSERT INTO products (name, price, description) VALUES ($1, $2, $3) RETURNING *",
        [name, price, description]
      );
      return created;
    } catch (e) {
      if (e && e.code === "23505") {
        const err = new Error("Contrainte unique violée (doublon)");
        err.status = 409;
        throw err;
      }
      throw e;
    }
  }

  static async updateOne(id, { name, price, description }) {
    return db.oneOrNone(
      `UPDATE products
       SET name = COALESCE($2, name),
           price = COALESCE($3, price),
           description = COALESCE($4, description)
       WHERE id = $1
       RETURNING *`,
      [id, name, price, description]
    );
  }

  static async deleteOne(id) {
    return db.result("DELETE FROM products WHERE id = $1", [id]);
  }
}

module.exports = Products;
