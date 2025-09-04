export interface Plan {
  id: string;
  name: string;
  tool: 'copilot' | 'cursor' | 'claude-code' | 'windsurf';
  price: number;
  currency: 'USD';
  billing: 'monthly';
  requests: number | 'unlimited';
  models: string[];
  privacy: string;
  segment: 'individual' | 'enterprise';
  features?: string[];
}

export interface PlanFilters {
  maxBudget?: number;
  segment?: 'individual' | 'enterprise';
}

export interface PlanResponse {
  plans: Plan[];
  meta: {
    total: number;
    filtered: number;
    timestamp: string;
  };
}

export enum ToolType {
  COPILOT = 'copilot',
  CURSOR = 'cursor',
  CLAUDE_CODE = 'claude-code',
  WINDSURF = 'windsurf'
}

export enum SegmentType {
  INDIVIDUAL = 'individual',
  ENTERPRISE = 'enterprise'
}