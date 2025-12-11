import { useState } from "react";

export default function RcaRecordDetail({ record, onStatusChange }) {
  const [status, setStatus] = useState(record.status || "Open");

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    if (onStatusChange) {
      onStatusChange(record.id, newStatus);
    }
  };

  return (
    <div className="p-6 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">{record.title}</h3>
            <p className="text-gray-700 mb-2">{record.description}</p>
          </div>

          <div>
            <h4 className="font-medium text-gray-800 mb-2">Root Cause Analysis</h4>
            <p className="bg-gray-100 p-3 rounded-md text-gray-700">{record.rootCause}</p>
          </div>

          <div>
            <h4 className="font-medium text-gray-800 mb-2">Recommended Solution</h4>
            <ul className="list-disc pl-5 space-y-1">
              {record.recommendedSolution && record.recommendedSolution.map((solution, index) => (
                <li key={index} className="text-gray-700">{solution}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-gray-500">Component</h4>
              <p className="font-medium">{record.component}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Category</h4>
              <p className="font-medium">{record.category}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Priority</h4>
              <p className="font-medium">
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
              </p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Severity</h4>
              <p className="font-medium">
                <span
                  className={`px-2 py-1 rounded-sm text-xs font-medium ${
                    record.severity === "Critical" || record.severity === "High"
                      ? "bg-red-100 text-red-800"
                      : record.severity === "Medium"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {record.severity}
                </span>
              </p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Log Count</h4>
              <p className="font-medium">{record.log_count}</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Status</h4>
              <div className="relative">
                <select
                  value={status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className="mt-1 block w-full pl-3 pr-10 py-1 text-sm border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-800 mb-2">Estimated Resolution Time</h4>
            <p className="text-gray-700">{record.estimatedResolutionTime}</p>
          </div>

          <div>
            <h4 className="font-medium text-gray-800 mb-2">Required Skills</h4>
            <div className="flex flex-wrap gap-2">
              {record.requiredSkills && record.requiredSkills.map((skill, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-end mt-4">
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              onClick={() => {
                // In a real app, this would navigate to a detailed view or open a modal
                alert(`View detailed analysis for ${record.title}`);
              }}
            >
              View Detailed Analysis
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
