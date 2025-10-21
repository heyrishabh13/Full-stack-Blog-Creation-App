const express = require("express");
const blogController = require("../controller/blogController");

const router = express.Router();

router.post("/", blogController.addBlogs);
router.get("/", blogController.getAllBlogs);
router.get("/:id/comments", blogController.getAllCommentByBlogId);

module.exports = router;
