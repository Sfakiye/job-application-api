import { Router } from "express";
import { applicationController } from "../controllers/applicationController";
import { validate } from "../middleware/validateRequest"
import { createApplicationSchema, updateApplicationSchema } from "../validation/applicationValidation"

const router = Router();
router.post("/", validate(createApplicationSchema), applicationController.create);
router.get("/", applicationController.list);
router.get("/:id", applicationController.get);
router.put("/:id", validate(updateApplicationSchema), applicationController.update);
router.delete("/:id", applicationController.remove);
export default router;