import React from 'react';
import PlanCard from './PlanCard';

const PlanTable = ({ plans, loading }) => {
  const formatRequests = (requests) => {
    if (requests === 'unlimited') return 'Unlimited';
    return `${requests.toLocaleString()}`;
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading plans...</p>
        </div>
      </div>
    );
  }

  if (!plans || plans.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <svg 
            className="w-16 h-16 text-gray-400 mx-auto mb-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
            />
          </svg>
          <p className="text-gray-600 dark:text-gray-400">
            No plans found matching your criteria
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            Try adjusting your filters
          </p>
        </div>
      </div>
    );
  }

  // Mobile view - Cards
  const mobileView = (
    <div className="block sm:hidden space-y-4">
      {plans.map((plan) => (
        <PlanCard key={plan.id} plan={plan} />
      ))}
    </div>
  );

  // Desktop view - Table
  const desktopView = (
    <div className="hidden sm:block overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="text-left p-4 font-semibold text-gray-900 dark:text-gray-100">
              Tool / Plan
            </th>
            <th className="text-center p-4 font-semibold text-gray-900 dark:text-gray-100">
              Price
            </th>
            <th className="text-center p-4 font-semibold text-gray-900 dark:text-gray-100">
              Requests
            </th>
            <th className="text-left p-4 font-semibold text-gray-900 dark:text-gray-100">
              AI Models
            </th>
            <th className="text-left p-4 font-semibold text-gray-900 dark:text-gray-100">
              Privacy
            </th>
            <th className="text-center p-4 font-semibold text-gray-900 dark:text-gray-100">
              Type
            </th>
          </tr>
        </thead>
        <tbody>
          {plans.map((plan, index) => (
            <tr 
              key={plan.id}
              className={`
                border-b border-gray-200 dark:border-gray-700 
                hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors
                ${index % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-800/50'}
              `}
            >
              <td className="p-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{getToolIcon(plan.tool)}</span>
                  <div>
                    <div className="font-medium text-gray-900 dark:text-gray-100">
                      {plan.name}
                    </div>
                    {plan.features && plan.features.length > 0 && (
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {plan.features.slice(0, 2).join(' • ')}
                      </div>
                    )}
                  </div>
                </div>
              </td>
              <td className="p-4 text-center">
                <div className="font-bold text-lg text-blue-600 dark:text-blue-400">
                  ${plan.price}
                </div>
                <div className="text-xs text-gray-500">per month</div>
              </td>
              <td className="p-4 text-center">
                <span className="text-gray-700 dark:text-gray-300">
                  {formatRequests(plan.requests)}
                </span>
              </td>
              <td className="p-4">
                <div className="flex flex-wrap gap-1">
                  {plan.models.map((model, idx) => (
                    <span 
                      key={idx}
                      className="inline-block px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded-md text-gray-700 dark:text-gray-300"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </td>
              <td className="p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xs">
                  {plan.privacy}
                </p>
              </td>
              <td className="p-4 text-center">
                <span className={`
                  inline-block px-3 py-1 text-xs font-medium rounded-full
                  ${plan.segment === 'enterprise' 
                    ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' 
                    : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                  }
                `}>
                  {plan.segment === 'enterprise' ? 'Enterprise' : 'Individual'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <>
      {mobileView}
      {desktopView}
    </>
  );
};

export default PlanTable;