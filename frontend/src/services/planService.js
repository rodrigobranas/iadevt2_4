const API_BASE_URL = 'http://localhost:3001/api';

class PlanService {
  constructor() {
    this.cache = null;
    this.cacheTime = null;
    this.cacheDuration = 5 * 60 * 1000; // 5 minutes cache
  }

  buildQueryString(filters) {
    const params = new URLSearchParams();
    
    if (filters?.maxBudget !== undefined) {
      params.append('maxBudget', filters.maxBudget);
    }
    
    if (filters?.segment) {
      params.append('segment', filters.segment);
    }
    
    const queryString = params.toString();
    return queryString ? `?${queryString}` : '';
  }

  async fetchPlans(filters = {}) {
    try {
      // Check cache for initial fetch without filters
      if (!filters.maxBudget && !filters.segment && this.cache && this.cacheTime) {
        const now = Date.now();
        if (now - this.cacheTime < this.cacheDuration) {
          return { success: true, data: this.cache };
        }
      }

      const queryString = this.buildQueryString(filters);
      const url = `${API_BASE_URL}/plans${queryString}`;

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Cache the unfiltered response
      if (!filters.maxBudget && !filters.segment) {
        this.cache = data;
        this.cacheTime = Date.now();
      }

      return { success: true, data };
    } catch (error) {
      if (error.name === 'AbortError') {
        return { 
          success: false, 
          error: 'Request timeout. Please check your connection and try again.' 
        };
      }
      
      if (error.message === 'Failed to fetch') {
        return { 
          success: false, 
          error: 'Unable to connect to the server. Please ensure the backend is running.' 
        };
      }

      return { 
        success: false, 
        error: error.message || 'An unexpected error occurred.' 
      };
    }
  }

  async getPlanById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/plans/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return { 
        success: false, 
        error: error.message || 'Failed to fetch plan details.' 
      };
    }
  }

  clearCache() {
    this.cache = null;
    this.cacheTime = null;
  }
}

export default new PlanService();