import express from "express";
import {getUsers, CreateUser, UpdateUser, DeleteUser} from "../services/UserServices.js" 

const router = express.Router();

router.get("/users", getUsers);
router.post("/create-user", CreateUser);
router.put(`/update-user/:id`, UpdateUser);
router.delete(`/delete-user/:id`, DeleteUser)

export default router;