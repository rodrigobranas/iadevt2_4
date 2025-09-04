import { Router } from 'express';
import planController from '../controllers/plan.controller';

const router = Router();

// GET /api/plans - List all plans with optional filters
router.get('/', planController.getPlans.bind(planController));

// GET /api/plans/tools - Get available tools
router.get('/tools', planController.getTools.bind(planController));

// GET /api/plans/:id - Get a specific plan by ID
router.get('/:id', planController.getPlanById.bind(planController));

export default router;