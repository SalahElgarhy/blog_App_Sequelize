import { Router } from "express";
import * as userService from "./user.services.js";
const router = Router();

router.post("/",userService.createUser); 


export default router;