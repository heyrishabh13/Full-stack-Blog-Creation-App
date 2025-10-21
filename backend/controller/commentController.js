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

const getAllCommentByBlogId = async (req, res) => {
  try {
    const comments = await Comment.findAll({
      where: {
        blogId: req.params.id,
        include: ["comment"],
      },
    });
    if (!comments) {
      res.status(404).send("Comments not found");
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const res = await Comment.destroy({
      where: {
        id: req.params.id,
      },
    });
    res.status(200).send(`Comment with id: ${id} deleted successfully.`);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
