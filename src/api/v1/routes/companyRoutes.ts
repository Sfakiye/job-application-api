import { Router } from "express";
import { companyController } from "../controllers/companyController";
import { validate } from "../middleware/validateRequest";
import { createCompanySchema, updateCompanySchema } from "../validation/companyValidation";

const router = Router();
router.post("/", validate(createCompanySchema), companyController.create);
router.get("/", companyController.list);
router.get("/:id", companyController.get);
router.put("/:id", validate(updateCompanySchema), companyController.update);
router.delete("/:id", companyController.remove);
export default router;