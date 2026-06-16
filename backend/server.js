const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/database");
const leadsRoutes = require("./routes/leads");
const authRoutes = require("./routes/auth");

// Importe les modèles pour que Sequelize les crée
require("./models/User");
require("./models/Lead");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/leads", leadsRoutes);

sequelize.sync({ alter: true })
  .then(() => console.log("✅ PostgreSQL connecté et tables créées"))
  .catch(err => console.error("❌ Erreur:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Serveur sur http://localhost:${PORT}`));