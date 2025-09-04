import { Plan } from '../types/plan.types';
import { PLANS_DATA } from '../data/plans.data';

export class PlanRepository {
  private plans: Plan[] = PLANS_DATA;

  async findAll(): Promise<Plan[]> {
    return Promise.resolve([...this.plans]);
  }

  async findById(id: string): Promise<Plan | undefined> {
    const plan = this.plans.find(p => p.id === id);
    return Promise.resolve(plan ? { ...plan } : undefined);
  }

  async findByTool(tool: string): Promise<Plan[]> {
    const filteredPlans = this.plans.filter(p => p.tool === tool);
    return Promise.resolve([...filteredPlans]);
  }

  async getAvailableTools(): Promise<string[]> {
    const tools = [...new Set(this.plans.map(p => p.tool))];
    return Promise.resolve(tools);
  }
}

export default new PlanRepository();