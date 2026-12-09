import React, { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download, Plus, RotateCcw, Search, Trash2, Wallet } from 'lucide-react';

const STORAGE_KEY = 'a8_expense_tracker_entries_v1';

const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Housing & Rent',
  'Transport',
  'Utilities',
  'Equipment',
  'Healthcare',
];

const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Scholarship', 'Refunds'];

const PIE_COLORS = [
  '#2563eb',
  '#0f766e',
  '#d97706',
  '#dc2626',
  '#4f46e5',
  '#475569',
];

const SAMPLE_TRANSACTIONS = [
  {
    id: 'tx-1',
    title: 'Monthly Internship Stipend',
    amount: 28000,
    type: 'income',
    category: 'Salary',
    date: '2026-08-01',
  },
  {
    id: 'tx-2',
    title: 'Apartment Rent',
    amount: 11500,
    type: 'expense',
    category: 'Housing & Rent',
    date: '2026-08-02',
  },
  {
    id: 'tx-3',
    title: 'Groceries & Mess Subscription',
    amount: 3400,
    type: 'expense',
    category: 'Food & Dining',
    date: '2026-08-05',
  },
  {
    id: 'tx-4',
    title: 'UI Prototype Freelance Milestone',
    amount: 9500,
    type: 'income',
    category: 'Freelance',
    date: '2026-08-08',
  },
  {
    id: 'tx-5',
    title: 'Fiber Internet & Electricity',
    amount: 1850,
    type: 'expense',
    category: 'Utilities',
    date: '2026-08-10',
  },
  {
    id: 'tx-6',
    title: 'Metro Pass & Cab Rides',
    amount: 1420,
    type: 'expense',
    category: 'Transport',
    date: '2026-08-14',
  },
  {
    id: 'tx-7',
    title: 'USB-C Monitor Cable & Stand',
    amount: 2100,
    type: 'expense',
    category: 'Equipment',
    date: '2026-08-18',
  },
  {
    id: 'tx-8',
    title: 'Pharmacy & Dental Checkup',
    amount: 1250,
    type: 'expense',
    category: 'Healthcare',
    date: '2026-08-22',
  },
];

function formatINR(value) {
  return `₹${Number(value).toLocaleString('en-IN')}`;
}

function loadStoredTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SAMPLE_TRANSACTIONS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SAMPLE_TRANSACTIONS;
  } catch {
    return SAMPLE_TRANSACTIONS;
  }
}

