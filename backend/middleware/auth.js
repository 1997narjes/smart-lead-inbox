const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  // Récupère le token depuis le header Authorization
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token manquant" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Vérifie et décode le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Ajoute l'user à la requête
    next();
  } catch (error) {
    return res.status(401).json({ error: "Token invalide" });
  }
};