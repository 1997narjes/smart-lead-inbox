const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Lead = sequelize.define("Lead", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  customerName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  customerEmail: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  requestType: {
    type: DataTypes.STRING,
    defaultValue: "non analysé",
  },
  urgency: {
    type: DataTypes.STRING,
    defaultValue: "non analysé",
  },
  sentiment: {
    type: DataTypes.STRING,
    defaultValue: "non analysé",
  },
  suggestedSolution: {
    type: DataTypes.TEXT,
    defaultValue: "",
  },
  draftResponse: {
    type: DataTypes.TEXT,
    defaultValue: "",
  },
  status: {
    type: DataTypes.ENUM("nouveau", "en_cours", "resolu"),
    defaultValue: "nouveau",
  },
});

module.exports = Lead;