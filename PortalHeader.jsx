import React from 'react';
import { ArrowUpDown, GraduationCap } from 'lucide-react';

function PortalHeader({
  totalCount,
  sortOrder,
  onSortChange,
  departmentFilter,
  departments,
  onDepartmentChange,
}) {
  return (
    <header className="border-b border-slate-200 bg-white px-6 py-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <GraduationCap className="h-4 w-4 text-blue-600" />
            <span>Academic Registry · Props Architecture</span>
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Student Information Portal
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label
              htmlFor="a2-dept-filter"
              className="text-xs font-medium text-slate-600 whitespace-nowrap"
            >
              Department
            </label>
            <select
              id="a2-dept-filter"
              value={departmentFilter}
              onChange={(e) => onDepartmentChange(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:outline-2 focus:outline-blue-600"
            >
              <option value="All">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <ArrowUpDown className="h-3.5 w-3.5 text-slate-500" />
            <label
              htmlFor="a2-sort-cgpa"
              className="text-xs font-medium text-slate-600 whitespace-nowrap"
            >
              Sort by CGPA
            </label>
            <select
              id="a2-sort-cgpa"
              value={sortOrder}
              onChange={(e) => onSortChange(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:outline-2 focus:outline-blue-600"
            >
              <option value="default">Default Order</option>
              <option value="cgpa-desc">CGPA: High to Low</option>
              <option value="cgpa-asc">CGPA: Low to High</option>
            </select>
          </div>

          <span className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
            Showing {totalCount} students
          </span>
        </div>
      </div>
    </header>
  );
}

export default PortalHeader;
