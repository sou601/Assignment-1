import React, { useMemo, useState } from 'react';
import {
  Link,
  MemoryRouter,
  Navigate,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Lock,
  Plus,
  Search,
  Trash2,
  Unlock,
} from 'lucide-react';

const INITIAL_TASKS = [
  {
    id: '101',
    description: 'Finalize REST API documentation for Sprint 4 release',
    priority: 'High',
    category: 'Engineering',
    due: '28 Aug 2026',
    status: 'In Progress',
  },
  {
    id: '102',
    description: 'Prepare quarterly infrastructure cost audit spreadsheet',
    priority: 'Medium',
    category: 'Operations',
    due: '28 Aug 2026',
    status: 'Pending',
  },
  {
    id: '103',
    description: 'Conduct accessibility keyboard audit on checkout forms',
    priority: 'High',
    category: 'Design',
    due: '30 Aug 2026',
    status: 'Completed',
  },
  {
    id: '104',
    description: 'Upgrade unit test runner and verify CI pipeline checks',
    priority: 'Low',
    category: 'Engineering',
    due: '02 Sep 2026',
    status: 'Pending',
  },
];

function ProtectedRoute({ isUnlocked, children }) {
  if (!isUnlocked) {
    return <Navigate to="/locked" replace />;
  }
  return children;
}

function RouterShell({ isUnlocked, onToggleLock }) {
  const location = useLocation();
  const navLinkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
      isActive
        ? 'bg-slate-900 text-white'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-slate-200 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <ClipboardList className="h-4 w-4 text-blue-600" />
            <span>React Router · Nested &amp; Dynamic Routes</span>
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Task Manager
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <nav className="flex flex-wrap items-center gap-1" aria-label="Task routes">
            <NavLink to="/dashboard" className={navLinkClass}>
              Dashboard
            </NavLink>
            <NavLink to="/tasks" className={navLinkClass}>
              Tasks
            </NavLink>
            <NavLink to="/add-task" className={navLinkClass}>
              Add Task
            </NavLink>
            <NavLink to="/completed" className={navLinkClass}>
              Completed Tasks
            </NavLink>
          </nav>

          <button
            type="button"
            onClick={onToggleLock}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
              isUnlocked
                ? 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                : 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
          >
            {isUnlocked ? (
              <>
                <Unlock className="h-3.5 w-3.5 text-emerald-600" />
                Route Unlocked
              </>
            ) : (
              <>
                <Lock className="h-3.5 w-3.5 text-amber-600" />
                Unlock Protected Route
              </>
            )}
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-2 text-xs text-slate-500">
        <span>
          Active Route:{' '}
          <code className="font-mono font-semibold text-slate-800">
            {location.pathname}
          </code>
        </span>
        <span>Protected Route Guard: {isUnlocked ? 'Authorized' : 'Locked'}</span>
      </div>

      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
}

function DashboardPage({ tasks }) {
  const pendingCount = tasks.filter((t) => t.status === 'Pending').length;
  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length;
  const completedCount = tasks.filter((t) => t.status === 'Completed').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Total Tasks</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {tasks.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Pending</p>
          <p className="mt-1 font-mono text-2xl font-bold text-amber-700 tabular-nums">
            {pendingCount}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">In Progress</p>
          <p className="mt-1 font-mono text-2xl font-bold text-blue-700 tabular-nums">
            {inProgressCount}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Completed</p>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
            {completedCount}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <h3 className="text-sm font-bold text-slate-900">Recent Tasks</h3>
          <Link
            to="/add-task"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Task
          </Link>
        </div>
        <div className="divide-y divide-slate-200">
          {tasks.slice(0, 4).map((task) => (
            <div
              key={task.id}
              className="flex flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <Link
                  to={`/tasks/${task.id}`}
                  className="text-sm font-semibold text-slate-900 hover:text-blue-600"
                >
                  {task.description}
                </Link>
                <p className="mt-0.5 text-xs text-slate-500">
                  {task.category} · Priority: {task.priority} · Due: {task.due}
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
                {task.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TasksPage({ tasks, onToggleComplete, onDeleteTask }) {
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const matchesPriority =
        priorityFilter === 'All' || t.priority === priorityFilter;
      const matchesSearch =
        !search.trim() ||
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase());
      return matchesPriority && matchesSearch;
    });
  }, [tasks, search, priorityFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter tasks by description or category..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm focus:outline-2 focus:outline-blue-600"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {['All', 'High', 'Medium', 'Low'].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriorityFilter(p)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                priorityFilter === p
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-600">
          No tasks match the current filter.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <tr>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3">Priority</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Due</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-900">
                    <Link
                      to={`/tasks/${task.id}`}
                      className="hover:text-blue-600 hover:underline"
                    >
                      {task.description}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold text-slate-700">
                    {task.priority}
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-600">{task.category}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap tabular-nums">
                    {task.due}
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold text-slate-800 whitespace-nowrap">
                    {task.status}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleComplete(task.id)}
                        className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                      >
                        {task.status === 'Completed' ? 'Reopen' : 'Complete'}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteTask(task.id)}
                        className="rounded-md p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        aria-label={`Delete task ${task.id}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function AddTaskPage({ onAddTask }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    description: '',
    priority: 'Medium',
    category: 'Engineering',
    due: '28 Aug 2026',
    status: 'Pending',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description.trim()) return;
    onAddTask(form);
    navigate('/tasks');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-6"
    >
      <h3 className="text-base font-bold text-slate-900">Create New Task</h3>

      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-700">
          Description
        </label>
        <input
          type="text"
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Describe the task..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-2 focus:outline-blue-600"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Priority
          </label>
          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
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
            <option value="Engineering">Engineering</option>
            <option value="Design">Design</option>
            <option value="Operations">Operations</option>
            <option value="Documentation">Documentation</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Due Date
          </label>
          <input
            type="text"
            value={form.due}
            onChange={(e) => setForm({ ...form, due: e.target.value })}
            placeholder="28 Aug 2026"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Status
          </label>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          Save Task
        </button>
        <Link
          to="/tasks"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}

