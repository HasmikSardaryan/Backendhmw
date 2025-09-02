import { Router } from "express";
import { get_users, get_add_user, post_add_user, delete_user, get_update_user, post_update_user} from "../controllers/userControllers.js";

const PostRouter = Router();
PostRouter.get('/', get_users);
PostRouter.get('/add', get_add_user);
PostRouter.post('/add', post_add_user);
PostRouter.get('/update/:id', get_update_user);
PostRouter.post('/update/:id', post_update_user);
PostRouter.post('/delete/:id', delete_user);



export default PostRouter;