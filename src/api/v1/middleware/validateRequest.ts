import { NextFunction, Request, Response } from "express";
import { ObjectSchema } from "joi";
import { ApiError } from "../models/responseModel";

export const validate = (schema: ObjectSchema) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      next(new ApiError(400, error.details.map((detail) => detail.message).join("; ")));
      return;
    }

    req.body = value;
    next();
  };