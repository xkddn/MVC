// class Products {
//   #id;
//   #name;
//   #price;

//   constructor({ id, name, price }) {
//     this.#id = id;
//     this.setName(name);
//     this.setPrice(price);
//   }

//   static create({ id, name, price }) {
//     if (typeof name !== "string" || !name.trim()) {
//       throw new Error("Le nom ne doit pas etre vide !");
//     }
//     if (typeof price !== "number" || price < 0) {
//       throw new Error("Le prix ne peux pas etre négatif !");
//     }
//     return new Products({ id, name: name.trim(), price });
//   }

//   get id() {
//     return this.#id;
//   }
//   get name() {
//     return this.#name;
//   }
//   get price() {
//     return this.#price;
//   }

//   setName(name) {
//     if (typeof name !== "string" || !name.trim())
//       throw new Error("Nom Invalide !");
//     this.#name = name.trim();
//   }
//   setPrice(price) {
//     if (typeof price !== "number" || price < 0)
//       throw new Error("Prix Invalide !");
//     this.#price = price;
//   }
//   toJSON() {
//     return { id: this.#id, name: this.#name, price: this.#price };
//   }

//   static #data = [
//     Products.create({ id: 1, name: "RTX 4090", price: 999 }),
//     Products.create({ id: 2, name: "RX 9600 XT", price: 849 }),
//     Products.create({ id: 3, name: "I7 9700K", price: 249 }),
//   ];
//   static nextId() {
//     return Date.now();
//   }

//   static findAll() {
//     return this.#data.map((u) => u.toJSON());
//   }

//   static findById(id) {
//     const u = this.#data.find((u) => u.id === id);
//     return u ? u.toJSON() : null;
//   }

//   static createOne({ name, price }) {
//     const product = Products.create({ id: this.nextId(), name, price });
//     this.#data.push(product);
//     return product.toJSON();
//   }

//   static updateOne(id, dto) {
//     const idx = this.#data.findIndex((u) => u.id === id);
//     if (idx === -1) return null;
//     if (dto.name !== undefined) this.#data[idx].setName(dto.name);
//     if (dto.price !== undefined) this.#data[idx].setPrice(dto.price);
//     return this.#data[idx].toJSON();
//   }

//   static deleteOne(id) {
//     const before = this.#data.length;
//     this.#data = this.#data.filter((u) => u.id !== id);
//     return this.#data.length !== before;
//   }
// }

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
