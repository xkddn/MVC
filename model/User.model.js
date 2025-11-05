const { db } = require("../config/db.postgres");

class Users {
  #id;
  #name;
  #email;

  static async findAll() {
    try {
      const query = await db.any("SELECT * FROM users");
      return query;
    } catch (e) {
      console.log("Erreur : ", e);
      throw e;
    }
  }

  static async createOne({ name, email }) {
    const query_create = await db.one(
      "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *",
      [name, email]
    );
    return query_create;
  }
  catch(e) {
    if (e.code === "23505") {
      const err = new Error("Contrainte unique violée (doublon)");
      err.status = 409;
      throw err;
    }
    // relancer l'erreur par défaut
    console.log("Erreur : ", e);
    throw e;
  }
}

module.exports = Users;
