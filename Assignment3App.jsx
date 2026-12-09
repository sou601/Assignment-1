import React, { useMemo, useState } from 'react';
import { Pencil, Plus, Search, Trash2, Users, X } from 'lucide-react';

const DEPARTMENTS = [
  'Agronomy & Crops',
  'Dairy & Livestock',
  'Irrigation & Machinery',
  'Supply & Cold Chain',
  'Farm Administration',
];

const INITIAL_EMPLOYEES = [
  {
    id: 'FRM-101',
    name: 'Harpreet Singh Gill',
    department: 'Agronomy & Crops',
    gender: 'Male',
    phone: '+91 98142 33019',
    localAddress: 'Quarter 4, North Orchard Lane, GreenValley Farm',
    permanentAddress: '142 Model Town, Ludhiana, Punjab 141002',
  },
  {
    id: 'FRM-102',
    name: 'Kavita Devi Verma',
    department: 'Dairy & Livestock',
    gender: 'Female',
    phone: '+91 97650 88412',
    localAddress: 'Staff Housing Block B, East Barn Road',
    permanentAddress: 'Village Barwala, District Karnal, Haryana 132001',
  },
  {
    id: 'FRM-103',
    name: 'Maheshwar Rao',
    department: 'Irrigation & Machinery',
    gender: 'Male',
    phone: '+91 94401 77295',
    localAddress: 'Workshop Annex 2, Pump Station Sector',
    permanentAddress: '18-4-92 Gandhi Nagar, Vijayawada, AP 520003',
  },
  {
    id: 'FRM-104',
    name: 'Sunita Patil',
    department: 'Supply & Cold Chain',
    gender: 'Female',
    phone: '+91 98231 55901',
    localAddress: 'Cold Storage Quarters, Gate 3',
    permanentAddress: 'Plot 27, Shivaji Colony, Nashik, MH 422002',
  },
  {
    id: 'FRM-105',
    name: 'Arvind Kumar Tiwari',
    department: 'Farm Administration',
    gender: 'Male',
    phone: '+91 99104 61280',
    localAddress: 'Main Estate Office Bungalow 1',
    permanentAddress: '56 Civil Lines, Prayagraj, UP 211001',
  },
];

const EMPTY_FORM = {
  id: '',
  name: '',
  department: DEPARTMENTS[0],
  gender: 'Male',
  phone: '',
  localAddress: '',
  permanentAddress: '',
};

