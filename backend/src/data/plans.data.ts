import { Plan, ToolType, SegmentType } from '../types/plan.types';

export const PLANS_DATA: Plan[] = [
  // GitHub Copilot Plans
  {
    id: 'github-copilot-free',
    name: 'GitHub Copilot Free',
    tool: ToolType.COPILOT,
    price: 0,
    currency: 'USD',
    billing: 'monthly',
    requests: 2000,
    models: ['Limited models'],
    privacy: 'Standard data handling',
    segment: SegmentType.INDIVIDUAL,
    features: ['2000 completions per month', '50 chat requests per month', 'Limited model access']
  },
  {
    id: 'github-copilot-pro',
    name: 'GitHub Copilot Pro',
    tool: ToolType.COPILOT,
    price: 10,
    currency: 'USD',
    billing: 'monthly',
    requests: 'unlimited',
    models: ['GPT-4', 'Premium models'],
    privacy: 'Code snippets sent to GitHub',
    segment: SegmentType.INDIVIDUAL,
    features: ['Unlimited completions', 'Unlimited chat requests', 'Access to coding agent', 'IDE integration', 'Premium model access']
  },
  {
    id: 'github-copilot-pro-plus',
    name: 'GitHub Copilot Pro+',
    tool: ToolType.COPILOT,
    price: 39,
    currency: 'USD',
    billing: 'monthly',
    requests: 'unlimited',
    models: ['All Copilot Chat models', 'GPT-4', 'Premium models'],
    privacy: 'Enhanced privacy controls',
    segment: SegmentType.INDIVIDUAL,
    features: ['All Pro features', 'Higher premium request allowance', 'Full access to all models', 'Priority support']
  },
  {
    id: 'github-copilot-business',
    name: 'GitHub Copilot Business',
    tool: ToolType.COPILOT,
    price: 19,
    currency: 'USD',
    billing: 'monthly',
    requests: 'unlimited',
    models: ['GPT-4', 'Higher-tier models'],
    privacy: 'Enterprise-grade security and IP indemnity',
    segment: SegmentType.ENTERPRISE,
    features: ['All Pro features', 'Centralized management', 'Policy management', 'IP indemnity', 'Organization controls']
  },
  {
    id: 'github-copilot-enterprise',
    name: 'GitHub Copilot Enterprise',
    tool: ToolType.COPILOT,
    price: 39,
    currency: 'USD',
    billing: 'monthly',
    requests: 'unlimited',
    models: ['All models', 'Custom private models'],
    privacy: 'Custom model deployment, codebase indexing',
    segment: SegmentType.ENTERPRISE,
    features: ['All Business features', 'Codebase understanding', 'Custom model deployment', 'GitHub.com integration', 'Advanced policy management']
  },

  // Cursor Plans
  {
    id: 'cursor-hobby',
    name: 'Cursor Hobby',
    tool: ToolType.CURSOR,
    price: 0,
    currency: 'USD',
    billing: 'monthly',
    requests: 50,
    models: ['Basic models'],
    privacy: 'Local-first, no data stored',
    segment: SegmentType.INDIVIDUAL,
    features: ['Basic code completion', '50 requests per month', 'Limited model access']
  },
  {
    id: 'cursor-pro',
    name: 'Cursor Pro',
    tool: ToolType.CURSOR,
    price: 20,
    currency: 'USD',
    billing: 'monthly',
    requests: 500,
    models: ['GPT-4.1', 'Claude Opus 4', 'Gemini 2.5 Pro'],
    privacy: 'Local-first, optional cloud sync',
    segment: SegmentType.INDIVIDUAL,
    features: ['500 fast requests/month', 'Unlimited slow requests', 'All premium models', 'Codebase answers', 'Apply AI edits']
  },
  {
    id: 'cursor-business',
    name: 'Cursor Business',
    tool: ToolType.CURSOR,
    price: 40,
    currency: 'USD',
    billing: 'monthly',
    requests: 500,
    models: ['All premium models'],
    privacy: 'Enterprise security, zero data retention',
    segment: SegmentType.ENTERPRISE,
    features: ['All Pro features', '500 fast requests per user', 'Admin dashboard', 'Centralized billing', 'Team analytics', 'Role-based access']
  },

  // Claude Code Plans
  {
    id: 'claude-code-free',
    name: 'Claude Code Free',
    tool: ToolType.CLAUDE_CODE,
    price: 0,
    currency: 'USD',
    billing: 'monthly',
    requests: 20,
    models: ['Claude 4 Sonnet'],
    privacy: 'Standard data handling',
    segment: SegmentType.INDIVIDUAL,
    features: ['Basic Claude Code capabilities', '~20 requests daily', 'Web, iOS, Android, desktop access', 'Text, image, document analysis']
  },
  {
    id: 'claude-code-pro',
    name: 'Claude Code Pro',
    tool: ToolType.CLAUDE_CODE,
    price: 20,
    currency: 'USD',
    billing: 'monthly',
    requests: 45,
    models: ['Claude 4 Sonnet', 'Claude 4 Opus'],
    privacy: 'No training on your data',
    segment: SegmentType.INDIVIDUAL,
    features: ['5x higher usage limits', 'All Claude models', 'Projects and Artifacts', 'Terminal access', 'Early access to new features', 'Google Workspace integration']
  },
  {
    id: 'claude-code-max',
    name: 'Claude Code Max',
    tool: ToolType.CLAUDE_CODE,
    price: 100,
    currency: 'USD',
    billing: 'monthly',
    requests: 225,
    models: ['All Claude models', 'Full Opus access'],
    privacy: 'Enhanced privacy controls',
    segment: SegmentType.INDIVIDUAL,
    features: ['5x Pro usage limits', 'Priority access', 'Early features', 'All models fully enabled']
  },
  {
    id: 'claude-code-team',
    name: 'Claude Code Team',
    tool: ToolType.CLAUDE_CODE,
    price: 30,
    currency: 'USD',
    billing: 'monthly',
    requests: 'unlimited',
    models: ['All Claude models'],
    privacy: 'Team collaboration controls',
    segment: SegmentType.ENTERPRISE,
    features: ['All Pro features', 'Central admin', 'Collaboration tools', 'Role-based access', 'Minimum 5 users']
  },

  // Windsurf Plans  
  {
    id: 'windsurf-free',
    name: 'Windsurf Free',
    tool: ToolType.WINDSURF,
    price: 0,
    currency: 'USD',
    billing: 'monthly',
    requests: 25,
    models: ['OpenAI', 'Claude', 'Gemini', 'SWE-1'],
    privacy: 'Optional zero data retention',
    segment: SegmentType.INDIVIDUAL,
    features: ['2-week Pro trial', '25 prompt credits/month', 'Unlimited SWE-1 slow completions', '1 App Deploy/day', 'All premium models']
  },
  {
    id: 'windsurf-pro',
    name: 'Windsurf Pro',
    tool: ToolType.WINDSURF,
    price: 15,
    currency: 'USD',
    billing: 'monthly',
    requests: 500,
    models: ['All premium models', 'SWE-1 at 0 credits'],
    privacy: 'Enhanced privacy controls',
    segment: SegmentType.INDIVIDUAL,
    features: ['500 prompt credits/month', 'SWE-1 at 0 credits', '5 App Deploys/day', 'Git integration', 'Frontend/backend templates', 'Add-on credits available']
  },
  {
    id: 'windsurf-teams',
    name: 'Windsurf Teams',
    tool: ToolType.WINDSURF,
    price: 30,
    currency: 'USD',
    billing: 'monthly',
    requests: 500,
    models: ['All premium models'],
    privacy: 'Automated zero data retention, SSO available',
    segment: SegmentType.ENTERPRISE,
    features: ['All Pro features', 'Windsurf Reviews', 'Admin dashboard', 'Centralized billing', 'Priority support', 'SSO (+$10/user/mo)']
  },
  {
    id: 'windsurf-enterprise',
    name: 'Windsurf Enterprise',
    tool: ToolType.WINDSURF,
    price: 60,
    currency: 'USD',
    billing: 'monthly',
    requests: 1000,
    models: ['All premium models', 'Custom models'],
    privacy: 'Enterprise-grade, hybrid/on-prem deployments',
    segment: SegmentType.ENTERPRISE,
    features: ['All Teams features', 'RBAC', 'Enhanced SSO', 'Volume discounts (200+ users)', 'Dedicated account manager', 'Custom deployments']
  }
];