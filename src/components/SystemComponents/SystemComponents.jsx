import React from 'react';

// Component for individual system component card
const SystemComponentCard = ({ 
  name, 
  health, 
  status, 
  totalIssues,
  criticalIssues,
  highIssues,
  mediumIssues
}) => {
  return (
    <div className="border border-yellow-300 rounded-lg p-4" style={{ backgroundColor: '#FFFBE6' }}>
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold text-amber-800">{name}</h3>
        <span className="text-sm font-medium text-amber-700">
          {status}
        </span>
      </div>
      
      {/* Progress bar with gradient */}
      <div className="relative h-3 w-full mb-3 rounded-full overflow-hidden bg-gray-100">
        <div
          className="h-2.5 rounded-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
          style={{ width: `${health}%` }}
        ></div>
      </div>
      
      <div className="text-sm mb-3 flex justify-between">
        <div>Health: <span className="font-medium">{health}%</span></div>
        <div>Issues: <span className="font-medium">{totalIssues}</span></div>
      </div>
      
      <div className="text-sm">
        <p className="font-medium mb-2">Priority Issues:</p>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-red-200 text-red-800">
            P0 (Critical): {criticalIssues}
          </span>
          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-orange-200 text-orange-800">
            P1 (High): {highIssues}
          </span>
          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-yellow-200 text-yellow-800">
            P2 (Medium): {mediumIssues}
          </span>
        </div>
      </div>
    </div>
  );
};

export default function SystemComponents() {
  // Mock data for system components
  const components = [
    {
      id: 1,
      name: 'API',
      health: 78,
      status: 'Degraded',
      totalIssues: 50,
      criticalIssues: 16,
      highIssues: 27,
      mediumIssues: 7
    },
    {
      id: 2,
      name: 'Cache',
      health: 78,
      status: 'Degraded',
      totalIssues: 56,
      criticalIssues: 19,
      highIssues: 24,
      mediumIssues: 13
    },
    {
      id: 3,
      name: 'Database',
      health: 79,
      status: 'Degraded',
      totalIssues: 44,
      criticalIssues: 14,
      highIssues: 21,
      mediumIssues: 9
    },
    {
      id: 4,
      name: 'Payment',
      health: 79,
      status: 'Degraded',
      totalIssues: 61,
      criticalIssues: 19,
      highIssues: 28,
      mediumIssues: 14
    },
    {
      id: 5,
      name: 'Report Generator',
      health: 79,
      status: 'Degraded',
      totalIssues: 46,
      criticalIssues: 14,
      highIssues: 26,
      mediumIssues: 6
    },
    {
      id: 6,
      name: 'Search',
      health: 79,
      status: 'Degraded',
      totalIssues: 53,
      criticalIssues: 16,
      highIssues: 31,
      mediumIssues: 6
    },
    {
      id: 7,
      name: 'Storage',
      health: 76,
      status: 'Degraded',
      totalIssues: 45,
      criticalIssues: 17,
      highIssues: 19,
      mediumIssues: 9
    },
    {
      id: 8,
      name: 'Authentication',
      health: 81,
      status: 'Healthy',
      totalIssues: 49,
      criticalIssues: 13,
      highIssues: 26,
      mediumIssues: 10
    },
    {
      id: 9,
      name: 'Notification',
      health: 80,
      status: 'Healthy',
      totalIssues: 33,
      criticalIssues: 9,
      highIssues: 19,
      mediumIssues: 5
    },
    {
      id: 10,
      name: 'User Service',
      health: 82,
      status: 'Healthy',
      totalIssues: 44,
      criticalIssues: 11,
      highIssues: 22,
      mediumIssues: 11
    }
  ];

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">System Components</h2>
        <div className="flex gap-4">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-400"></span>
            <span className="text-xs text-gray-600">P0: Critical</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-pink-400"></span>
            <span className="text-xs text-gray-600">P1: High</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
            <span className="text-xs text-gray-600">P2: Medium</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            <span className="text-xs text-gray-600">P3: Low</span>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {components.map(component => (
          <SystemComponentCard 
            key={component.id}
            name={component.name}
            health={component.health}
            status={component.status}
            totalIssues={component.totalIssues}
            criticalIssues={component.criticalIssues}
            highIssues={component.highIssues}
            mediumIssues={component.mediumIssues}
          />
        ))}
      </div>
    </div>
  );
}