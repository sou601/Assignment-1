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
  Check,
  Eye,
  EyeOff,
  KeyRound,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';

const AUTH_STORAGE_KEY = 'a7_auth_session_v1';
const REMEMBER_USER_KEY = 'a7_remembered_username_v1';

function toBase64Url(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(segment) {
  try {
    const padded = segment.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}

function createSimulatedJwt(username) {
  const nowSec = Math.floor(Date.now() / 1000);
  const header = { alg: 'HS256', typ: 'JWT' };
  const payload = {
    sub: username,
    role: 'TaskManagerUser',
    iat: nowSec,
    exp: nowSec + 3600 * 12,
  };
  const h = toBase64Url(header);
  const p = toBase64Url(payload);
  const signature = toBase64Url({ sig: `${username}-${nowSec}` }).slice(0, 32);
  return `${h}.${p}.${signature}`;
}

function decodeSimulatedJwt(token) {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const header = fromBase64Url(parts[0]);
  const payload = fromBase64Url(parts[1]);
  if (!header || !payload) return null;
  return { header, payload, signature: parts[2] };
}

function evaluatePasswordStrength(password) {
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
  const score = Object.values(checks).filter(Boolean).length;
  if (!password) {
    return { score: 0, label: 'Enter password', color: 'bg-slate-200', checks };
  }
  if (score <= 1) {
    return { score: 1, label: 'Weak', color: 'bg-red-500', checks };
  }
  if (score === 2) {
    return { score: 2, label: 'Fair', color: 'bg-amber-500', checks };
  }
  if (score === 3) {
    return { score: 3, label: 'Good', color: 'bg-blue-600', checks };
  }
  return { score: 4, label: 'Strong', color: 'bg-emerald-600', checks };
}

function loadInitialSession() {
  try {
    const localRaw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (localRaw) {
      const parsed = JSON.parse(localRaw);
      const decoded = decodeSimulatedJwt(parsed.token);
      if (decoded && decoded.payload.exp * 1000 > Date.now()) {
        return { ...parsed, remembered: true };
      }
    }
    const sessionRaw = sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (sessionRaw) {
      const parsed = JSON.parse(sessionRaw);
      const decoded = decodeSimulatedJwt(parsed.token);
      if (decoded && decoded.payload.exp * 1000 > Date.now()) {
        return { ...parsed, remembered: false };
      }
    }
  } catch {
    return null;
  }
  return null;
}

const INITIAL_TASKS = [
  {
    id: '201',
    description: 'Configure JWT verification middleware on protected API routes',
    priority: 'High',
    category: 'Security',
    due: '28 Aug 2026',
    status: 'In Progress',
  },
  {
    id: '202',
    description: 'Audit localStorage session cleanup upon user sign-out',
    priority: 'Medium',
    category: 'Frontend',
    due: '28 Aug 2026',
    status: 'Pending',
  },
  {
    id: '203',
    description: 'Implement password strength validation feedback on login screen',
    priority: 'High',
    category: 'Authentication',
    due: '29 Aug 2026',
    status: 'Completed',
  },
];

function LoginScreen({ onLogin }) {
  const rememberedUsername =
    typeof window !== 'undefined' ? localStorage.getItem(REMEMBER_USER_KEY) || '' : '';

  const [username, setUsername] = useState(rememberedUsername);
  const [password, setPassword] = useState('');
  const [rememberUser, setRememberUser] = useState(Boolean(rememberedUsername));
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const strength = useMemo(() => evaluatePasswordStrength(password), [password]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!username.trim()) {
      nextErrors.username = 'Username is required.';
    }
    if (!password) {
      nextErrors.password = 'Password is required.';
    } else if (password.length < 4) {
      nextErrors.password = 'Password must be at least 4 characters.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onLogin({ username: username.trim(), rememberUser });
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="border-b border-slate-200 bg-slate-50 p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <ShieldCheck className="h-4 w-4 text-blue-600" />
            <span>Route Protection · JWT Token Simulation</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            Authenticated Task Portal
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Sign in to unlock the protected Task Manager dashboard, inspect your simulated
            JWT session payload, and manage tasks across protected routes.
          </p>

          <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-600" />
              <span>Protected Dashboard &amp; nested Task routes</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-600" />
              <span>Remember User persistence via localStorage</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-600" />
              <span>Base64URL JWT token generation &amp; decoder</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald-600" />
              <span>Required field validation &amp; password strength meter</span>
            </div>
          </div>
        </div>

        <div className="p-8 lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-md space-y-5">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Sign In</h3>
              <p className="mt-1 text-xs text-slate-500">
                Enter any username and password to generate a session token.
              </p>
            </div>

            <div>
              <label
                htmlFor="a7-username"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Username <span className="text-red-600">*</span>
              </label>
              <input
                id="a7-username"
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errors.username) setErrors({ ...errors, username: '' });
                }}
                placeholder="e.g. ananya.dev"
                className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-2 focus:outline-blue-600 ${
                  errors.username ? 'border-red-400' : 'border-slate-300'
                }`}
              />
              {errors.username && (
                <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                  {errors.username}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="a7-password"
                className="mb-1 block text-xs font-semibold text-slate-700"
              >
                Password <span className="text-red-600">*</span>
              </label>
              <div className="relative">
                <input
                  id="a7-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: '' });
                  }}
                  placeholder="Enter your password"
                  className={`w-full rounded-lg border bg-white py-2.5 pl-3.5 pr-10 text-sm text-slate-900 focus:outline-2 focus:outline-blue-600 ${
                    errors.password ? 'border-red-400' : 'border-slate-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-500 hover:text-slate-800"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                  {errors.password}
                </p>
              )}

              <div className="mt-3 space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600">Password Strength</span>
                  <span className="font-semibold text-slate-900">{strength.label}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`h-1.5 rounded-full transition-colors ${
                        strength.score >= step ? strength.color : 'bg-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 pt-1 text-[11px] text-slate-600">
                  <span className={strength.checks.length ? 'text-emerald-700 font-medium' : ''}>
                    {strength.checks.length ? '✓' : '·'} 8+ characters
                  </span>
                  <span className={strength.checks.uppercase ? 'text-emerald-700 font-medium' : ''}>
                    {strength.checks.uppercase ? '✓' : '·'} Uppercase letter
                  </span>
                  <span className={strength.checks.number ? 'text-emerald-700 font-medium' : ''}>
                    {strength.checks.number ? '✓' : '·'} Numeric digit
                  </span>
                  <span className={strength.checks.special ? 'text-emerald-700 font-medium' : ''}>
                    {strength.checks.special ? '✓' : '·'} Special character
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberUser}
                  onChange={(e) => setRememberUser(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                />
                Remember User (persist in localStorage)
              </label>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Login to Protected Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function AuthProtectedRoute({ session, children }) {
  if (!session) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function ProtectedShell({ session, onLogout }) {
  const location = useLocation();
  const [showJwt, setShowJwt] = useState(false);
  const decodedJwt = useMemo(() => decodeSimulatedJwt(session?.token), [session]);

  const navClass = ({ isActive }) =>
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
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>
              Authenticated as <strong className="text-slate-800">{session.username}</strong> ·{' '}
              {session.remembered ? 'localStorage' : 'sessionStorage'}
            </span>
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Protected Task Dashboard
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <nav className="flex flex-wrap items-center gap-1" aria-label="Protected navigation">
            <NavLink to="/dashboard" className={navClass}>
              Dashboard
            </NavLink>
            <NavLink to="/tasks" className={navClass}>
              Tasks
            </NavLink>
            <NavLink to="/add-task" className={navClass}>
              Add Task
            </NavLink>
            <NavLink to="/completed" className={navClass}>
              Completed
            </NavLink>
          </nav>

          <button
            type="button"
            onClick={() => setShowJwt((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
          >
            <KeyRound className="h-3.5 w-3.5 text-blue-600" />
            {showJwt ? 'Hide JWT' : 'Inspect JWT'}
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 whitespace-nowrap"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-2 text-xs text-slate-500">
        <span>
          Route:{' '}
          <code className="font-mono font-semibold text-slate-800">
            {location.pathname}
          </code>
        </span>
        <span className="font-mono">JWT Verified</span>
      </div>

      {showJwt && decodedJwt && (
        <div className="border-b border-slate-200 bg-slate-900 px-6 py-4 text-xs text-slate-200">
          <div className="mb-2 font-semibold text-slate-400">
            Simulated JWT Token (Base64URL)
          </div>
          <p className="break-all font-mono text-[11px] text-blue-300">{session.token}</p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
              <div className="mb-1 text-[11px] font-semibold text-slate-400">Header</div>
              <pre className="font-mono text-[11px] text-emerald-300">
                {JSON.stringify(decodedJwt.header, null, 2)}
              </pre>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
              <div className="mb-1 text-[11px] font-semibold text-slate-400">Payload</div>
              <pre className="font-mono text-[11px] text-amber-300">
                {JSON.stringify(decodedJwt.payload, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}

      <div className="p-6">
        <Outlet />
      </div>
    </div>
  );
}

function AuthDashboard({ tasks }) {
  const completed = tasks.filter((t) => t.status === 'Completed').length;
  const active = tasks.length - completed;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Total Tasks</p>
          <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums">
            {tasks.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Active Tasks</p>
          <p className="mt-1 font-mono text-2xl font-bold text-blue-700 tabular-nums">
            {active}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="text-xs text-slate-500">Completed</p>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald-700 tabular-nums">
            {completed}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
          <h3 className="text-sm font-bold text-slate-900">Protected Task Queue</h3>
          <Link
            to="/add-task"
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Task
          </Link>
        </div>
        <div className="divide-y divide-slate-200">
          {tasks.map((task) => (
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
              <span className="text-xs font-semibold text-slate-700">{task.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AuthTasks({ tasks, onToggle, onDelete }) {
  return (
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
          {tasks.map((task) => (
            <tr key={task.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 font-medium text-slate-900">
                <Link to={`/tasks/${task.id}`} className="hover:text-blue-600 hover:underline">
                  {task.description}
                </Link>
              </td>
              <td className="px-4 py-3 text-xs font-semibold text-slate-700">{task.priority}</td>
              <td className="px-4 py-3 text-xs text-slate-600">{task.category}</td>
              <td className="px-4 py-3 font-mono text-xs text-slate-600 tabular-nums">
                {task.due}
              </td>
              <td className="px-4 py-3 text-xs font-semibold text-slate-800">{task.status}</td>
              <td className="px-4 py-3 text-right whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => onToggle(task.id)}
                  className="mr-2 rounded border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  {task.status === 'Completed' ? 'Reopen' : 'Complete'}
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(task.id)}
                  className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                  aria-label="Delete task"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AuthAddTask({ onAdd }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    description: '',
    priority: 'High',
    category: 'Security',
    due: '28 Aug 2026',
    status: 'Pending',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description.trim()) return;
    onAdd(form);
    navigate('/tasks');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-6"
    >
      <h3 className="text-base font-bold text-slate-900">Add Protected Task</h3>
      <div>
        <label className="mb-1 block text-xs font-semibold text-slate-700">
          Description
        </label>
        <input
          type="text"
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Enter task description..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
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
          <input
            type="text"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>
      </div>
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
      >
        Create Task
      </button>
    </form>
  );
}

function AuthTaskDetail({ tasks, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find((t) => t.id === id);
  const [status, setStatus] = useState(task?.status || 'Pending');
  const [description, setDescription] = useState(task?.description || '');

  if (!task) {
    return (
      <div className="text-sm text-slate-700">
        Task not found.{' '}
        <Link to="/tasks" className="text-blue-600 underline">
          Return to list
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg space-y-4">
      <Link
        to="/tasks"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Tasks
      </Link>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onUpdate(task.id, { description, status });
          navigate('/tasks');
        }}
        className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-6"
      >
        <h3 className="text-base font-bold text-slate-900">
          Protected Task #{id}
        </h3>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Description
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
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
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
        >
          Save Updates
        </button>
      </form>
    </div>
  );
}

function AuthCompleted({ tasks, onToggle }) {
  const completed = tasks.filter((t) => t.status === 'Completed');
  return (
    <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">
      {completed.length === 0 ? (
        <p className="p-8 text-center text-sm text-slate-500">
          No completed tasks yet.
        </p>
      ) : (
        completed.map((t) => (
          <div key={t.id} className="flex items-center justify-between p-4">
            <div>
              <p className="text-sm font-semibold text-slate-900">{t.description}</p>
              <p className="text-xs text-slate-500">
                {t.category} · Due {t.due}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggle(t.id)}
              className="rounded border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              Reopen
            </button>
          </div>
        ))
      )}
    </div>
  );
}

function Assignment7App() {
  const [session, setSession] = useState(loadInitialSession);
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const handleLogin = ({ username, rememberUser }) => {
    const token = createSimulatedJwt(username);
    const nextSession = { username, token, remembered: rememberUser };
    setSession(nextSession);

    if (rememberUser) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextSession));
      localStorage.setItem(REMEMBER_USER_KEY, username);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } else {
      sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextSession));
      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem(REMEMBER_USER_KEY);
    }
  };

  const handleLogout = () => {
    setSession(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const handleAddTask = (newTask) => {
    const id = String(201 + tasks.length + Math.floor(Math.random() * 90));
    setTasks((prev) => [{ ...newTask, id }, ...prev]);
  };

  const handleToggle = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === 'Completed' ? 'Pending' : 'Completed' }
          : t
      )
    );
  };

  const handleUpdate = (id, updates) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <MemoryRouter initialEntries={[session ? '/dashboard' : '/login']}>
      <Routes>
        <Route
          path="/login"
          element={
            session ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginScreen onLogin={handleLogin} />
            )
          }
        />

        <Route
          element={
            <AuthProtectedRoute session={session}>
              <ProtectedShell session={session} onLogout={handleLogout} />
            </AuthProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<AuthDashboard tasks={tasks} />} />
          <Route
            path="/tasks"
            element={
              <AuthTasks tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
            }
          />
          <Route path="/add-task" element={<AuthAddTask onAdd={handleAddTask} />} />
          <Route
            path="/tasks/:id"
            element={<AuthTaskDetail tasks={tasks} onUpdate={handleUpdate} />}
          />
          <Route
            path="/completed"
            element={<AuthCompleted tasks={tasks} onToggle={handleToggle} />}
          />
        </Route>

        <Route
          path="*"
          element={<Navigate to={session ? '/dashboard' : '/login'} replace />}
        />
      </Routes>
    </MemoryRouter>
  );
}

export default Assignment7App;
