const { response } = require("express");
const Comment = require("../models/comment");
const sequelize = require("../utils/db-connection");

const addComment = async (req, res) => {
  try {
    const comment = await Comment.create(req.body);
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await Comment.destroy({
      where: {
        id: id,
      },
    });
    res.status(200).send(`Comment with id: ${id} deleted successfully.`);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  addComment,
  deleteComment,
};
