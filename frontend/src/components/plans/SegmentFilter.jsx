import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';

const SegmentFilter = ({ value = 'individual', onChange }) => {
  const handleValueChange = (newValue) => {
    onChange(newValue);
  };

  return (
    <div className="w-full">
      <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 block">
        Plan Type
      </label>
      
      <Tabs value={value} onValueChange={handleValueChange} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger 
            value="individual"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            aria-label="Individual plans"
          >
            <svg 
              className="w-4 h-4 mr-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
              />
            </svg>
            Individual
          </TabsTrigger>
          
          <TabsTrigger 
            value="enterprise"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
            aria-label="Enterprise plans"
          >
            <svg 
              className="w-4 h-4 mr-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" 
              />
            </svg>
            Enterprise
          </TabsTrigger>
        </TabsList>
      </Tabs>
      
      <p className="text-xs text-gray-600 dark:text-gray-400 mt-3 text-center">
        {value === 'individual' 
          ? 'Perfect for individual developers and freelancers'
          : 'Designed for teams and organizations'
        }
      </p>
    </div>
  );
};

export default SegmentFilter;