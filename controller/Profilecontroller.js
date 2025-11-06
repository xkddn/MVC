const Profile = require("../model/Profile.model");

class ProfileController {
  static async getAll(req, res, next) {
    try {
      const profiles = await Profile.findAll();
      res.status(200).json(profiles);
    } catch (e) {
      next(e);
    }
  }

  static async getOne(req, res, next) {
    try {
      const id = Number(req.params.id);
      const profile = await Profile.findById(id);
      if (!profile) {
        return res.status(404).json({ error: "Profil non trouvé" });
      }
      res.status(200).json(profile);
    } catch (e) {
      next(e);
    }
  }

  static async create(req, res, next) {
    try {
      const { user_id, display_name, bio } = req.body;

      if (!user_id) {
        return res
          .status(400)
          .json({ error: "user_id est obligatoire pour créer un profil" });
      }

      const created = await Profile.createOne({
        user_id,
        display_name: display_name ?? null,
        bio: bio ?? null,
      });

      res.status(201).json(created);
    } catch (e) {
      next(e);
    }
  }

  static async update(req, res, next) {
    try {
      const id = Number(req.params.id);
      const { display_name, bio } = req.body;

      const updated = await Profile.updateOne(id, { display_name, bio });
      if (!updated) {
        return res.status(404).json({ error: "Profil non trouvé" });
      }
      res.status(200).json(updated);
    } catch (e) {
      next(e);
    }
  }

  static async delete(req, res, next) {
    try {
      const id = Number(req.params.id);
      const result = await Profile.deleteOne(id);
      if (result.rowCount === 0) {
        return res.status(404).json({ error: "Profil non trouvé" });
      }
      res.status(204).send();
    } catch (e) {
      next(e);
    }
  }
}

module.exports = ProfileController;
