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
