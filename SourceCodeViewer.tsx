import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2, FolderArchive } from 'lucide-react';
import { AssignmentMeta } from '../data/assignmentCatalog';
import {
  downloadSingleAssignmentZip,
  downloadSingleTextFile,
} from '../utils/exportZip';

interface SourceCodeViewerProps {
  assignment: AssignmentMeta;
}

export function SourceCodeViewer({ assignment }: SourceCodeViewerProps) {
  const [selectedFileIndex, setSelectedFileIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);

  const activeFile = assignment.files[selectedFileIndex] || assignment.files[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleDownloadAssignment = async () => {
    setDownloadingZip(true);
    try {
      await downloadSingleAssignmentZip(assignment);
    } finally {
      setDownloadingZip(false);
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900">
            Source Files · {assignment.folderName}
          </h3>
          <p className="text-xs text-slate-500">
            Standalone Vite + React project files ready to copy or download as a runnable ZIP.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              downloadSingleTextFile(activeFile.path, activeFile.content)
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            Download File
          </button>

          <button
            type="button"
            onClick={handleDownloadAssignment}
            disabled={downloadingZip}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-60 whitespace-nowrap"
          >
            <FolderArchive className="h-3.5 w-3.5" />
            {downloadingZip ? 'Packaging...' : `Download Assignment ${assignment.id} (.zip)`}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="border-b border-slate-200 bg-slate-50/50 p-3 lg:col-span-3 lg:border-b-0 lg:border-r">
          <p className="mb-2 px-2 text-xs font-semibold text-slate-500">
            Project Files ({assignment.files.length})
          </p>
          <ul className="space-y-1">
            {assignment.files.map((file, idx) => (
              <li key={file.path}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFileIndex(idx);
                    setCopied(false);
                  }}
                  className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left font-mono text-xs transition-colors ${
                    idx === selectedFileIndex
                      ? 'bg-blue-600 font-semibold text-white'
                      : 'text-slate-700 hover:bg-slate-200/70'
                  }`}
                >
                  <FileCode2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{file.path}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-9">
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-4 py-2.5 text-xs text-slate-300">
            <span className="font-mono">{activeFile.path}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Code
                </>
              )}
            </button>
          </div>
          <pre className="max-h-[540px] overflow-auto bg-slate-950 p-5 font-mono text-xs leading-relaxed text-slate-200">
            <code>{activeFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
