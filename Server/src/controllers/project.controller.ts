import { Request, Response, NextFunction } from "express";
import { projectService } from "../services/project.service";
import { ApiResponse } from "../types";

export class ProjectController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const project = await projectService.create(req.body, req.user!.userId);
      res.status(201).json({ success: true, message: "Project created", data: project });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await projectService.getPublicProjects(req.query as Record<string, any>);
      const response: ApiResponse = {
        success: true,
        message: "Projects fetched",
        data: result.projects,
        meta: result.meta,
      };
      res.json(response);
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const project = await projectService.getById(req.params.id);
      res.json({ success: true, data: project });
    } catch (error) {
      next(error);
    }
  }

  async getBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const project = await projectService.getBySlug(req.params.slug);
      res.json({ success: true, data: project });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const project = await projectService.update(req.params.id, req.body);
      res.json({ success: true, message: "Project updated", data: project });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await projectService.delete(req.params.id);
      res.json({ success: true, message: result.message });
    } catch (error) {
      next(error);
    }
  }

  async approve(req: Request, res: Response, next: NextFunction) {
    try {
      const project = await projectService.approve(req.params.id);
      res.json({ success: true, message: "Project approved", data: project });
    } catch (error) {
      next(error);
    }
  }
}

export const projectController = new ProjectController();
