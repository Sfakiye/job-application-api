import { Router } from "express";
import { contactController } from "../controllers/contactController";
import { validate } from "../middleware/validateRequest";
import { createContactSchema, updateContactSchema } from "../validation/contactValidation";

const router = Router();

router.post("/", validate(createContactSchema), contactController.create);
router.get("/", contactController.list);
router.get("/:id", contactController.get);
router.put("/:id", validate(updateContactSchema), contactController.update);
router.delete("/:id", contactController.remove);

export default router;