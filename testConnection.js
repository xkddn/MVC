const pgp = require("pg-promise")();

const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || "bookly_sql",
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "root",
};

const db = pgp(dbConfig);

// Tester Connexion
const testConnection = async () => {
  console.log("🔄 Test de connexion à la base de données PostgreSQL...");
  console.log("📍 Configuration:", {
    host: dbConfig.host,
    port: dbConfig.port,
    database: dbConfig.database,
    user: dbConfig.user,
  });

  try {
    const result = await db.one(
      "SELECT NOW() as current_time, version() as version"
    );

    console.log("✅ CONNEXION RÉUSSIE !");
    console.log("🕐 Heure actuelle de la DB:", result.current_time);
    console.log(
      "📊 Version PostgreSQL:",
      result.version.split(" ")[0] + " " + result.version.split(" ")[1]
    );
    console.log(
      "🎉 La base de données est accessible et fonctionne correctement"
    );

    const tables = await db.any(`
            SELECT table_name 
            FROM information_schema.tables 
            WHERE table_schema = 'public'
        `);

    console.log(
      "📋 Tables disponibles:",
      tables.length > 0
        ? tables.map((t) => t.table_name)
        : "Aucune table trouvée"
    );
  } catch (error) {
    console.log("❌ ERREUR DE CONNEXION !");
    console.log("🚨 Type d'erreur:", error.name);
    console.log("💬 Message d'erreur:", error.message);

    console.log("📝 Erreur complète:", error);
    return error;
  } finally {
    pgp.end();
    console.log("🔚 Connexion fermée");
  }
};

testConnection()
  .then(() => {
    console.log("✨ Test terminé avec succès");
    process.exit(0);
  })
  .catch((error) => {
    console.log("💥 Test terminé avec erreur");
    process.exit(1);
  });

module.exports = testConnection;
