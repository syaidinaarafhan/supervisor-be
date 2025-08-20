import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Evaluation = sequelize.define("Evaluation", {
    firstname: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  lastname: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  departement: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  yearsInCompany: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  scores: {
    type: DataTypes.JSONB,
    allowNull: false,
  }
}, {
  tableName: "evaluations",
  timestamps: true           
});

export default Evaluation;