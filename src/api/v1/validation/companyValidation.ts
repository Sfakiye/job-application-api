import Joi from "joi";

export const createCompanySchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  industry: Joi.string().trim().max(100).optional(),
  website: Joi.string().uri().optional(),
  location: Joi.string().trim().max(150).optional(),
});

export const updateCompanySchema = Joi.object({
  name: Joi.string().trim().min(2).max(120),
  industry: Joi.string().trim().max(100),
  website: Joi.string().uri(),
  location: Joi.string().trim().max(150),
}).min(1);