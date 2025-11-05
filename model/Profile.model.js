const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true },
    preferences: { type: Object, default: {} },
    history: { type: Array, default: [] },
  },
  { timestamps: true }
);

class Profile {
  static async findByUserId(userId) {
    try {
      const profile = await mongoose
        .model("Profile", profileSchema)
        .findOne({ userId });
      return profile;
    } catch (e) {
      console.log("Erreur : ", e);
      throw e;
    }
  }

  static async createOne({ userId, preferences, history }) {
    try {
      const ProfileModel = mongoose.model("Profile", profileSchema);
      const profile = new ProfileModel({ userId, preferences, history });
      const saved = await profile.save();
      return saved;
    } catch (e) {
      if (e.code === 11000) {
        const err = new Error("Profil déjà existant pour cet utilisateur");
        err.status = 409;
        throw err;
      }
      console.log("Erreur : ", e);
      throw e;
    }
  }

  static async updateOne(userId, { preferences, history }) {
    try {
      const ProfileModel = mongoose.model("Profile", profileSchema);
      const updated = await ProfileModel.findOneAndUpdate(
        { userId },
        { preferences, history },
        { new: true }
      );
      return updated;
    } catch (e) {
      console.log("Erreur : ", e);
      throw e;
    }
  }
}

module.exports = Profile;
