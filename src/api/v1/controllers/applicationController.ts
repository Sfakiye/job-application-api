import { Request, Response, NextFunction } from "express";
import { applicationService } from "../services/applicationService";
import { successResponse } from "../models/responseModel";

export const applicationController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await applicationService.create(req.body);
      res.status(201).json(successResponse("Application created successfully.", result));
    } catch (error) { next(error); }
  },
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const stage = typeof req.query.stage === "string" ? req.query.stage : undefined;
      let archived: boolean | undefined;
      if (req.query.archived === "true") archived = true;
      if (req.query.archived === "false") archived = false;
      const result = await applicationService.list({ stage, archived });
      res.json(successResponse("Applications retrieved successfully.", result));
    } catch (error) { next(error); }
  },
  async get(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await applicationService.get(req.params.id as string);
      res.json(successResponse("Application retrieved successfully.", result));
    } catch (error) { next(error); }
  },
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await applicationService.update(req.params.id as string, req.body);
      res.json(successResponse("Application updated successfully.", result));
    } catch (error) { next(error); }
  },
  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await applicationService.remove(req.params.id as string);
      res.json(successResponse("Application deleted successfully."));
    } catch (error) { next(error); }
  },
};