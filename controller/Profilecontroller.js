const Profile = require("../model/Profile.model");

class ProfileController {
  static async getByUserId(req, res, next) {
    try {
      const { userId } = req.params;
      const profile = await Profile.findByUserId(userId);
      if (!profile) {
        return res.status(404).json({ error: "Profil non trouvé" });
      }
      res.json(profile);
    } catch (e) {
      next(e);
    }
  }

  static async create(req, res, next) {
    try {
      const { userId, preferences, history } = req.body;
      const profile = await Profile.createOne({ userId, preferences, history });
      res.status(201).json(profile);
    } catch (e) {
      next(e);
    }
  }

  static async update(req, res, next) {
    try {
      const { userId } = req.params;
      const { preferences, history } = req.body;
      const profile = await Profile.updateOne(userId, { preferences, history });
      if (!profile) {
        return res.status(404).json({ error: "Profil non trouvé" });
      }
      res.json(profile);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = ProfileController;
