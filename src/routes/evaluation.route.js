import { Router } from "express";
import { getAllEvaluations, createEvaluation } from "../controllers/evaluation.controller.js";


const router = Router();

/**
 * @openapi
 * /api/getEvaluations:
 *   get:
 *     tags: [Evaluations]
 *     summary: Get all evaluations
 *     responses:
 *       200:
 *         description: List of evaluations
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   firstname:
 *                     type: string
 *                     example: John
 *                   lastname:
 *                     type: string
 *                     example: Doe
 *                   departement:
 *                     type: string
 *                     example: IT
 *                   yearsInCompany:
 *                     type: integer
 *                     example: 3
 *                   scores:
 *                     type: number
 *                     example: 85.5
 *       500:
 *         description: Error retrieving evaluations
 */

router.get("/getEvaluations", getAllEvaluations);

/**
 * @openapi
 * /api/createEvaluation:
 *   post:
 *     tags: [Evaluations]
 *     summary: Create a new evaluation
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [firstname, lastname, departement, yearsInCompany, scores]
 *             properties:
 *               firstname:
 *                 type: string
 *                 example: Jane
 *               lastname:
 *                 type: string
 *                 example: Smith
 *               departement:
 *                 type: string
 *                 example: Finance
 *               yearsInCompany:
 *                 type: integer
 *                 example: 5
 *               scores:
 *                 type: number
 *                 example: 92.3
 *     responses:
 *       201:
 *         description: Evaluation created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 2
 *                 firstname:
 *                   type: string
 *                   example: Jane
 *                 lastname:
 *                   type: string
 *                   example: Smith
 *                 departement:
 *                   type: string
 *                   example: Finance
 *                 yearsInCompany:
 *                   type: integer
 *                   example: 5
 *                 scores:
 *                   type: number
 *                   example: 92.3
 *       500:
 *         description: Error creating evaluation
 */
router.post("/createEvaluation", createEvaluation);

export default router;