function Assignment3App() {
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const filteredEmployees = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return employees.filter((emp) => {
      const matchesDept =
        departmentFilter === 'All' || emp.department === departmentFilter;
      if (!matchesDept) return false;
      if (!query) return true;
      return (
        emp.name.toLowerCase().includes(query) ||
        emp.id.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query) ||
        emp.phone.toLowerCase().includes(query) ||
        emp.localAddress.toLowerCase().includes(query) ||
        emp.permanentAddress.toLowerCase().includes(query)
      );
    });
  }, [employees, searchQuery, departmentFilter]);

  const openAddModal = () => {
    const nextNum = 101 + employees.length;
    setEditingId(null);
    setFormState({
      ...EMPTY_FORM,
      id: `FRM-${nextNum}`,
    });
    setFormError('');
    setIsFormOpen(true);
  };

  const openEditModal = (employee) => {
    setEditingId(employee.id);
    setFormState({ ...employee });
    setFormError('');
    setIsFormOpen(true);
  };

  const handleDelete = (id) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    if (editingId === id) {
      setIsFormOpen(false);
      setEditingId(null);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (
      !formState.name.trim() ||
      !formState.id.trim() ||
      !formState.phone.trim() ||
      !formState.localAddress.trim() ||
      !formState.permanentAddress.trim()
    ) {
      setFormError('Please fill in all required employee fields.');
      return;
    }

    if (editingId) {
      setEmployees((prev) =>
        prev.map((emp) => (emp.id === editingId ? { ...formState } : emp))
      );
    } else {
      const duplicate = employees.some(
        (emp) => emp.id.toLowerCase() === formState.id.trim().toLowerCase()
      );
      if (duplicate) {
        setFormError('Employee ID already exists. Please use a unique ID.');
        return;
      }
      setEmployees((prev) => [{ ...formState, id: formState.id.trim() }, ...prev]);
    }

    setIsFormOpen(false);
    setEditingId(null);
    setFormState(EMPTY_FORM);
    setFormError('');
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-col gap-4 border-b border-slate-200 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Users className="h-4 w-4 text-blue-600" />
            <span>Farm Operations Roster · State &amp; Event Handling</span>
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Farm Employee Directory
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-4 text-xs text-slate-600 tabular-nums">
            <span>
              Total Staff: <strong className="text-slate-900">{employees.length}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Filtered:{' '}
              <strong className="text-slate-900">{filteredEmployees.length}</strong>
            </span>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            Add Employee
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50 px-6 py-4 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, ID, phone, or address..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-2 focus:outline-blue-600"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...DEPARTMENTS].map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setDepartmentFilter(dept)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                departmentFilter === dept
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {isFormOpen && (
        <div className="border-b border-slate-200 bg-slate-50/70 px-6 py-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">
              {editingId ? `Edit Employee (${editingId})` : 'Add New Farm Employee'}
            </h3>
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 hover:text-slate-800"
              aria-label="Close form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Full Name
              </label>
              <input
                type="text"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                placeholder="e.g. Rajesh Patel"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-2 focus:outline-blue-600"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Employee ID
              </label>
              <input
                type="text"
                value={formState.id}
                disabled={Boolean(editingId)}
                onChange={(e) => setFormState({ ...formState, id: e.target.value })}
                placeholder="FRM-106"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm disabled:bg-slate-100 disabled:text-slate-500 focus:outline-2 focus:outline-blue-600"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Department Name
              </label>
              <select
                value={formState.department}
                onChange={(e) =>
                  setFormState({ ...formState, department: e.target.value })
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-2 focus:outline-blue-600"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Gender
              </label>
              <select
                value={formState.gender}
                onChange={(e) => setFormState({ ...formState, gender: e.target.value })}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-2 focus:outline-blue-600"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Phone Number
              </label>
              <input
                type="text"
                value={formState.phone}
                onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums focus:outline-2 focus:outline-blue-600"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Local Address
              </label>
              <input
                type="text"
                value={formState.localAddress}
                onChange={(e) =>
                  setFormState({ ...formState, localAddress: e.target.value })
                }
                placeholder="Farm staff housing / sector"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-2 focus:outline-blue-600"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Permanent Address
              </label>
              <input
                type="text"
                value={formState.permanentAddress}
                onChange={(e) =>
                  setFormState({ ...formState, permanentAddress: e.target.value })
                }
                placeholder="Home town, district, state, PIN"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-2 focus:outline-blue-600"
              />
            </div>

            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
                {editingId ? 'Save Changes' : 'Save Employee'}
              </button>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Cancel
              </button>
            </div>

            {formError && (
              <p className="md:col-span-3 text-xs font-medium text-red-600">
                {formError}
              </p>
            )}
          </form>
        </div>
      )}

      <div className="overflow-x-auto">
        {filteredEmployees.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm font-semibold text-slate-800">
              No employees found
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try clearing the search query or selecting &ldquo;All&rdquo; departments.
            </p>
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-5 py-3">ID</th>
                <th className="px-5 py-3">Employee</th>
                <th className="px-5 py-3">Department</th>
                <th className="px-5 py-3">Phone</th>
                <th className="px-5 py-3">Local Address</th>
                <th className="px-5 py-3">Permanent Address</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredEmployees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/80">
                  <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-700 whitespace-nowrap tabular-nums">
                    {emp.id}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-slate-900">{emp.name}</div>
                    <div className="text-xs text-slate-500">{emp.gender}</div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-700 whitespace-nowrap">
                    {emp.department}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-slate-700 whitespace-nowrap tabular-nums">
                    {emp.phone}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-600 max-w-[220px]">
                    {emp.localAddress}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-600 max-w-[220px]">
                    {emp.permanentAddress}
                  </td>
                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(emp)}
                        className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-blue-600"
                        title="Edit employee"
                        aria-label={`Edit ${emp.name}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(emp.id)}
                        className="rounded-md p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
                        title="Delete employee"
                        aria-label={`Delete ${emp.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Assignment3App;
