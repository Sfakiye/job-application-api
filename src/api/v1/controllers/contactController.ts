import { Request, Response, NextFunction } from "express";
import { contactService } from "../services/contactService";
import { successResponse } from "../models/responseModel";


export const contactController = {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
            const result = await contactService.create(req.body);
      res.status(201).json(successResponse("Contact created successfully.", result));
    } catch (error) { next(error); }
  },
  async list(req: Request, res: Response, next: NextFunction) {
    try {
       const result = await contactService.list();
      res.json(successResponse("Contacts retrieved successfully.", result));
    } catch (error) { next(error); }
  },
  async get(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await contactService.get(req.params.id as string);
      res.json(successResponse("Contact retrieved successfully.", result));
    } catch (error) { next(error); }
  },
  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await contactService.update(req.params.id as string, req.body);
      res.json(successResponse("Contact updated successfully.", result));
    } catch (error) { next(error); }
  },
  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      await contactService.remove(req.params.id as string);
      res.json(successResponse("Contact deleted successfully."));
    } catch (error) { next(error); }
  },
};