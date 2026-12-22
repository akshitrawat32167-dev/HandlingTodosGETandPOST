import { Router } from "express";
import TodoController from "./controller.js";

const router = Router();
const controller = new TodoController();
router.get('/',controller.handlegetTodos.bind(controller));
router.post('/',controller.handlePostTodo.bind(controller));

router.get("/:id",controller.handleGetIdTodos.bind(controller));
router.post("/:id",controller.handleIdPostTodo.bind(controller));
export default router;