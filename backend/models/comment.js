const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../utils/db-connection");

const Comment = sequelize.define(
  "Comment",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    comment: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "comments",
    timestamps: false,
  }
);

module.exports = Comment;