function TaskDetailsPage({ tasks, onUpdateTask, onDeleteTask }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find((t) => t.id === id);

  const [description, setDescription] = useState(task?.description || '');
  const [priority, setPriority] = useState(task?.priority || 'Medium');
  const [category, setCategory] = useState(task?.category || 'Engineering');
  const [due, setDue] = useState(task?.due || '28 Aug 2026');
  const [status, setStatus] = useState(task?.status || 'Pending');

  if (!task) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <p className="text-sm font-semibold text-slate-900">
          Task #{id} was not found.
        </p>
        <Link
          to="/tasks"
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Tasks
        </Link>
      </div>
    );
  }

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateTask(task.id, { description, priority, category, due, status });
    navigate('/tasks');
  };

  return (
    <div className="max-w-xl space-y-4">
      <Link
        to="/tasks"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Tasks
      </Link>

      <form
        onSubmit={handleSave}
        className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-6"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900">
            Task Details (URL Param id: <span className="font-mono">{id}</span>)
          </h3>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Description
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Category
            </label>
            <input
              type="text"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Due
            </label>
            <input
              type="text"
              value={due}
              onChange={(e) => setDue(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
          >
            Update Task
          </button>
          <button
            type="button"
            onClick={() => {
              onDeleteTask(task.id);
              navigate('/tasks');
            }}
            className="rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
          >
            Delete Task
          </button>
        </div>
      </form>
    </div>
  );
}

function CompletedTasksPage({ tasks, onToggleComplete }) {
  const completed = tasks.filter((t) => t.status === 'Completed');

  if (completed.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
        <CheckCircle2 className="mx-auto h-7 w-7 text-slate-400" />
        <p className="mt-2 text-sm font-semibold text-slate-800">
          No completed tasks yet
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Mark any task as completed in the Tasks page to view it here.
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">
      {completed.map((task) => (
        <div
          key={task.id}
          className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <Link
              to={`/tasks/${task.id}`}
              className="text-sm font-semibold text-slate-900 hover:text-blue-600"
            >
              {task.description}
            </Link>
            <p className="mt-0.5 text-xs text-slate-500">
              {task.category} · Priority: {task.priority} · Due: {task.due}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onToggleComplete(task.id)}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 self-start sm:self-auto"
          >
            Move Back to Active
          </button>
        </div>
      ))}
    </div>
  );
}

function LockedScreen({ onUnlock }) {
  const navigate = useNavigate();
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 p-8 text-center">
      <Lock className="mx-auto h-8 w-8 text-amber-600" />
      <h3 className="mt-3 text-base font-bold text-slate-900">
        Protected Route Guard Active
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        Access to Task Manager routes is currently restricted by the ProtectedRoute component.
      </p>
      <button
        type="button"
        onClick={() => {
          onUnlock();
          navigate('/dashboard');
        }}
        className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
      >
        Unlock Access &amp; Continue
      </button>
    </div>
  );
}

function Assignment6App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [isUnlocked, setIsUnlocked] = useState(true);

  const handleAddTask = (newTask) => {
    const id = String(101 + tasks.length + Math.floor(Math.random() * 90));
    setTasks((prev) => [{ ...newTask, id }, ...prev]);
  };

  const handleUpdateTask = (id, updatedFields) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t))
    );
  };

  const handleToggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' }
          : t
      )
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <MemoryRouter initialEntries={['/dashboard']}>
      <Routes>
        <Route
          element={
            <RouterShell
              isUnlocked={isUnlocked}
              onToggleLock={() => setIsUnlocked((v) => !v)}
            />
          }
        >
          <Route path="/locked" element={<LockedScreen onUnlock={() => setIsUnlocked(true)} />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isUnlocked={isUnlocked}>
                <DashboardPage tasks={tasks} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tasks"
            element={
              <ProtectedRoute isUnlocked={isUnlocked}>
                <TasksPage
                  tasks={tasks}
                  onToggleComplete={handleToggleComplete}
                  onDeleteTask={handleDeleteTask}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tasks/:id"
            element={
              <ProtectedRoute isUnlocked={isUnlocked}>
                <TaskDetailsPage
                  tasks={tasks}
                  onUpdateTask={handleUpdateTask}
                  onDeleteTask={handleDeleteTask}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-task"
            element={
              <ProtectedRoute isUnlocked={isUnlocked}>
                <AddTaskPage onAddTask={handleAddTask} />
              </ProtectedRoute>
            }
          />
          <Route
            path="/completed"
            element={
              <ProtectedRoute isUnlocked={isUnlocked}>
                <CompletedTasksPage
                  tasks={tasks}
                  onToggleComplete={handleToggleComplete}
                />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </MemoryRouter>
  );
}

export default Assignment6App;
