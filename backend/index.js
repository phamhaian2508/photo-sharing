const express = require("express");
const app = express();
const cors = require("cors");
const dbConnect = require("./db/dbConnect");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");
const CommentRouter = require("./routes/CommentRouter");
const path = require("path");
const session = require("express-session");

dbConnect();

app.use(
  cors({
    origin: "https://f2vx9k.csb.app",
    credentials: true,
  })
);

app.use(
  session({
    secret: "your-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: true,
      httpOnly: true,
      sameSite: "none",
    },
  })
);

app.use("/images", express.static(path.join(__dirname, "images")));
app.use(express.json());
app.use("/user", UserRouter);
app.use("/photosOfUser", PhotoRouter);
app.use("/commentsOfPhoto", CommentRouter);

app.get("/", (req, res) => {
  res.send({ message: "Hello my friend" });
});

app.listen(3001, () => {
  console.log("server listening on port 3001");
});
