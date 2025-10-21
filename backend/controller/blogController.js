const Blog = require("../models/blog");
const Comment = require("../models/comment");
const sequelize = require("../utils/db-connection");

const addBlogs = async (req, res) => {
  try {
    const blog = await Blog.create(req.body);
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.findAll({
      include: { model: Comment, attributes: ["comment"] },
    });
    if (!blogs) {
      res.status(404).send("Blogs not found");
    }
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllCommentByBlogId = async (req, res) => {
  try {
    const { id } = req.params;
    const comments = await Comment.findAll({
      where: {
        blogId: id,
      },
      attributes: { exclude: ["id", "blogId"] },
    });
    if (!comments) {
      res.status(404).send("Comments not found");
    }
    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  addBlogs,
  getAllBlogs,
  getAllCommentByBlogId,
};
