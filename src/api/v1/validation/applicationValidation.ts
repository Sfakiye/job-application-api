import Joi from "joi";

const stages = [
  "Not Applied", "Applied", "First Interview", "Second Interview",
  "Assessment", "Offer", "Rejected", "Withdrawn",
];

export const createApplicationSchema = Joi.object({
  companyId: Joi.string().required(),
  jobTitle: Joi.string().trim().min(2).max(150).required(),
  jobLocation: Joi.string().trim().max(150).optional(),
  jobPostingUrl: Joi.string().uri().optional(),
  description: Joi.string().max(5000).optional(),
  level: Joi.string().valid("Internship", "Entry", "Junior", "Mid", "Senior", "Lead").optional(),
  mode: Joi.string().valid("Onsite", "Hybrid", "Remote").optional(),
  stage: Joi.string().valid(...stages).default("Not Applied"),
  postingDate: Joi.date().iso().optional(),
  appliedDate: Joi.date().iso().optional(),
  notes: Joi.string().max(3000).optional(),
});

export const updateApplicationSchema = Joi.object({
  companyId: Joi.string(),
  jobTitle: Joi.string().trim().min(2).max(150),
  jobLocation: Joi.string().trim().max(150),
  jobPostingUrl: Joi.string().uri(),
  description: Joi.string().max(5000),
  level: Joi.string().valid("Internship", "Entry", "Junior", "Mid", "Senior", "Lead"),
  mode: Joi.string().valid("Onsite", "Hybrid", "Remote"),
  stage: Joi.string().valid(...stages),
  postingDate: Joi.date().iso(),
  appliedDate: Joi.date().iso(),
  notes: Joi.string().max(3000),
  isArchived: Joi.boolean(),
}).min(1);