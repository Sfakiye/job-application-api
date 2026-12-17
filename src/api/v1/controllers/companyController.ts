import { Request, Response, NextFunction } from "express";
import { companyService } from "../services/companyService";
import { successResponse } from "../models/responseModel";

export const companyController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
            const result = await companyService.create(req.body);
      res.status(201).json(successResponse("Company created successfully.", result));
    } catch (error) { next(error); }
  },
  async list(req: Request, res: Response, next: NextFunction) {
    try {
       const result = await companyService.list();
      res.json(successResponse("Companies retrieved successfully.", result));
    } catch (error) { next(error); }
  },
  async get(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await companyService.get(req.params.id as string);
      res.json(successResponse("Company retrieved successfully.", result));
    } catch (error) { next(error); }
  },
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await companyService.update(req.params.id as string, req.body);
      res.json(successResponse("Company updated successfully.", result));
    } catch (error) { next(error); }
  },
  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await companyService.remove(req.params.id as string);
      res.json(successResponse("Company deleted successfully."));
    } catch (error) { next(error); }
  },
};