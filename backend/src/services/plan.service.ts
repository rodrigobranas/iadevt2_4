import { Plan, PlanFilters, PlanResponse } from '../types/plan.types';
import planRepository from '../repositories/plan.repository';

export class PlanService {
  async getPlans(filters: PlanFilters): Promise<PlanResponse> {
    const allPlans = await planRepository.findAll();
    
    let filteredPlans = [...allPlans];
    
    // Apply budget filter
    if (filters.maxBudget !== undefined && filters.maxBudget >= 0) {
      const maxBudget = filters.maxBudget;
      filteredPlans = filteredPlans.filter(plan => plan.price <= maxBudget);
    }
    
    // Apply segment filter
    if (filters.segment) {
      filteredPlans = filteredPlans.filter(plan => plan.segment === filters.segment);
    }
    
    // Sort plans by price (ascending) for better UX
    filteredPlans.sort((a, b) => a.price - b.price);
    
    return {
      plans: filteredPlans,
      meta: {
        total: allPlans.length,
        filtered: filteredPlans.length,
        timestamp: new Date().toISOString()
      }
    };
  }

  async getPlanById(id: string): Promise<Plan | undefined> {
    if (!id || typeof id !== 'string') {
      throw new Error('Invalid plan ID');
    }
    
    const plan = await planRepository.findById(id);
    return plan;
  }

  async getAvailableTools(): Promise<{ tools: string[] }> {
    const tools = await planRepository.getAvailableTools();
    return { tools };
  }

  validateFilters(filters: PlanFilters): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    
    if (filters.maxBudget !== undefined) {
      if (typeof filters.maxBudget !== 'number' || filters.maxBudget < 0) {
        errors.push('maxBudget must be a positive number');
      }
      if (filters.maxBudget > 1000) {
        errors.push('maxBudget cannot exceed 1000');
      }
    }
    
    if (filters.segment !== undefined) {
      if (!['individual', 'enterprise'].includes(filters.segment)) {
        errors.push('segment must be either "individual" or "enterprise"');
      }
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
}

export default new PlanService();