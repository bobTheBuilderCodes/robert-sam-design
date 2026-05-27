import { Router } from "express";
import {
  createContactMessage,
  getDashboardOverview,
  getSiteContent,
  updateSiteContent
} from "../controllers/content.controller.js";
import { requireAuth } from "../middleware/auth.js";

export const contentRouter = Router();

contentRouter.get("/site", getSiteContent);
contentRouter.post("/contact", createContactMessage);
contentRouter.get("/dashboard", requireAuth, getDashboardOverview);
contentRouter.put("/site", requireAuth, updateSiteContent);
