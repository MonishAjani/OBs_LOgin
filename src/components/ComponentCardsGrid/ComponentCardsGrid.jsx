import { useState, useEffect } from "react";
import { anomalyService } from "../../services/anomalyService";

// Helper function to format timestamp as relative time
const formatRelativeTime = (timestamp) => {
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffDay > 30) {
    return date.toLocaleDateString();
  } else if (diffDay > 1) {
    return `${diffDay} days ago`;
  } else if (diffDay === 1) {
    return "Yesterday";
  } else if (diffHour >= 1) {
    return `${diffHour} hour${diffHour > 1 ? 's' : ''} ago`;
  } else if (diffMin >= 1) {
    return `${diffMin} minute${diffMin > 1 ? 's' : ''} ago`;
  } else {
    return "Just now";
  }
};

export default function ComponentCardsGrid() {
  const [components, setComponents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedComponent, setExpandedComponent] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [expandedRows, setExpandedRows] = useState([]);

  useEffect(() => {
    const fetchComponents = async () => {
      try {
        setLoading(true);
        const data = await anomalyService.getComponents();
        setComponents(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching components:", err);
        setError("Failed to load components. Please try again later.");
        
        // Fallback to static data
        setComponents([
          { name: "Authentication Service", health: 95, P0: 0, P1: 0, P2: 1, P3: 2 },
          { name: "API Gateway", health: 78, P0: 0, P1: 1, P2: 2, P3: 1 },
          { name: "Database Service", health: 65, P0: 0, P1: 2, P2: 3, P3: 1 },
          { name: "Frontend App", health: 88, P0: 0, P1: 0, P2: 2, P3: 3 },
          { name: "Notification Service", health: 92, P0: 0, P1: 0, P2: 1, P3: 2 },
          { name: "Payment Processor", health: 45, P0: 1, P1: 2, P2: 3, P3: 2 },
          { name: "User Management", health: 85, P0: 0, P1: 0, P2: 2, P3: 4 },
          { name: "Analytics Engine", health: 72, P0: 0, P1: 1, P2: 2, P3: 3 },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchComponents();
  }, []);

  // Function to handle component card click
  const handleComponentClick = async (component) => {
    try {
      // If clicking the same component again, collapse it
      if (expandedComponent === component.name) {
        setExpandedComponent(null);
        setCategoryData([]);
        return;
      }

      // Set the expanded component and show loading state
      setExpandedComponent(component.name);
      setLoadingCategories(true);
      
      // Fetch categories for this component
      const data = await anomalyService.getCategoriesByComponent(component.name);
      
      // If no data, use dummy data
      if (!data || data.length === 0) {
        setCategoryData([
          { 
            id: `${component.name}-auth-failure`,
            category: "Authentication Failure", 
            priority: "P0", 
            count: 2, 
            first_seen: new Date().toISOString(), 
            last_seen: new Date().toISOString(),
            message: "Multiple authentication failures detected in short time period",
            reasoning: "Possible brute force attack or credential stuffing attempt",
            rcaId: 1001
          },
          { 
            id: `${component.name}-db-connection`,
            category: "Database Connection", 
            priority: "P1", 
            count: 3, 
            first_seen: new Date().toISOString(), 
            last_seen: new Date().toISOString(),
            message: "Database connection failures occurring during peak load",
            reasoning: "Connection pool exhaustion due to inefficient query patterns",
            rcaId: 1002
          },
          { 
            id: `${component.name}-api-timeout`,
            category: "API Timeout", 
            priority: "P2", 
            count: 5, 
            first_seen: new Date().toISOString(), 
            last_seen: new Date().toISOString(),
            message: "External API calls timing out after 30 seconds",
            reasoning: "Third-party service experiencing degraded performance",
            rcaId: 1003
          },
          { 
            id: `${component.name}-cache-miss`,
            category: "Cache Miss", 
            priority: "P3", 
            count: 8, 
            first_seen: new Date().toISOString(), 
            last_seen: new Date().toISOString(),
            message: "Cache hit ratio decreased from 85% to 65%",
            reasoning: "Cache invalidation happening too frequently due to configuration issue",
            rcaId: 1004
          }
        ]);
      } else {
        // Filter data for the selected component and transform it
        const componentData = data
          .filter(item => item.component === component.name)
          .map(item => {
            // Extract category from title (format: "Category in Component")
            const category = item.title.split(" in ")[0];
            
            // Convert severity back to priority
            const severityToPriority = {
              'Critical': 'P0',
              'High': 'P1', 
              'Medium': 'P2',
              'Low': 'P3'
            };
            const priority = severityToPriority[item.severity] || 'P2';
            
            return {
              id: item.id || `${component.name}-${category}-${Date.now()}`,
              category: category,
              priority: priority,
              count: item.count || 1,
              first_seen: item.first_seen,
              last_seen: item.last_seen,
              message: item.description || `Multiple occurrences of ${category} detected`,
              reasoning: item.rootCause || `Pattern of ${category} issues identified in ${component.name}`,
              rcaId: item.id || null
            };
          });
        
        // Sort data by last_seen timestamp (most recent first)
        const sortedData = [...componentData].sort((a, b) => {
          // Convert timestamps to Date objects for comparison
          const dateA = new Date(a.last_seen);
          const dateB = new Date(b.last_seen);
          // Sort in descending order (most recent first)
          return dateB - dateA;
        });
        
        setCategoryData(sortedData);
      }
    } catch (err) {
      console.error("Error fetching categories:", err);
      // Use dummy data on error that matches the component name
      setCategoryData([
        { 
          id: `${component.name}-auth-failure`,
          category: "Authentication Failure", 
          priority: "P0", 
          count: 2, 
          first_seen: new Date().toISOString(), 
          last_seen: new Date().toISOString(),
          message: "Multiple authentication failures detected in short time period",
          reasoning: "Possible brute force attack or credential stuffing attempt",
          rcaId: 1001
        },
        { 
          id: `${component.name}-db-connection`,
          category: "Database Connection", 
          priority: "P1", 
          count: 3, 
          first_seen: new Date().toISOString(), 
          last_seen: new Date().toISOString(),
          message: "Database connection failures occurring during peak load",
          reasoning: "Connection pool exhaustion due to inefficient query patterns",
          rcaId: 1002
        },
        { 
          id: `${component.name}-api-timeout`,
          category: "API Timeout", 
          priority: "P2", 
          count: 5, 
          first_seen: new Date().toISOString(), 
          last_seen: new Date().toISOString(),
          message: "External API calls timing out after 30 seconds",
          reasoning: "Third-party service experiencing degraded performance",
          rcaId: 1003
        },
        { 
          id: `${component.name}-cache-miss`,
          category: "Cache Miss", 
          priority: "P3", 
          count: 8, 
          first_seen: new Date().toISOString(), 
          last_seen: new Date().toISOString(),
          message: "Cache hit ratio decreased from 85% to 65%",
          reasoning: "Cache invalidation happening too frequently due to configuration issue",
          rcaId: 1004
        }
      ]);
      console.log("Using dummy data due to error:", err);
    } finally {
      setLoadingCategories(false);
    }
  };

  // Function to toggle row expansion
  const toggleRowExpansion = (categoryId) => {
    setExpandedRows(prev => {
      if (prev.includes(categoryId)) {
        return prev.filter(id => id !== categoryId);
      } else {
        return [...prev, categoryId];
      }
    });
  };

  const getHealthColor = (health) => {
    if (health >= 80) return "bg-green-100 border-green-300 text-green-800";
    if (health >= 60) return "bg-yellow-100 border-yellow-300 text-yellow-800";
    return "bg-red-100 border-red-300 text-red-800";
  };

  const getHealthStatus = (health) => {
    if (health >= 80) return "Healthy";
    if (health >= 60) return "Degraded";
    return "Critical";
  };

  const getTotalIssues = (component) => {
    return (component.P0 || 0) + (component.P1 || 0) + (component.P2 || 0) + (component.P3 || 0);
  };

  // Function to get priority badge color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "P0": return "bg-red-200 text-red-800";
      case "P1": return "bg-orange-200 text-orange-800";
      case "P2": return "bg-yellow-200 text-yellow-800";
      case "P3": return "bg-blue-200 text-blue-800";
      default: return "bg-gray-200 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="text-lg font-medium text-gray-500">Loading components...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="text-lg font-medium text-red-500">{error}</div>
      </div>
    );
  }

  // Sort components by health status: Critical first, then Degraded, then Healthy
  const sortedComponents = [...components].sort((a, b) => {
    // Get health status for each component
    const statusA = getHealthStatus(a.health);
    const statusB = getHealthStatus(b.health);
    
    // Define order of priority (lower number = higher priority)
    const priorityMap = {
      "Critical": 1,
      "Degraded": 2,
      "Healthy": 3
    };
    
    // Sort by priority
    return priorityMap[statusA] - priorityMap[statusB];
  });

  return (
    <div className="mt-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">System Components</h2>
        
        {/* Priority Legend */}
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-red-200 mr-1"></span>
            P0: Critical
          </span>
          <span className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-orange-200 mr-1"></span>
            P1: High
          </span>
          <span className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-yellow-200 mr-1"></span>
            P2: Medium
          </span>
          <span className="flex items-center">
            <span className="w-3 h-3 rounded-full bg-blue-200 mr-1"></span>
            P3: Low
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {sortedComponents.map((component, index) => (
          <div key={index} className="flex flex-col">
            {/* Component Card */}
            <div
              onClick={() => handleComponentClick(component)}
              className={`border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer ${getHealthColor(component.health)}`}
            >
              <div className="flex justify-between items-start">
                <h3 className="font-semibold text-lg truncate" title={component.name}>
                  {component.name}
                </h3>
                <div className="text-sm font-medium px-2 py-1 rounded-full bg-white bg-opacity-50">
                  {getHealthStatus(component.health)}
                </div>
              </div>
              
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                  <div
                    className="h-2.5 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
                    style={{ width: `${component.health}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs">
                  <span>Health: {component.health}%</span>
                  <span>Issues: {getTotalIssues(component)}</span>
                </div>
              </div>
              
              {/* Priority badges with labels */}
              <div className="mt-3">
                <div className="text-xs font-medium text-gray-500 mb-1">Priority Issues:</div>
                <div className="flex flex-wrap gap-2">
                  {component.P0 > 0 && (
                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-red-200 text-red-800" title="Critical Priority - Immediate action required">
                      P0 (Critical): {component.P0}
                    </span>
                  )}
                  {component.P1 > 0 && (
                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-orange-200 text-orange-800" title="High Priority - Urgent attention needed">
                      P1 (High): {component.P1}
                    </span>
                  )}
                  {component.P2 > 0 && (
                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-yellow-200 text-yellow-800" title="Medium Priority - Should be addressed soon">
                      P2 (Medium): {component.P2}
                    </span>
                  )}
                  {component.P3 > 0 && (
                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-blue-200 text-blue-800" title="Low Priority - Can be addressed later">
                      P3 (Low): {component.P3}
                    </span>
                  )}
                  {getTotalIssues(component) === 0 && (
                    <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-green-200 text-green-800">
                      No issues
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Categories Table (shown below all components when a component is expanded) */}
      {expandedComponent && (
        <div className="mt-6 bg-white border border-gray-200 rounded-lg p-6 shadow-md">
          <h3 className="font-semibold text-lg mb-4">Categories for {expandedComponent} <span className="text-sm font-normal text-gray-500">(sorted by most recent)</span></h3>
          
          {loadingCategories ? (
            <div className="text-center py-8">
              <div className="text-gray-500">Loading categories...</div>
            </div>
          ) : categoryData.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-gray-500">No categories found for this component</div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10">
                      {/* Expand/Collapse column */}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Category
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Priority
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Count
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      First Seen
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider bg-gray-100">
                      Last Seen <span className="text-xs normal-case font-normal">(sorting by this)</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {categoryData.map((category, idx) => (
                    <>
                      <tr key={`row-${category.id}`} className="hover:bg-gray-50">
                        <td className="px-2 py-4 whitespace-nowrap">
                          <button 
                            onClick={() => toggleRowExpansion(category.id)}
                            className="text-gray-500 hover:text-gray-700 focus:outline-none"
                          >
                            {expandedRows.includes(category.id) ? (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            )}
                          </button>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {category.category}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span className={`px-2 py-1 rounded-full ${getPriorityColor(category.priority)}`}>
                            {category.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          {category.count}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span title={new Date(category.first_seen).toLocaleString()}>
                            {formatRelativeTime(category.first_seen)}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <span title={new Date(category.last_seen).toLocaleString()}>
                            {formatRelativeTime(category.last_seen)}
                          </span>
                        </td>
                      </tr>
                      {expandedRows.includes(category.id) && (
                        <tr key={`detail-${category.id}`} className="bg-gray-50">
                          <td colSpan={6} className="px-6 py-4">
                            <div className="text-sm">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                  <h4 className="font-medium text-gray-700 mb-2">Log Message</h4>
                                  <p className="text-gray-600 bg-gray-100 p-3 rounded">{category.message}</p>
                                </div>
                                <div>
                                  <h4 className="font-medium text-gray-700 mb-2">Reasoning</h4>
                                  <p className="text-gray-600 bg-gray-100 p-3 rounded">{category.reasoning}</p>
                                </div>
                              </div>
                              <div className="flex justify-between items-center">
                                <div>
                                  <span className="text-gray-700 font-medium">Occurrences:</span> {category.count} times
                                </div>
                                <button
                                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                                  onClick={() => {
                                    // Store filter parameters in localStorage so they can be accessed by the RootCause tab
                                    localStorage.setItem('rcaFilter', JSON.stringify({
                                      component: expandedComponent,
                                      category: category.category
                                    }));
                                    
                                    // Store the selected RCA ID in localStorage
                                    localStorage.setItem('selectedRcaId', category.rcaId || 1);
                                    
                                    // Find a valid card ID to use for navigation
                                    // We'll use ID 1 as a fallback, which should exist in most systems
                                    const cardId = 1;
                                    
                                    // Navigate to the details page with the rootCause tab
                                    window.open(`/details/${cardId}?tab=rootCause`, '_blank');
                                  }}
                                >
                                  View RCA
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}