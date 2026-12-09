import React, { useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Download,
  FolderArchive,
  LayoutGrid,
  Menu,
  Play,
  X,
} from 'lucide-react';
import { ASSIGNMENTS } from './data/assignmentCatalog';
import { SourceCodeViewer } from './components/SourceCodeViewer';
import {
  downloadAllAssignmentsZip,
  downloadSingleAssignmentZip,
} from './utils/exportZip';

import Assignment1App from './assignments/assignment1/Assignment1App.jsx';
import Assignment2App from './assignments/assignment2/Assignment2App.jsx';
import Assignment3App from './assignments/assignment3/Assignment3App.jsx';
import Assignment4App from './assignments/assignment4/Assignment4App.jsx';
import Assignment5App from './assignments/assignment5/Assignment5App.jsx';
import Assignment6App from './assignments/assignment6/Assignment6App.jsx';
import Assignment7App from './assignments/assignment7/Assignment7App.jsx';
import Assignment8App from './assignments/assignment8/Assignment8App.jsx';

type ViewMode = 'preview' | 'source';

function renderAssignmentComponent(id: number) {
  switch (id) {
    case 1:
      return <Assignment1App />;
    case 2:
      return <Assignment2App />;
    case 3:
      return <Assignment3App />;
    case 4:
      return <Assignment4App />;
    case 5:
      return <Assignment5App />;
    case 6:
      return <Assignment6App />;
    case 7:
      return <Assignment7App />;
    case 8:
      return <Assignment8App />;
    default:
      return null;
  }
}

