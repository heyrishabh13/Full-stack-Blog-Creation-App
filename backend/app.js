const express = require("express");
const db = require("./utils/db-connection");
const blogRoutes = require("./routes/blogRoutes");
const commentRoutes = require("./routes/commentRoutes");

// Models
require("./models");

const app = express();
app.use(express.json());

app.use("/blog", blogRoutes);
app.use("/comment", commentRoutes);

db.sync({ force: true })
  .then(() => {
    app.listen(3000, () => {
      console.log("Server is running...");
    });
  })
  .catch((err) => {
    console.log(err);
  });
