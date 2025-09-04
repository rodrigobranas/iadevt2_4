import { useState, useEffect, useCallback, useMemo } from 'react';
import planService from '../services/planService';

const usePlans = () => {
  const [allPlans, setAllPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    budget: 50,
    segment: 'individual'
  });

  // Fetch plans from API
  const fetchPlans = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    const result = await planService.fetchPlans();
    
    if (result.success) {
      setAllPlans(result.data.plans || []);
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  }, []);

  // Filter plans based on current filters
  const filteredPlans = useMemo(() => {
    let filtered = [...allPlans];

    // Apply budget filter
    if (filters.budget !== undefined && filters.budget >= 0) {
      filtered = filtered.filter(plan => plan.price <= filters.budget);
    }

    // Apply segment filter
    if (filters.segment) {
      filtered = filtered.filter(plan => plan.segment === filters.segment);
    }

    // Sort by price
    filtered.sort((a, b) => a.price - b.price);

    return filtered;
  }, [allPlans, filters.budget, filters.segment]);

  // Update budget filter
  const updateBudget = useCallback((newBudget) => {
    setFilters(prev => ({
      ...prev,
      budget: newBudget
    }));
  }, []);

  // Update segment filter
  const updateSegment = useCallback((newSegment) => {
    setFilters(prev => ({
      ...prev,
      segment: newSegment
    }));
  }, []);

  // Reset filters to default
  const resetFilters = useCallback(() => {
    setFilters({
      budget: 50,
      segment: 'individual'
    });
  }, []);

  // Load plans on mount
  useEffect(() => {
    fetchPlans();
  }, [fetchPlans]);

  // Retry function for error cases
  const retry = useCallback(() => {
    planService.clearCache();
    fetchPlans();
  }, [fetchPlans]);

  return {
    plans: filteredPlans,
    allPlans,
    loading,
    error,
    filters,
    updateBudget,
    updateSegment,
    resetFilters,
    retry,
    totalCount: allPlans.length,
    filteredCount: filteredPlans.length
  };
};

export default usePlans;