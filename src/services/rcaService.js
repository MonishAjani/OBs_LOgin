// Mock service for RCA data

export const rcaService = {
  // Get all RCAs
  getRcas: async () => {
    // In a real app, this would be an API call
    return Promise.resolve([
      {
        id: 1,
        timestamp: new Date().toISOString(),
        component: "Authentication Service",
        category: "Authentication Failure",
        priority: "P1",
        log_count: 12,
        score: 85,
        severity: "High",
        status: "Open",
        title: "Multiple authentication failures detected",
        description: "Multiple authentication failures detected in short time period",
        rootCause: "Possible brute force attack or credential stuffing attempt",
        recommendedSolution: ["Implement rate limiting", "Enable multi-factor authentication", "Review security logs"],
        estimatedResolutionTime: "4-8 hours",
        requiredSkills: ["Security", "Authentication Systems"],
        affectedLogs: [],
        actionItems: []
      },
      {
        id: 2,
        timestamp: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        component: "Database Service",
        category: "Connection Failure",
        priority: "P0",
        log_count: 25,
        score: 95,
        severity: "Critical",
        status: "In Progress",
        title: "Database connection failures during peak load",
        description: "Database connection failures occurring during peak load periods",
        rootCause: "Connection pool exhaustion due to inefficient query patterns",
        recommendedSolution: ["Optimize database queries", "Increase connection pool size", "Implement query caching"],
        estimatedResolutionTime: "2-4 hours",
        requiredSkills: ["Database Administration", "SQL Optimization"],
        affectedLogs: [],
        actionItems: []
      },
      {
        id: 3,
        timestamp: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
        component: "API Gateway",
        category: "Timeout",
        priority: "P2",
        log_count: 8,
        score: 65,
        severity: "Medium",
        status: "Open",
        title: "API timeouts for payment processing",
        description: "External API calls to payment processor timing out after 30 seconds",
        rootCause: "Third-party payment service experiencing degraded performance",
        recommendedSolution: ["Implement circuit breaker pattern", "Add retry logic with exponential backoff", "Contact payment provider support"],
        estimatedResolutionTime: "8-12 hours",
        requiredSkills: ["API Integration", "Resilience Patterns"],
        affectedLogs: [],
        actionItems: []
      },
      {
        id: 4,
        timestamp: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
        component: "Frontend App",
        category: "Performance",
        priority: "P3",
        log_count: 5,
        score: 45,
        severity: "Low",
        status: "Completed",
        title: "Slow page load times on product listing",
        description: "Product listing page taking >3 seconds to load on mobile devices",
        rootCause: "Large unoptimized images and excessive DOM elements",
        recommendedSolution: ["Optimize and compress images", "Implement lazy loading", "Reduce DOM complexity"],
        estimatedResolutionTime: "4-6 hours",
        requiredSkills: ["Frontend Optimization", "Web Performance"],
        affectedLogs: [],
        actionItems: []
      },
      {
        id: 5,
        timestamp: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
        component: "Notification Service",
        category: "Message Delivery",
        priority: "P2",
        log_count: 15,
        score: 70,
        severity: "Medium",
        status: "In Progress",
        title: "Push notifications not being delivered to iOS devices",
        description: "Push notifications failing to deliver to iOS devices while Android delivery is normal",
        rootCause: "Expired APNS certificate for iOS push notifications",
        recommendedSolution: ["Renew APNS certificate", "Implement certificate expiration monitoring", "Add automated renewal process"],
        estimatedResolutionTime: "2-3 hours",
        requiredSkills: ["iOS Development", "Push Notification Systems"],
        affectedLogs: [],
        actionItems: []
      },
      {
        id: 6,
        timestamp: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
        component: "Payment Processor",
        category: "Transaction Failure",
        priority: "P0",
        log_count: 32,
        score: 98,
        severity: "Critical",
        status: "Completed",
        title: "Credit card transactions failing with error code 4022",
        description: "All credit card transactions failing with processor error code 4022",
        rootCause: "API key rotation not properly implemented in latest deployment",
        recommendedSolution: ["Rollback to previous version", "Update API keys in configuration", "Add key rotation monitoring"],
        estimatedResolutionTime: "1-2 hours",
        requiredSkills: ["Payment Systems", "DevOps"],
        affectedLogs: [],
        actionItems: []
      },
      {
        id: 7,
        timestamp: new Date(Date.now() - 345600000).toISOString(), // 4 days ago
        component: "User Management",
        category: "Data Integrity",
        priority: "P1",
        log_count: 7,
        score: 80,
        severity: "High",
        status: "Open",
        title: "User profile updates not persisting to database",
        description: "User profile updates appear successful but changes not saved to database",
        rootCause: "Race condition in profile update transaction handling",
        recommendedSolution: ["Implement proper transaction locking", "Add data consistency checks", "Update ORM configuration"],
        estimatedResolutionTime: "6-8 hours",
        requiredSkills: ["Database Design", "Concurrency Control"],
        affectedLogs: [],
        actionItems: []
      },
      {
        id: 8,
        timestamp: new Date(Date.now() - 432000000).toISOString(), // 5 days ago
        component: "Analytics Engine",
        category: "Data Processing",
        priority: "P2",
        log_count: 10,
        score: 60,
        severity: "Medium",
        status: "In Progress",
        title: "Analytics reports showing incomplete data",
        description: "Daily analytics reports missing approximately 15% of expected data points",
        rootCause: "ETL job timing out before processing all data sources",
        recommendedSolution: ["Optimize ETL pipeline", "Increase job timeout threshold", "Implement parallel processing"],
        estimatedResolutionTime: "8-10 hours",
        requiredSkills: ["Data Engineering", "ETL Processes"],
        affectedLogs: [],
        actionItems: []
      },
      {
        id: 9,
        timestamp: new Date(Date.now() - 518400000).toISOString(), // 6 days ago
        component: "Cache Service",
        category: "Memory Usage",
        priority: "P1",
        log_count: 18,
        score: 85,
        severity: "High",
        status: "Completed",
        title: "Redis cache memory usage spiking to 95%",
        description: "Redis cache memory usage spiking to 95% during peak hours causing evictions",
        rootCause: "Missing TTL on cache entries for session data",
        recommendedSolution: ["Add TTL to all session cache entries", "Implement memory usage monitoring", "Configure proper maxmemory policy"],
        estimatedResolutionTime: "3-4 hours",
        requiredSkills: ["Redis", "Caching Strategies"],
        affectedLogs: [],
        actionItems: []
      },
      {
        id: 10,
        timestamp: new Date(Date.now() - 604800000).toISOString(), // 7 days ago
        component: "Search Service",
        category: "Query Performance",
        priority: "P3",
        log_count: 6,
        score: 40,
        severity: "Low",
        status: "Open",
        title: "Search queries with wildcards taking >2s to complete",
        description: "Search queries containing wildcard characters taking more than 2 seconds to return results",
        rootCause: "Missing index for wildcard search patterns",
        recommendedSolution: ["Add trigram index for text fields", "Implement query result caching", "Optimize search algorithm"],
        estimatedResolutionTime: "5-7 hours",
        requiredSkills: ["Search Optimization", "Database Indexing"],
        affectedLogs: [],
        actionItems: []
      }
    ]);
  }
};