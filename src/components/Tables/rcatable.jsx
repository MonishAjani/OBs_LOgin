"use client";

// Define CSS variables for alert colors
const styles = `
:root {
  --high-alert-bg: #fee2e2;
  --high-alert-text: #b91c1c;
  --med-alert-bg: #fef3c7;
  --med-alert-text: #92400e;
  --low-alert-bg: #dbeafe;
  --low-alert-text: #1e40af;
}
`;

import { ArrowUpDown, Search, ChevronDown, ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";
import RcaRecordDetail from "../ui/rca-record-details";
import FilterDropdown from "../ui/filterdropdown";
import { rcaService } from "../../services/rcaService";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table.jsx";

export default function RcaTable({
  initialData = [],
  loading: externalLoading = false,
  cardType = 'live',
  specificRcaData = null,
  specificRcaLoading = false,
  specificRcaError = null,
  selectedRcaId = null
}) {
  const [openRow, setOpenRow] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rcaData, setRcaData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: 'timestamp', direction: 'desc' });

  const itemsPerPage = 10;

  // Calculate score based on severity
  const calculateScore = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'high':
        return Math.floor(Math.random() * 20) + 80; // 80-100
      case 'medium':
        return Math.floor(Math.random() * 30) + 50; // 50-80
      case 'low':
        return Math.floor(Math.random() * 30) + 20; // 20-50
      default:
        return 50;
    }
  };

  useEffect(() => {
    // If initialData is provided, use it
    if (initialData && initialData.length > 0) {
      // Transform data to match the expected format if needed
      const transformedData = initialData.map(rca => {
        // Parse recommendations from JSON if it's a string
        let recommendations = [];
        if (rca.recommendations) {
          try {
            recommendations = typeof rca.recommendations === 'string'
              ? JSON.parse(rca.recommendations)
              : rca.recommendations;
          } catch (e) {
            recommendations = [rca.recommendations];
          }
        } else if (rca.solution) {
          recommendations = Array.isArray(rca.solution) ? rca.solution : [rca.solution];
        }
        
        // Parse required skills from JSON if it's a string
        let requiredSkills = [];
        if (rca.required_skills) {
          try {
            requiredSkills = typeof rca.required_skills === 'string'
              ? JSON.parse(rca.required_skills)
              : rca.required_skills;
          } catch (e) {
            requiredSkills = [];
          }
        }
        
        return {
          id: rca.id,
          timestamp: rca.generated_timestamp || rca.timestamp || new Date().toISOString(),
          component: rca.component,
          category: rca.category,
          priority: rca.priority,
          log_count: rca.log_count || 1,
          score: rca.score || calculateScore(rca.severity_assessment || rca.severity),
          severity: (rca.severity_assessment || rca.severity)?.charAt(0).toUpperCase() +
                   (rca.severity_assessment || rca.severity)?.slice(1) || 'Medium',
          status: rca.status?.charAt(0).toUpperCase() + rca.status?.slice(1) || 'Open',
          title: rca.title || `${rca.category} in ${rca.component}`,
          description: rca.log_message || rca.description || rca.title || `Issue detected in ${rca.component}`,
          rootCause: rca.root_cause_analysis || rca.rootCause || 'Under investigation',
          recommendedSolution: recommendations && recommendations.length > 0 ? recommendations : ["Investigate and address the underlying cause"],
          estimatedResolutionTime: rca.estimatedResolutionTime || rca.estimated_resolution_time || '4-8 hours',
          requiredSkills: requiredSkills && requiredSkills.length > 0 ? requiredSkills : (rca.requiredSkills || ["System Administration", "Troubleshooting"]),
          affectedLogs: rca.affectedLogs || [],
          actionItems: rca.actionItems || []
        };
      });
      
      setRcaData(transformedData);
      setLoading(false);
      setError(null);
      return;
    }
    
    // If no initialData, fetch from API (only for live cards)
    if (cardType === 'live') {
      const fetchRcaData = async () => {
        try {
          setLoading(true);
          
          // Fetch RCA data with detailed fields
          const data = await rcaService.getRcas();
          
          setRcaData(data);
          setError(null);
        } catch (err) {
          console.error("Error fetching RCA data:", err);
          setError("Failed to load RCA data. Please try again later.");
          
          // Fallback to static data if available
          import("../../data/rcaData").then(module => {
            setRcaData(module.default || []);
          }).catch(importErr => {
            console.error("Error loading fallback data:", importErr);
          });
        } finally {
          setLoading(false);
        }
      };

      // Initial fetch
      fetchRcaData();

      // Set up polling for real-time updates (every 30 seconds) only for live cards
      const intervalId = setInterval(fetchRcaData, 30000);

      // Clean up interval on component unmount
      return () => clearInterval(intervalId);
    } else {
      // For dummy cards with no initialData, set loading to false
      setLoading(false);
    }
  }, [initialData, cardType]);

  // Update loading state when externalLoading changes
  useEffect(() => {
    setLoading(externalLoading);
  }, [externalLoading]);

  // If we have specific RCA data or selectedRcaId, automatically open that row
  useEffect(() => {
    if (specificRcaData && specificRcaData.id) {
      setOpenRow(specificRcaData.id);
    } else if (selectedRcaId) {
      // Convert to string to ensure consistent comparison
      const rcaIdStr = String(selectedRcaId);
      
      // Find the RCA with the matching ID
      const matchingRca = rcaData.find(rca => String(rca.id) === rcaIdStr);
      
      if (matchingRca) {
        setOpenRow(matchingRca.id);
      }
    }
  }, [specificRcaData, selectedRcaId, rcaData]);

  const toggleRow = (id) => {
    setOpenRow(openRow === id ? null : id);
  };
  
  // Handle status change
  const handleStatusChange = (id, newStatus) => {
    // Update the status in the local state
    const updatedData = rcaData.map(record =>
      record.id === id ? { ...record, status: newStatus } : record
    );
    setRcaData(updatedData);
  };

  const getBadgeClasses = (type, value) => {
    if (type === "score") {
      // Reversed color scheme: low scores are blue, high scores are red
      if (value < 50)
        return "bg-[var(--low-alert-bg)] text-[var(--low-alert-text)]"; // Blue for low scores
      if (value < 80)
        return "bg-[var(--med-alert-bg)] text-[var(--med-alert-text)]"; // Yellow for medium scores
      return "bg-[var(--high-alert-bg)] text-[var(--high-alert-text)]"; // Red for high scores
    }

    if (type === "severity") {
      if (value === "Low")
        return "bg-[var(--low-alert-bg)] text-[var(--low-alert-text)]";
      if (value === "Medium")
        return "bg-[var(--med-alert-bg)] text-[var(--med-alert-text)]";
      return "bg-[var(--high-alert-bg)] text-[var(--high-alert-text)]";
    }
  };

  // Handle search
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  // Handle sorting
  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Filter and sort data
  const filteredData = rcaData.filter(record => {
    return (
      record.component?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.priority?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.status?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.rootCause?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const sortedData = [...filteredData].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        <div className="rca-header flex justify-between items-center">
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
        <div className="rca-header flex justify-between items-center">
          <h2 className="text-xl font-semibold">Root Cause Analysis</h2>
        </div>
        <div className="flex justify-center items-center h-64">
          <div className="text-lg font-medium text-red-500">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="rca-header flex justify-between items-center">
          <h2 className="text-xl font-semibold">Root Cause Analysis</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={handleSearch}
                className="pl-9 pr-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 w-60"
              />
            </div>
            <FilterDropdown
              options={[
                { label: "Component", value: "component" },
                { label: "Category", value: "category" },
                { label: "Priority", value: "priority" },
                { label: "Status", value: "status" },
                { label: "Log Count", value: "log_count" },
              ]}
            />
          </div>
        </div>

        <div className="rca-table">
          <div className="w-full border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40px]"></TableHead>
                  <TableHead
                    className="font-semibold flex items-center gap-1 cursor-pointer"
                    onClick={() => requestSort('timestamp')}
                  >
                    Timestamp
                    <ArrowUpDown className="h-4 w-4 text-gray-400" />
                  </TableHead>
                  <TableHead className="font-semibold">
                    <div className="flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      onClick={() => requestSort('component')}
                    >
                      Component
                      <ArrowUpDown className="h-4 w-4 text-gray-400" />
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold">
                    <div className="flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      onClick={() => requestSort('category')}
                    >
                      Category
                      <ArrowUpDown className="h-4 w-4 text-gray-400" />
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold">
                    <div className="flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      onClick={() => requestSort('priority')}
                    >
                      Priority
                      <ArrowUpDown className="h-4 w-4 text-gray-400" />
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold">
                    <div className="flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      onClick={() => requestSort('log_count')}
                    >
                      Log Count
                      <ArrowUpDown className="h-4 w-4 text-gray-400" />
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold">
                    <div className="flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                      onClick={() => requestSort('status')}
                    >
                      Status
                      <ArrowUpDown className="h-4 w-4 text-gray-400" />
                    </div>
                  </TableHead>
                  <TableHead className="font-semibold">
                    <div className="flex items-center gap-1.5 whitespace-nowrap">
                      Title
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {sortedData
                  .slice(
                    (currentPage - 1) * itemsPerPage,
                    currentPage * itemsPerPage
                  )
                  .map((record) => (
                    <>
                      <TableRow
                        key={record.id}
                        className={`cursor-pointer hover:bg-muted/40 ${
                          openRow === record.id ? "border-b-0" : ""
                        }`}
                        onClick={() => toggleRow(record.id)}
                      >
                        <TableCell className="text-center">
                          {openRow === record.id ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </TableCell>
                        <TableCell className="py-4">
                          {new Date(record.timestamp).toLocaleString()}
                        </TableCell>
                        <TableCell>{record.component}</TableCell>
                        <TableCell>{record.category}</TableCell>
                        <TableCell>
                          <span
                            className={`px-2 py-1 rounded-sm text-sm font-medium ${
                              record.priority === "P0" ? "bg-red-100 text-red-800" :
                              record.priority === "P1" ? "bg-orange-100 text-orange-800" :
                              record.priority === "P2" ? "bg-yellow-100 text-yellow-800" :
                              "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {record.priority || "P3"}
                          </span>
                        </TableCell>
                        <TableCell className="text-center">
                          {record.log_count}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`px-2 py-1 rounded-sm text-sm font-medium ${
                              record.status === "Completed"
                                ? "bg-green-100 text-green-800"
                                : record.status === "In Progress"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {record.status}
                          </span>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">
                          {record.title}
                        </TableCell>
                      </TableRow>
                      {openRow === record.id && (
                        <TableRow>
                          <TableCell colSpan={8} className="p-0 border-0">
                            <div className="w-full">
                              {/* If we have specific RCA data for this record, use it */}
                              {specificRcaData && specificRcaData.id === record.id ? (
                                specificRcaLoading ? (
                                  <div className="p-6">Loading RCA details...</div>
                                ) : specificRcaError ? (
                                  <div className="p-6 text-red-500">{specificRcaError}</div>
                                ) : (
                                  <RcaRecordDetail
                                    record={specificRcaData}
                                    onStatusChange={handleStatusChange}
                                  />
                                )
                              ) : (
                                <RcaRecordDetail
                                  record={record}
                                  onStatusChange={handleStatusChange}
                                />
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </>
                  ))}
              </TableBody>
            </Table>
          </div>
          <div className="flex justify-end items-center gap-2 mt-4 px-4 pb-4">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="cursor-pointer px-3 py-1 text-sm border rounded disabled:opacity-50"
            >
              Prev
            </button>
            <span className="text-sm">
              Page {currentPage} of {totalPages || 1}
            </span>
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages || totalPages === 0}
              className="cursor-pointer px-3 py-1 text-sm border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
