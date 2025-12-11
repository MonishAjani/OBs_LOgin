import { useState, useEffect } from "react";
import { rcaService } from "../../services/rcaService";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function SimpleRcaTable({ selectedRcaId }) {
  const [rcaData, setRcaData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState(null);
  const [error, setError] = useState(null);
  const [statusUpdates, setStatusUpdates] = useState({});

  useEffect(() => {
    const fetchRcaData = async () => {
      try {
        setLoading(true);
        const data = await rcaService.getRcas();
        setRcaData(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching RCA data:", err);
        setError("Failed to load RCA data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchRcaData();
  }, []);
  
  // If selectedRcaId is provided or found in localStorage, automatically expand that row
  useEffect(() => {
    if (rcaData.length > 0) {
      // Try to get the selectedRcaId from props or localStorage
      let rcaIdToUse = selectedRcaId;
      
      // If not provided in props, check localStorage
      if (!rcaIdToUse) {
        const storedRcaId = localStorage.getItem('selectedRcaId');
        if (storedRcaId) {
          rcaIdToUse = parseInt(storedRcaId);
          // Clear localStorage after using it
          localStorage.removeItem('selectedRcaId');
        }
      }
      
      if (rcaIdToUse) {
        // Convert to number if it's a string
        const rcaIdNum = typeof rcaIdToUse === 'string' ? parseInt(rcaIdToUse) : rcaIdToUse;
        
        // Find the RCA with the matching ID
        const selectedRca = rcaData.find(rca => rca.id === rcaIdNum);
        
        // If not found, just use the first RCA
        const rcaToExpand = selectedRca || rcaData[0];
        
        if (rcaToExpand) {
          setExpandedRow(rcaToExpand.id);
          // Scroll to the expanded row
          setTimeout(() => {
            const element = document.getElementById(`rca-row-${rcaToExpand.id}`);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }, 100);
        }
      }
    }
  }, [selectedRcaId, rcaData]);

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Root Cause Analysis</h2>
        </div>
        <div className="flex justify-center items-center h-64">
          <div className="text-lg font-medium text-gray-500">Loading RCA data...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Root Cause Analysis</h2>
        </div>
        <div className="flex justify-center items-center h-64">
          <div className="text-lg font-medium text-red-500">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Root Cause Analysis</h2>
      </div>

      <div className="w-full border rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Timestamp
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Component
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priority
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {rcaData.map((record) => (
              <>
                <tr
                  key={record.id}
                  id={`rca-row-${record.id}`}
                  className={`hover:bg-gray-100 cursor-pointer ${expandedRow === record.id ? 'bg-gray-100' : ''}`}
                  onClick={() => setExpandedRow(expandedRow === record.id ? null : record.id)}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {expandedRow === record.id ? (
                      <ChevronUp className="inline-block h-4 w-4 mr-1" />
                    ) : (
                      <ChevronDown className="inline-block h-4 w-4 mr-1" />
                    )}
                    {new Date(record.timestamp).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {record.component}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {record.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 py-1 rounded-sm text-xs font-medium ${
                        record.priority === "P0" ? "bg-red-100 text-red-800" :
                        record.priority === "P1" ? "bg-orange-100 text-orange-800" :
                        record.priority === "P2" ? "bg-yellow-100 text-yellow-800" :
                        "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {record.priority || "P3"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 py-1 rounded-sm text-xs font-medium ${
                        (statusUpdates[record.id] || record.status) === "Completed"
                          ? "bg-green-100 text-green-800"
                          : (statusUpdates[record.id] || record.status) === "In Progress"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {statusUpdates[record.id] || record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {record.title}
                  </td>
                </tr>
                
                {/* Expanded row with details */}
                {expandedRow === record.id && (
                  <tr>
                    <td colSpan={6} className="px-6 py-4 bg-white border-t border-gray-200">
                      <div className="space-y-6">
                        {/* Status section */}
                        <div className="border-b border-gray-200 pb-4 mb-4">
                          <div className="flex justify-between items-center">
                            <h3 className="text-sm font-medium text-gray-700">Status</h3>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center">
                                <input
                                  id={`open-${record.id}`}
                                  name={`status-${record.id}`}
                                  type="radio"
                                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                  checked={(statusUpdates[record.id] || record.status) === "Open"}
                                  onChange={() => setStatusUpdates({...statusUpdates, [record.id]: "Open"})}
                                />
                                <label htmlFor={`open-${record.id}`} className="ml-2 block text-sm text-gray-700">
                                  Open
                                </label>
                              </div>
                              <div className="flex items-center">
                                <input
                                  id={`in-progress-${record.id}`}
                                  name={`status-${record.id}`}
                                  type="radio"
                                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                  checked={(statusUpdates[record.id] || record.status) === "In Progress"}
                                  onChange={() => setStatusUpdates({...statusUpdates, [record.id]: "In Progress"})}
                                />
                                <label htmlFor={`in-progress-${record.id}`} className="ml-2 block text-sm text-gray-700">
                                  In Progress
                                </label>
                              </div>
                              <div className="flex items-center">
                                <input
                                  id={`completed-${record.id}`}
                                  name={`status-${record.id}`}
                                  type="radio"
                                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                                  checked={(statusUpdates[record.id] || record.status) === "Completed"}
                                  onChange={() => setStatusUpdates({...statusUpdates, [record.id]: "Completed"})}
                                />
                                <label htmlFor={`completed-${record.id}`} className="ml-2 block text-sm text-gray-700">
                                  Completed
                                </label>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Issue title and description */}
                        <div className="mb-4">
                          <div className="flex justify-between items-start">
                            <h3 className="text-lg font-semibold text-gray-800">File Read Error in Storage</h3>
                            <span className="px-2 py-1 rounded-sm text-xs font-medium bg-orange-100 text-orange-800">
                              P1
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1">IO Exception reading file data.json: Connection refused</p>
                        </div>
                        
                        {/* Border line */}
                        <div className="border-t border-gray-200 my-4"></div>
                        
                        {/* Root Cause Section */}
                        <div className="mb-6">
                          <h4 className="text-base font-semibold text-gray-800 mb-3 flex items-center">
                            <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                            Root Cause
                          </h4>
                          <div className="pl-4 border-l-2 border-red-100 w-full overflow-hidden">
                            <p className="text-sm text-gray-700 break-words whitespace-normal leading-relaxed">
                              The fatal error 'Resource not found' in the main process indicates a failure in retrieving an expected resource from the cache component. This error typically occurs when the requested data is either missing, expired, or never placed in the cache. The underlying technical issue could be due to improper cache invalidation, cache miss, or a synchronization problem between the cache and the data source. This issue likely occurred due to one of the following reasons: a) The cache eviction policy might have prematurely removed a critical item; b) The item may not have been added to the cache due to a previous error or oversight; c) There could be a configuration or connectivity issue preventing the cache from being updated. The impact on the system includes interruption of the main process, potential data inconsistency, and degraded performance or downtime. Cascading effects might involve repeated cache misses, increased load on the backend data source, and further system instability or failures.
                            </p>
                          </div>
                        </div>
                        
                        {/* Affected Logs Section */}
                        <div className="mb-6">
                          <h4 className="text-base font-semibold text-gray-800 mb-3 flex items-center">
                            <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                            Affected Logs
                          </h4>
                          <div className="space-y-2">
                            <div className="p-3 bg-gray-50 rounded-md border border-gray-200 hover:bg-gray-100 transition-colors w-full overflow-hidden">
                              <div className="break-words">
                                <span className="font-mono text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded mr-2">
                                  2025-11-28T06:56:36.328Z
                                </span>
                                <span className="text-sm text-gray-700 break-words whitespace-normal">
                                  Warning: File Read Error issue detected in Storage
                                </span>
                              </div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-md border border-gray-200 hover:bg-gray-100 transition-colors w-full overflow-hidden">
                              <div className="break-words">
                                <span className="font-mono text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded mr-2">
                                  2025-11-28T07:01:36.328Z
                                </span>
                                <span className="text-sm text-gray-700 break-words whitespace-normal">
                                  Error: The log message 'IO Exception reading file data
                                </span>
                              </div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-md border border-gray-200 hover:bg-gray-100 transition-colors w-full overflow-hidden">
                              <div className="break-words">
                                <span className="font-mono text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded mr-2">
                                  2025-11-28T12:36:36.328430
                                </span>
                                <span className="text-sm text-gray-700 break-words whitespace-normal">
                                  Alert: High severity File Read Error confirmed in Storage
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Recommended Solution Section */}
                        <div className="mb-6">
                          <h4 className="text-base font-semibold text-gray-800 mb-3 flex items-center">
                            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                            Recommended Solutions
                          </h4>
                          <div className="pl-4 border-l-2 border-green-100 w-full overflow-hidden">
                            {/* Display raw JSON data */}
                            <div className="bg-gray-50 p-3 rounded-md border border-gray-200">
                              <pre className="text-xs text-gray-700 overflow-auto whitespace-pre-wrap">
                                {record.recommendedSolution ?
                                  (typeof record.recommendedSolution === 'string'
                                    ? record.recommendedSolution
                                    : JSON.stringify(record.recommendedSolution, null, 2)
                                  )
                                  :
                                  (record.solution
                                    ? (typeof record.solution === 'string'
                                        ? record.solution
                                        : JSON.stringify(record.solution, null, 2)
                                      )
                                    : "No specific recommendations available"
                                  )
                                }
                              </pre>
                            </div>
                          </div>
                        </div>
                        
                        {/* Estimated Resolution Time Section */}
                        <div className="mb-6">
                          <h4 className="text-base font-semibold text-gray-800 mb-3 flex items-center">
                            <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                            Estimated Resolution Time
                          </h4>
                          <div className="pl-4 border-l-2 border-purple-100 w-full overflow-hidden">
                            <div className="bg-gray-50 p-3 rounded-md border border-gray-200">
                              <p className="text-sm text-gray-700">
                                {record.estimatedResolutionTime || "2-3 days"}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Required Skills Section */}
                        <div className="mb-6">
                          <h4 className="text-base font-semibold text-gray-800 mb-3 flex items-center">
                            <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                            Required Skills
                          </h4>
                          <div className="pl-4 border-l-2 border-yellow-100 w-full overflow-hidden">
                            <div className="bg-gray-50 p-3 rounded-md border border-gray-200">
                              <pre className="text-xs text-gray-700 overflow-auto whitespace-pre-wrap">
                                {record.requiredSkills ?
                                  (typeof record.requiredSkills === 'string'
                                    ? record.requiredSkills
                                    : JSON.stringify(record.requiredSkills, null, 2)
                                  )
                                  : "No specific skills required"
                                }
                              </pre>
                            </div>
                          </div>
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
    </div>
  );
}