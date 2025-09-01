import express from "express";
import { get_users, add_user } from "../controllers/Post.Controller.js";

const PostRouter = express.Router();

PostRouter.get("/", get_users);
PostRouter.get("/add", add_user);
PostRouter.post("/add", add_user);

export default PostRouter;