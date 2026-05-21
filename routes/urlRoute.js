import express from "express";
import { createShortUrl, redirectUrl } from "../controllers/urlController.js";

const router = express.Router();

router.post("/shortCode", createShortUrl);
router.get("/:shortCode", redirectUrl);

export default router;
