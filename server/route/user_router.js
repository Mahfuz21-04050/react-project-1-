import express from "express";
import { getUsers, createUser,getUserById,updateUser,deleteUser } from "../controller/user_controller.js";

const router = express.Router();

router.post("/users", createUser);
router.get("/user", getUsers);
router.get("/userbyid/:id",getUserById);
router.put("/userupdate/:id", updateUser);
router.delete("/userdelete/:id", deleteUser);
export default router;