import express from "express";
import { checkFields, verifiedUser } from "../middlewares/authM.js";
import { login } from "../controllers/authC.js";

const router = express.Router()

router.post('/login', checkFields, verifiedUser, login)
router.get('/me', () => {})

export default router