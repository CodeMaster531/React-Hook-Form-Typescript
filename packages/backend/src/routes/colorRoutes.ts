import { Router } from "express";
import { getColors, getUserColors, saveUserColors } from "../controllers/colorController";

const router = Router();

router.get("/colors", getColors);
router.get("/user-colors/:id", getUserColors);
router.post("/user-colors/:id", saveUserColors);

export default router;
