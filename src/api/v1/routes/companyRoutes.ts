import { Router } from "express";
import { companyController } from "../controllers/companyController";
import { validate } from "../middleware/validateRequest";
import { createCompanySchema, updateCompanySchema } from "../validation/companyValidation";

const router = Router();

/**
 * @openapi
 * /companies:
 *   post:
 *     summary: Create a company
 *     tags: [Companies]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *                 example: Shopify
 *     responses:
 *       201:
 *         description: Company created
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/", validate(createCompanySchema), companyController.create);

router.get("/", companyController.list);

/**
 * @openapi
 * /companies/{id}:
 *   get:
 *     summary: Get a company by ID
 *     tags: [Companies]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: The company
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Company'
 *       404:
 *         description: Company not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get("/:id", companyController.get);

router.put("/:id", validate(updateCompanySchema), companyController.update);

router.delete("/:id", companyController.remove);

export default router;