require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const { connectPostgreSQL } = require("./config/db.postgres");
connectPostgreSQL().catch(console.error);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);
app.use(helmet());
app.use(morgan("dev"));

const globalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  message: { error: "Trop de requêtes, réessaie plus tard." },
});
app.use(globalLimiter);

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: "Trop de tentatives de connexion, réessaie plus tard." },
});
app.use("/api/auth/login", loginLimiter);

const authRoutes = require("./routes/auth.Routes");
const productsRoutes = require("./routes/products.Routes");
const userRoutes = require("./routes/user.Routes");
const profileRoutes = require("./routes/profile.Routes");

app.use("/api/auth", authRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/users", userRoutes);
app.use("/api/profiles", profileRoutes);

app.get("/api/status", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
  });
});

app.use((req, res) => {
  res.status(404).json({ error: "Route inconnue" });
});

app.use((err, req, res, next) => {
  console.error("Erreur serveur :", err);
  if (err.status) {
    return res.status(err.status).json({ error: err.message });
  }
  res.status(500).json({ error: "Erreur interne serveur" });
});

app.listen(PORT, () => {
  console.log(`✅ Serveur OK : http://localhost:${PORT}`);
});
