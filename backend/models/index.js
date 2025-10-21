const Blog = require("./blog");
const Comment = require("./comment");

Blog.hasMany(Comment, { foreignKey: "blogId" });
Comment.belongsTo(Blog, { foreignKey: "blogId" });

module.exports = {
  Blog,
  Comment,
};
