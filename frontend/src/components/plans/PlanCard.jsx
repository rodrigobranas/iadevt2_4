import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

const PlanCard = ({ plan }) => {
  const formatRequests = (requests) => {
    if (requests === 'unlimited') return 'Unlimited';
    return `${requests.toLocaleString()} requests`;
  };

  const getToolIcon = (tool) => {
    const icons = {
      'copilot': '🚁',
      'cursor': '🖱️',
      'claude-code': '🤖',
      'windsurf': '🏄'
    };
    return icons[tool] || '💻';
  };

  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <span className="text-2xl">{getToolIcon(plan.tool)}</span>
              {plan.name}
            </CardTitle>
            <CardDescription className="mt-1">
              {plan.segment === 'enterprise' ? 'Enterprise' : 'Individual'}
            </CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              ${plan.price}
            </div>
            <div className="text-xs text-gray-500">per month</div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
            Monthly Requests
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {formatRequests(plan.requests)}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
            AI Models
          </h4>
          <div className="flex flex-wrap gap-1 mt-1">
            {plan.models.map((model, index) => (
              <span 
                key={index}
                className="inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 rounded-md"
              >
                {model}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
            Privacy Policy
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {plan.privacy}
          </p>
        </div>

        {plan.features && plan.features.length > 0 && (
          <div>
            <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Key Features
            </h4>
            <ul className="space-y-1">
              {plan.features.slice(0, 3).map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <svg 
                    className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M5 13l4 4L19 7" 
                    />
                  </svg>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PlanCard;