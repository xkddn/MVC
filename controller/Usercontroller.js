const User = require("../model/User.model");

class UserController {
  static async getAll(req, res, next) {
    try {
      const users = await User.findAll();
      res.status(200).json(users);
    } catch (e) {
      next(e);
    }
  }

  static async getOne(req, res, next) {
    try {
      const id = Number(req.params.id);
      const user = await User.findById(id);
      if (!user) {
        return res.status(404).json({ error: "Utilisateur non trouvé" });
      }
      res.status(200).json(user);
    } catch (e) {
      next(e);
    }
  }

  static async create(req, res, next) {
    return res
      .status(400)
      .json({ error: "Utilise /api/auth/register pour créer un utilisateur" });
  }

  static async update(req, res, next) {
    try {
      const id = Number(req.params.id);
      const { email, role } = req.body;

      let dto = {};
      if (email !== undefined) {
        const emailTrimmed = String(email).trim().toLowerCase();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailTrimmed)) {
          return res.status(422).json({ error: "Email invalide" });
        }
        dto.email = emailTrimmed;
      }

      if (role !== undefined) {
        dto.role = role;
      }

      const updated = await User.updateOne(id, dto);
      if (!updated) {
        return res.status(404).json({ error: "Utilisateur non trouvé" });
      }

      res.status(200).json(updated);
    } catch (e) {
      next(e);
    }
  }

  static async delete(req, res, next) {
    try {
      const id = Number(req.params.id);
      const result = await User.deleteOne(id);
      if (result.rowCount === 0) {
        return res.status(404).json({ error: "Utilisateur non trouvé" });
      }
      res.status(204).send();
    } catch (e) {
      next(e);
    }
  }
}

module.exports = UserController;
