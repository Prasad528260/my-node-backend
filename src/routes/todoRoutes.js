import express from "express"

import {
  createTodo,
  getTodos,
  editTodo,
  deleteTodo,
} from "../controllers/todoController.js"
import { protect } from "../middleware/authMiddleware.js"
import apiKey from "../auth/apiKey.js"
import permission from "../helpers/permission.js"
import {Permission} from "../models/ApiKeyModels.js"
import authentication from "../auth/authentication.js"
import role from "../helpers/role.js"
import { RoleCode } from "../models/roleModel.js"
import {authorization} from "../auth/authorization.js"
const router = express.Router()

router.use(apiKey)
router.use(permission(Permission.GENERAL))
router.use(authentication)

/** 
 * @swagger
 * /api/todo:
 *   post:
 *     summary: Create a new todo
 *     tags: 
 *       - todos
 *     security:
 *       - ApiKeyAuth: []
 *       - Bearer: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Todo'
 *     responses:
 *       201:
 *         description: Todo created successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */


router.route("/")
  .post(protect, createTodo)
  .get(protect, role(RoleCode.ADMIN), authorization, getTodos)
router.route("/:id").put(protect, editTodo).delete(protect, deleteTodo)

export default router
