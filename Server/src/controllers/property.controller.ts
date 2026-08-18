import { Request, Response, NextFunction } from "express";
import { propertyService } from "../services/property.service";
import { ApiResponse } from "../types";

export class PropertyController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const property = await propertyService.create(req.body, req.user!.userId);
      res.status(201).json({ success: true, message: "Property created", data: property });
    } catch (error) {
      next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await propertyService.getPublicProperties(req.query as Record<string, any>);
      const response: ApiResponse = {
        success: true,
        message: "Properties fetched",
        data: result.properties,
        meta: result.meta,
      };
      res.json(response);
    } catch (error) {
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const property = await propertyService.getById(req.params.id);
      res.json({ success: true, data: property });
    } catch (error) {
      next(error);
    }
  }

  async getBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      const property = await propertyService.getBySlug(req.params.slug);
      res.json({ success: true, data: property });
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const property = await propertyService.update(req.params.id, req.body, req.user!.userId);
      res.json({ success: true, message: "Property updated", data: property });
    } catch (error) {
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await propertyService.delete(req.params.id);
      res.json({ success: true, message: result.message });
    } catch (error) {
      next(error);
    }
  }

  async approve(req: Request, res: Response, next: NextFunction) {
    try {
      const property = await propertyService.approve(req.params.id);
      res.json({ success: true, message: "Property approved", data: property });
    } catch (error) {
      next(error);
    }
  }

  async reject(req: Request, res: Response, next: NextFunction) {
    try {
      const property = await propertyService.reject(req.params.id);
      res.json({ success: true, message: "Property rejected", data: property });
    } catch (error) {
      next(error);
    }
  }
}

export const propertyController = new PropertyController();
