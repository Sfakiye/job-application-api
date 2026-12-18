import Joi from "joi";

export const createContactSchema = Joi.object({
  companyId: Joi.string().required(),

  name: Joi.string()
    .trim()
    .min(2)
    .max(100)
    .required(),

  email: Joi.string()
    .email()
    .required(),

  phone: Joi.string()
    .trim()
    .optional(),

  role: Joi.string()
    .trim()
    .min(2)
    .max(100)
    .required(),
});

export const updateContactSchema = Joi.object({
  companyId: Joi.string(),

  name: Joi.string()
    .trim()
    .min(2)
    .max(100),

  email: Joi.string()
    .email(),

  phone: Joi.string()
    .trim()
    .allow(""),

  role: Joi.string()
    .trim()
    .min(2)
    .max(100),
}).min(1);