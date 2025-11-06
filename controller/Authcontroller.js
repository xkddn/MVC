require("dotenv").config();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../model/User.model");

class AuthController {
  static async register(req, res, next) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email et mot de passe requis" });
      }

      const emailTrimmed = String(email).trim().toLowerCase();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailTrimmed)) {
        return res.status(422).json({ error: "Email invalide" });
      }

      if (String(password).length < 6) {
        return res
          .status(422)
          .json({ error: "Mot de passe trop court (min. 6 caractères)" });
      }

      const existing = await User.findByEmail(emailTrimmed);
      if (existing) {
        return res.status(409).json({ error: "Email déjà utilisé" });
      }

      const hash = await bcrypt.hash(password, 10);

      const user = await User.createOne({
        email: emailTrimmed,
        passwordHash: hash,
        role: "user",
      });

      const publicUser = User.toPublic(user);

      return res.status(201).json(publicUser);
    } catch (e) {
      next(e);
    }
  }

  static async login(req, res, next) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email et mot de passe requis" });
      }

      const emailTrimmed = String(email).trim().toLowerCase();
      const user = await User.findByEmail(emailTrimmed);

      if (!user) {
        return res.status(401).json({ error: "Identifiants invalides" });
      }

      const ok = await bcrypt.compare(String(password), user.password_hash);
      if (!ok) {
        return res.status(401).json({ error: "Identifiants invalides" });
      }

      const token = jwt.sign(
        { sub: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "2h" }
      );

      const publicUser = User.toPublic(user);

      return res.status(200).json({ token, user: publicUser });
    } catch (e) {
      next(e);
    }
  }
}

module.exports = AuthController;