function Assignment8App() {
  const [transactions, setTransactions] = useState(loadStoredTransactions);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [monthFilter, setMonthFilter] = useState('2026-08');

  const [form, setForm] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: EXPENSE_CATEGORIES[0],
    date: '2026-08-24',
  });
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      // Ignore storage quota errors
    }
  }, [transactions]);

  const availableMonths = useMemo(() => {
    const months = new Set(transactions.map((t) => t.date.slice(0, 7)));
    if (monthFilter !== 'All') months.add(monthFilter);
    return Array.from(months).sort().reverse();
  }, [transactions, monthFilter]);

  const allCategories = useMemo(
    () => Array.from(new Set([...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES])),
    []
  );

  const monthScopedTransactions = useMemo(() => {
    if (monthFilter === 'All') return transactions;
    return transactions.filter((t) => t.date.startsWith(monthFilter));
  }, [transactions, monthFilter]);

  const filteredTransactions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return monthScopedTransactions
      .filter((t) => {
        const matchesCat =
          categoryFilter === 'All' || t.category === categoryFilter;
        const matchesQuery =
          !q ||
          t.title.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q);
        return matchesCat && matchesQuery;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [monthScopedTransactions, categoryFilter, searchQuery]);

  const monthlySummary = useMemo(() => {
    const totalIncome = monthScopedTransactions
      .filter((t) => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
    const totalExpense = monthScopedTransactions
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
    return {
      totalIncome,
      totalExpense,
      netBalance: totalIncome - totalExpense,
    };
  }, [monthScopedTransactions]);

  const expenseByCategoryData = useMemo(() => {
    const totals = {};
    filteredTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        totals[t.category] = (totals[t.category] || 0) + t.amount;
      });
    return Object.entries(totals).map(([name, value]) => ({ name, value }));
  }, [filteredTransactions]);

  const incomeVsExpenseData = useMemo(() => {
    const map = {};
    transactions.forEach((t) => {
      const m = t.date.slice(0, 7);
      if (!map[m]) map[m] = { month: m, Income: 0, Expense: 0 };
      if (t.type === 'income') map[m].Income += t.amount;
      else map[m].Expense += t.amount;
    });
    return Object.values(map).sort((a, b) => a.month.localeCompare(b.month));
  }, [transactions]);

  const dailyExpenseTrendData = useMemo(() => {
    const daily = {};
    filteredTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        daily[t.date] = (daily[t.date] || 0) + t.amount;
      });
    return Object.entries(daily)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, amount]) => ({
        date: date.slice(5),
        amount,
      }));
  }, [filteredTransactions]);

  const handleTypeChange = (nextType) => {
    setForm({
      ...form,
      type: nextType,
      category:
        nextType === 'expense' ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0],
    });
  };

  const handleAddTransaction = (e) => {
    e.preventDefault();
    const numericAmount = Number(form.amount);
    if (!form.title.trim()) {
      setFormError('Please enter a description.');
      return;
    }
    if (!numericAmount || numericAmount <= 0) {
      setFormError('Please enter an amount greater than 0.');
      return;
    }
    if (!form.date) {
      setFormError('Please select a date.');
      return;
    }

    const newEntry = {
      id: `tx-${Date.now()}`,
      title: form.title.trim(),
      amount: numericAmount,
      type: form.type,
      category: form.category,
      date: form.date,
    };

    setTransactions((prev) => [newEntry, ...prev]);
    setMonthFilter(form.date.slice(0, 7));
    setFormError('');
    setForm({
      ...form,
      title: '',
      amount: '',
    });
  };

  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleResetSample = () => {
    setTransactions(SAMPLE_TRANSACTIONS);
    setMonthFilter('2026-08');
    setCategoryFilter('All');
    setSearchQuery('');
  };

  const handleExportCsv = () => {
    const headers = ['ID', 'Date', 'Title', 'Type', 'Category', 'Amount'];
    const escapeCell = (val) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = filteredTransactions.map((t) =>
      [t.id, t.date, t.title, t.type, t.category, t.amount]
        .map(escapeCell)
        .join(',')
    );
    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense-tracker-${monthFilter}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Wallet className="h-4 w-4 text-blue-600" />
            <span>Controlled Forms · Recharts Analytics · localStorage Persistence</span>
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Expense Tracker
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            aria-label="Filter by month"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
          >
            <option value="All">All Months</option>
            {availableMonths.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredTransactions.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>

          <button
            type="button"
            onClick={handleResetSample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium text-slate-500">
            Monthly Income ({monthFilter})
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
            {formatINR(monthlySummary.totalIncome)}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium text-slate-500">
            Monthly Expenses ({monthFilter})
          </p>
          <p className="mt-1 font-mono text-2xl font-bold text-red-600 tabular-nums">
            {formatINR(monthlySummary.totalExpense)}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs font-medium text-slate-500">Net Monthly Balance</p>
          <p
            className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
              monthlySummary.netBalance >= 0 ? 'text-slate-900' : 'text-red-600'
            }`}
          >
            {formatINR(monthlySummary.netBalance)}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleAddTransaction}
        className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 md:grid-cols-6 md:items-end"
      >
        <div className="md:col-span-2">
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Description
          </label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g. Groceries, Client Payment"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Amount (₹)
          </label>
          <input
            type="number"
            min="1"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            placeholder="500"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm tabular-nums"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Type
          </label>
          <select
            value={form.type}
            onChange={(e) => handleTypeChange(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Category
          </label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            {(form.type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES).map(
              (cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              )
            )}
          </select>
        </div>

        <div className="flex gap-2">
          <div className="flex-1">
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Date
            </label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs"
            />
          </div>
          <button
            type="submit"
            className="self-end inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            Add
          </button>
        </div>

        {formError && (
          <p className="md:col-span-6 text-xs font-medium text-red-600">
            {formError}
          </p>
        )}
      </form>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-bold text-slate-900">Expenses by Category</h3>
          <p className="text-xs text-slate-500">Distribution across filtered entries</p>
          <div className="mt-3 h-64 w-full">
            {expenseByCategoryData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-xs text-slate-400">
                No expense data for chart
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenseByCategoryData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={78}
                    paddingAngle={2}
                  >
                    {expenseByCategoryData.map((entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={PIE_COLORS[idx % PIE_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip formatter={(val) => formatINR(val)} />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-bold text-slate-900">Income vs Expense</h3>
          <p className="text-xs text-slate-500">Monthly cash flow comparison</p>
          <div className="mt-3 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incomeVsExpenseData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(val) => formatINR(val)} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="Income" fill="#16a34a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Expense" fill="#dc2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-bold text-slate-900">Per-Day Expense Trend</h3>
          <p className="text-xs text-slate-500">Daily spending trajectory</p>
          <div className="mt-3 h-64 w-full">
            {dailyExpenseTrendData.length === 0 ? (
              <div className="flex h-full items-center justify-center text-xs text-slate-400">
                No daily expenses to plot
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyExpenseTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(val) => formatINR(val)} />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    name="Daily Spend"
                    stroke="#2563eb"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transactions..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm"
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-slate-600">Category:</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800"
            >
              <option value="All">All Categories</option>
              {allCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          {filteredTransactions.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No transactions match your search or category filter.
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Description</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3 text-right">Amount</th>
                  <th className="px-4 py-3 text-right">Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap tabular-nums">
                      {tx.date}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {tx.title}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">{tx.category}</td>
                    <td className="px-4 py-3 text-xs font-semibold capitalize">
                      <span
                        className={
                          tx.type === 'income' ? 'text-emerald-700' : 'text-red-600'
                        }
                      >
                        {tx.type}
                      </span>
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-mono text-sm font-semibold tabular-nums whitespace-nowrap ${
                        tx.type === 'income' ? 'text-emerald-700' : 'text-slate-900'
                      }`}
                    >
                      {tx.type === 'income' ? '+' : '-'}
                      {formatINR(tx.amount)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(tx.id)}
                        className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        aria-label={`Delete ${tx.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Assignment8App;
