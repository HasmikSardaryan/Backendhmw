import express from "express";
import fs from "fs";
import PostRouter from "./routers/Post.Router.js";

const PORT = 3001;
const app = express();

app.use(express.urlencoded());
app.use(express.json());

app.set("view engine", "pug");
app.set("views", "pages");

// app.use(express.static('')) // for static files
app.use(PostRouter);

app.listen(PORT, () =>
  console.log(`Server listens on http://localhost:${PORT}`)
);
