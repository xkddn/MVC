// const Products = require("../model/Products.model");

// exports.listProducts = (req, res, next) => {
//   try {
//     const { q, minprice, maxprice, limit = 50, offset = 0 } = req.query;
//     let data = Products.findAll();
//     if (q)
//       data = data.filter((u) =>
//         u.name.toLowerCase().includes(String(q).toLowerCase())
//       );
//     if (minprice) data = data.filter((u) => u.price >= Number(minprice));
//     if (maxprice) data = data.filter((u) => u.price <= Number(maxprice));
//     const start = Number(offset),
//       end = start + Number(limit);
//     return res
//       .status(200)
//       .json({ total: data.length, data: data.slice(start, end) });
//   } catch (e) {
//     next(e);
//   }
// };
// exports.getProducts = (req, res, next) => {
//   try {
//     const products = Products.findById(Number(req.params.id));
//     if (!products)
//       return res.status(404).json({ error: "Utilisateur non trouvé" });
//     return res.status(200).json(products);
//   } catch (e) {
//     next(e);
//   }
// };
// exports.createProducts = (req, res, next) => {
//   try {
//     const { name, price } = req.body;
//     if (name === undefined || price === undefined) {
//       return res.status(400).json({ error: "Le Nom et Price sont requis" });
//     }
//     const created_products = Products.createOne({ name, price });
//     return res.status(201).json(created_products);
//   } catch (e) {
//     next(e);
//   }
// };
// exports.updateProducts = (req, res, next) => {
//   try {
//     const updated = Products.updateOne(Number(req.params.id), req.body);
//     if (!updated)
//       return res.status(404).json({ error: "Utilisateur non trouvé" });
//     return res.status(200).json(updated);
//   } catch (e) {
//     next(e);
//   }
// };
// exports.deleteProducts = (req, res, next) => {
//   try {
//     const ok = Products.deleteOne(Number(req.params.id));
//     if (!ok) return res.status(404).json({ error: "Utilisateur non trouvé" });
//     return res.status(204).send();
//   } catch (e) {
//     next(e);
//   }
// };

const Products = require("../model/Products.model");

class ProductsController {
  static async getAll(req, res, next) {
    try {
      const products = await Products.findAll();
      res.json(products);
    } catch (e) {
      next(e);
    }
  }

  static async create(req, res, next) {
    try {
      const { name, price, description } = req.body;
      const product = await Products.createOne({ name, price, description });
      res.status(201).json(product);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = ProductsController;
