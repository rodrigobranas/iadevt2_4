import React from 'react';
import { Slider } from '../ui/slider';

const BudgetSlider = ({ value = 50, onChange, min = 0, max = 200, step = 10 }) => {
  const handleValueChange = (newValue) => {
    // Slider returns an array, we want the first value
    onChange(newValue[0]);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label 
          htmlFor="budget-slider" 
          className="text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          Maximum Budget
        </label>
        <div className="flex items-center gap-1">
          <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            ${value}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            /month
          </span>
        </div>
      </div>
      
      <div className="relative">
        <Slider
          id="budget-slider"
          value={[value]}
          onValueChange={handleValueChange}
          min={min}
          max={max}
          step={step}
          className="w-full"
          aria-label="Budget slider"
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
        />
        
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            ${min}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            ${max}
          </span>
        </div>
      </div>
      
      <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
        Showing plans up to ${value}/month
      </p>
    </div>
  );
};

export default BudgetSlider;