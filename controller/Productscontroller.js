const Products = require("../model/Products.model");

class ProductsController {
  static async list(req, res, next) {
    try {
      const { q, minprice, maxprice, limit = 50, offset = 0 } = req.query;

      const all = await Products.findAll();
      let data = all;

      if (q) {
        const qLower = String(q).toLowerCase();
        data = data.filter((p) => p.name.toLowerCase().includes(qLower));
      }

      if (minprice !== undefined) {
        const min = Number(minprice);
        if (!Number.isNaN(min)) {
          data = data.filter((p) => Number(p.price) >= min);
        }
      }

      if (maxprice !== undefined) {
        const max = Number(maxprice);
        if (!Number.isNaN(max)) {
          data = data.filter((p) => Number(p.price) <= max);
        }
      }

      const start = Number(offset) || 0;
      const end = start + (Number(limit) || 50);

      return res.status(200).json({
        total: data.length,
        data: data.slice(start, end),
      });
    } catch (e) {
      next(e);
    }
  }

  static async getOne(req, res, next) {
    try {
      const id = Number(req.params.id);
      const product = await Products.findById(id);
      if (!product) {
        return res.status(404).json({ error: "Produit non trouvé" });
      }
      return res.status(200).json(product);
    } catch (e) {
      next(e);
    }
  }

  static async create(req, res, next) {
    try {
      const { name, price, description } = req.body;

      if (name === undefined || price === undefined) {
        return res.status(400).json({ error: "Le nom et le prix sont requis" });
      }

      const trimmedName = String(name).trim();
      const priceNumber = Number(price);

      if (!trimmedName) {
        return res.status(422).json({ error: "Nom invalide" });
      }
      if (Number.isNaN(priceNumber) || priceNumber < 0) {
        return res.status(422).json({ error: "Prix invalide" });
      }

      const created = await Products.createOne({
        name: trimmedName,
        price: priceNumber,
        description: description ?? null,
      });

      return res.status(201).json(created);
    } catch (e) {
      next(e);
    }
  }

  static async update(req, res, next) {
    try {
      const id = Number(req.params.id);
      const { name, price, description } = req.body;

      let dto = {};
      if (name !== undefined) {
        const trimmedName = String(name).trim();
        if (!trimmedName) {
          return res.status(422).json({ error: "Nom invalide" });
        }
        dto.name = trimmedName;
      }

      if (price !== undefined) {
        const priceNumber = Number(price);
        if (Number.isNaN(priceNumber) || priceNumber < 0) {
          return res.status(422).json({ error: "Prix invalide" });
        }
        dto.price = priceNumber;
      }

      if (description !== undefined) {
        dto.description = description;
      }

      const updated = await Products.updateOne(id, dto);
      if (!updated) {
        return res.status(404).json({ error: "Produit non trouvé" });
      }

      return res.status(200).json(updated);
    } catch (e) {
      next(e);
    }
  }

  static async delete(req, res, next) {
    try {
      const id = Number(req.params.id);
      const result = await Products.deleteOne(id);
      if (result.rowCount === 0) {
        return res.status(404).json({ error: "Produit non trouvé" });
      }
      return res.status(204).send();
    } catch (e) {
      next(e);
    }
  }
}

module.exports = ProductsController;
