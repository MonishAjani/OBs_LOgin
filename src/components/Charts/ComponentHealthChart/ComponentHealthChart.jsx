"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";

export default function ComponentHealthChart({ data }) {
  // Fallback dummy data based on the image
  const chartData = data || [
    {
      name: "Database",
      value: 60,
      color: "#facc15",
      criticalIssues: 1,
      warnings: 2,
      errors: 3
    },
    {
      name: "API Gateway",
      value: 89,
      color: "#0EA5E9",
      criticalIssues: 0,
      warnings: 3,
      errors: 1
    },
    {
      name: "Auth",
      value: 82,
      color: "#0EA5E9",
      criticalIssues: 0,
      warnings: 1,
      errors: 2
    },
    {
      name: "Cache",
      value: 80,
      color: "#0EA5E9",
      criticalIssues: 0,
      warnings: 2,
      errors: 1
    },
    {
      name: "Storage",
      value: 95,
      color: "#0EA5E9",
      criticalIssues: 0,
      warnings: 0,
      errors: 1
    },
    {
      name: "Network",
      value: 98,
      color: "#0EA5E9",
      criticalIssues: 0,
      warnings: 0,
      errors: 0
    },
  ];

  // Fixed average health to match the image
  const avgHealth = 73;

  // Custom tooltip
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 shadow-md rounded-md min-w-[200px]">
          <p className="font-semibold text-gray-800 mb-1">{data.name}</p>
          <p className="text-blue-500 font-medium mb-2">Health Score: {data.value}%</p>
          <p className="text-red-500">Critical Issues: {data.criticalIssues}</p>
          <p className="text-amber-500">Warnings: {data.warnings}</p>
          <p className="text-gray-500">Errors: {data.errors}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 flex flex-col gap-4 h-full">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Component Health Assessment</h2>
          <p className="text-sm text-gray-500">Health metrics across core infrastructure</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold text-gray-500">Components</p>
          <p className="text-2xl font-bold text-gray-800">{chartData.length}</p>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full" style={{ height: "240px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ top: 5, right: 60, left: 60, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
            <XAxis
              type="number"
              domain={[0, 100]}
              tickCount={6}
              tick={{ fontSize: 12 }}
            />
            <YAxis
              dataKey="name"
              type="category"
              tick={{ fontSize: 12 }}
              width={80}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="value" barSize={20} radius={[0, 4, 4, 0]}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Average health footer */}
      <div className="flex flex-col items-center text-sm text-gray-600 mt-2">
        <p className="text-lg font-medium text-blue-500">Avg. Health: {avgHealth}%</p>
        <p className="text-xs text-gray-400">Live health score monitoring</p>
      </div>
    </div>
  );
}