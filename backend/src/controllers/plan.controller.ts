import { Request, Response } from 'express';
import planService from '../services/plan.service';
import { PlanFilters } from '../types/plan.types';

export class PlanController {
  async getPlans(req: Request, res: Response): Promise<void> {
    try {
      console.log('[PlanAPI] Request received:', {
        method: req.method,
        path: req.path,
        query: req.query,
        timestamp: new Date().toISOString()
      });

      const filters: PlanFilters = {};
      
      // Parse maxBudget
      if (req.query.maxBudget !== undefined) {
        const budgetValue = Number(req.query.maxBudget);
        if (!isNaN(budgetValue)) {
          filters.maxBudget = budgetValue;
        }
      }
      
      // Parse segment
      if (req.query.segment !== undefined) {
        filters.segment = req.query.segment as 'individual' | 'enterprise';
      }
      
      // Validate filters
      const validation = planService.validateFilters(filters);
      if (!validation.valid) {
        res.status(400).json({
          error: 'Invalid parameters',
          details: validation.errors
        });
        return;
      }
      
      const response = await planService.getPlans(filters);
      
      console.log('[PlanAPI] Response sent:', {
        plansCount: response.plans.length,
        filtered: response.meta.filtered,
        total: response.meta.total
      });
      
      res.status(200).json(response);
    } catch (error) {
      console.error('[PlanAPI] Error:', {
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
        request: { method: req.method, path: req.path, query: req.query }
      });
      
      res.status(500).json({
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'An unexpected error occurred'
      });
    }
  }

  async getPlanById(req: Request, res: Response): Promise<void> {
    try {
      console.log('[PlanAPI] Get plan by ID:', {
        id: req.params.id,
        timestamp: new Date().toISOString()
      });

      const { id } = req.params;
      
      if (!id) {
        res.status(400).json({
          error: 'Plan ID is required'
        });
        return;
      }
      
      const plan = await planService.getPlanById(id);
      
      if (!plan) {
        res.status(404).json({
          error: 'Plan not found',
          id
        });
        return;
      }
      
      res.status(200).json(plan);
    } catch (error) {
      console.error('[PlanAPI] Error:', {
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
        planId: req.params.id
      });
      
      res.status(500).json({
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'An unexpected error occurred'
      });
    }
  }

  async getTools(_req: Request, res: Response): Promise<void> {
    try {
      console.log('[PlanAPI] Get available tools:', {
        timestamp: new Date().toISOString()
      });

      const tools = await planService.getAvailableTools();
      
      res.status(200).json(tools);
    } catch (error) {
      console.error('[PlanAPI] Error:', {
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined
      });
      
      res.status(500).json({
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'An unexpected error occurred'
      });
    }
  }
}

export default new PlanController();