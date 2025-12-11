// Mock service for anomaly data

export const anomalyService = {
  // Get all components with health and priority issues
  getComponents: async () => {
    // In a real app, this would be an API call
    return Promise.resolve([
      { name: "Authentication Service", health: 95, P0: 0, P1: 0, P2: 1, P3: 2 },
      { name: "API Gateway", health: 78, P0: 0, P1: 1, P2: 2, P3: 1 },
      { name: "Database Service", health: 65, P0: 0, P1: 2, P2: 3, P3: 1 },
      { name: "Frontend App", health: 88, P0: 0, P1: 0, P2: 2, P3: 3 },
      { name: "Notification Service", health: 92, P0: 0, P1: 0, P2: 1, P3: 2 },
      { name: "Payment Processor", health: 45, P0: 1, P1: 2, P2: 3, P3: 2 },
      { name: "User Management", health: 85, P0: 0, P1: 0, P2: 2, P3: 4 },
      { name: "Analytics Engine", health: 72, P0: 0, P1: 1, P2: 2, P3: 3 },
    ]);
  },

  // Get categories by component
  getCategoriesByComponent: async (componentName) => {
    // In a real app, this would be an API call with the component name as a parameter
    return Promise.resolve([]);
  }
};