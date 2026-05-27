import { Router } from "express";
import {
  createProject,
  deleteProject,
  getProjectBySlug,
  getProjects,
  updateProject
} from "../controllers/project.controller.js";
import { requireAuth } from "../middleware/auth.js";

export const projectRouter = Router();

projectRouter.get("/", getProjects);
projectRouter.get("/:slug", getProjectBySlug);
projectRouter.post("/", requireAuth, createProject);
projectRouter.patch("/:id", requireAuth, updateProject);
projectRouter.delete("/:id", requireAuth, deleteProject);