export default function App() {
  const [selectedId, setSelectedId] = useState<number | 'overview'>(1);
  const [viewMode, setViewMode] = useState<ViewMode>('preview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [exportingAll, setExportingAll] = useState(false);
  const [exportingSingleId, setExportingSingleId] = useState<number | null>(null);

  const activeAssignment =
    typeof selectedId === 'number'
      ? ASSIGNMENTS.find((a) => a.id === selectedId) || ASSIGNMENTS[0]
      : null;

  const handleDownloadAll = async () => {
    setExportingAll(true);
    try {
      await downloadAllAssignmentsZip();
    } finally {
      setExportingAll(false);
    }
  };

  const handleDownloadSingle = async (id: number) => {
    const target = ASSIGNMENTS.find((a) => a.id === id);
    if (!target) return;
    setExportingSingleId(id);
    try {
      await downloadSingleAssignmentZip(target);
    } finally {
      setExportingSingleId(null);
    }
  };

  const selectAssignment = (id: number | 'overview', mode?: ViewMode) => {
    setSelectedId(id);
    if (mode) setViewMode(mode);
    setMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="sticky top-0 z-30 flex items-center justify-between gap-8 border-b border-slate-200 bg-white px-6 py-3.5">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
            aria-label="Toggle assignment navigation"
          >
            {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              selectAssignment('overview');
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            React Lab Suite
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => selectAssignment('overview')}
            className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
              selectedId === 'overview'
                ? 'border-blue-600 text-slate-900'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            All Projects
          </button>
          <button
            type="button"
            onClick={() => {
              if (selectedId === 'overview') selectAssignment(1, 'preview');
              else setViewMode('preview');
            }}
            className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
              selectedId !== 'overview' && viewMode === 'preview'
                ? 'border-blue-600 text-slate-900'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Live Preview
          </button>
          <button
            type="button"
            onClick={() => {
              if (selectedId === 'overview') selectAssignment(1, 'source');
              else setViewMode('source');
            }}
            className={`border-b-2 py-1 transition-colors whitespace-nowrap shrink-0 ${
              selectedId !== 'overview' && viewMode === 'source'
                ? 'border-blue-600 text-slate-900'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Source Files
          </button>
          <button
            type="button"
            onClick={() => selectAssignment(8, 'preview')}
            className="border-b-2 border-transparent py-1 transition-colors hover:text-slate-900 whitespace-nowrap shrink-0"
          >
            Expense Charts
          </button>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={handleDownloadAll}
            disabled={exportingAll}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            {exportingAll ? 'Bundling ZIP...' : 'Download All (.zip)'}
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        <aside
          className={`${
            mobileNavOpen ? 'fixed inset-y-0 left-0 top-[57px] z-20 block' : 'hidden'
          } w-[272px] shrink-0 border-r border-slate-200 bg-white lg:static lg:block`}
        >
          <div className="flex h-full flex-col justify-between p-4">
            <div>
              <button
                type="button"
                onClick={() => selectAssignment('overview')}
                className={`mb-4 flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                  selectedId === 'overview'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <LayoutGrid className="h-4 w-4 shrink-0" />
                <span>All 8 Assignments</span>
              </button>

              <p className="mb-2 px-3 text-xs font-semibold text-slate-500">
                Completed Projects
              </p>

              <nav className="space-y-1" aria-label="Assignments list">
                {ASSIGNMENTS.map((item) => {
                  const isActive = selectedId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectAssignment(item.id)}
                      className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-900'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span
                        className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${
                          isActive ? 'text-blue-600' : 'text-slate-400'
                        }`}
                      >
                        0{item.id}.
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">
                          {item.shortTitle}
                        </span>
                        <span className="block truncate text-xs text-slate-500">
                          {item.topic}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold text-slate-900">Export Complete Bundle</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Download all 8 standalone Vite + React projects in a single ZIP archive.
              </p>
              <button
                type="button"
                onClick={handleDownloadAll}
                disabled={exportingAll}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 disabled:opacity-60"
              >
                <FolderArchive className="h-3.5 w-3.5 text-blue-600" />
                {exportingAll ? 'Creating ZIP...' : 'Export All 8 Folders'}
              </button>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 p-5 sm:p-8">
          <div className="mx-auto max-w-[1160px]">
            {selectedId === 'overview' ? (
              <div className="space-y-6">
                <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Assignments 1 through 8 · Interactive Suite &amp; Runnable Exports
                    </p>
                    <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                      Completed React Assignments
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm text-slate-600">
                      Test every assignment live in the browser, inspect its JSX and CSS
                      source files, or download any project individually or as a complete ZIP
                      bundle.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadAll}
                    disabled={exportingAll}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap self-start sm:self-auto"
                  >
                    <FolderArchive className="h-4 w-4" />
                    {exportingAll ? 'Preparing Archive...' : 'Download All 8 Projects (.zip)'}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {ASSIGNMENTS.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
                    >
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          0{item.id}. {item.topic}
                        </p>
                        <h2 className="mt-1 text-lg font-bold text-slate-900">
                          {item.title}
                        </h2>
                        <p className="mt-2 text-sm text-slate-600">{item.summary}</p>

                        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-600">
                          {item.requirements.map((req) => (
                            <li key={req} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => selectAssignment(item.id, 'preview')}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 whitespace-nowrap"
                          >
                            <Play className="h-3.5 w-3.5" />
                            Run App
                          </button>
                          <button
                            type="button"
                            onClick={() => selectAssignment(item.id, 'source')}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                          >
                            <Code2 className="h-3.5 w-3.5" />
                            Code
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDownloadSingle(item.id)}
                          disabled={exportingSingleId === item.id}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 whitespace-nowrap"
                        >
                          <Download className="h-3.5 w-3.5" />
                          {exportingSingleId === item.id ? 'Bundling...' : 'Download .zip'}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ) : (
              activeAssignment && (
                <div className="space-y-6">
                  <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        0{activeAssignment.id}. {activeAssignment.topic}
                      </p>
                      <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                        {activeAssignment.title}
                      </h1>
                      <p className="mt-1 text-sm text-slate-600">
                        {activeAssignment.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
                        <button
                          type="button"
                          onClick={() => setViewMode('preview')}
                          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            viewMode === 'preview'
                              ? 'bg-white text-slate-900 shadow-sm'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <Play className="h-3.5 w-3.5" />
                          Live App
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewMode('source')}
                          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            viewMode === 'source'
                              ? 'bg-white text-slate-900 shadow-sm'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <Code2 className="h-3.5 w-3.5" />
                          Source Files ({activeAssignment.files.length})
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDownloadSingle(activeAssignment.id)}
                        disabled={exportingSingleId === activeAssignment.id}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap"
                      >
                        <Download className="h-3.5 w-3.5 text-blue-600" />
                        {exportingSingleId === activeAssignment.id
                          ? 'Packaging...'
                          : 'Download Project (.zip)'}
                      </button>
                    </div>
                  </div>

                  {viewMode === 'preview' ? (
                    renderAssignmentComponent(activeAssignment.id)
                  ) : (
                    <SourceCodeViewer
                      key={activeAssignment.id}
                      assignment={activeAssignment}
                    />
                  )}
                </div>
              )
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
