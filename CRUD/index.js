import express from "express";
import PostRouter from "./routers/userRouters.js";

const PORT = 3001;
const app = express();

app.set("views", "pages");
app.set("view engine", "pug");

app.use(express.urlencoded());
app.use(express.json());
app.use(PostRouter);

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
