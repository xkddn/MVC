const { db } = require("../config/db.postgres");

class Products {
  static async findAll() {
    try {
      const rows = await db.any("SELECT * FROM products");
      return rows;
    } catch (e) {
      console.log("Erreur : ", e);
      throw e;
    }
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
      console.log("Erreur : ", e);
      throw e;
    }
  }
}

module.exports = Products;
