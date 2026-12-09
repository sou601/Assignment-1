import React from 'react';

function PortalFooter({ averageCgpa, highestCgpa, count }) {
  return (
    <footer className="flex flex-col gap-2 border-t border-slate-200 bg-white px-6 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
      <span>Student Information Portal · Data passed strictly via React Props</span>
      <div className="flex items-center gap-4 font-mono tabular-nums">
        <span>Count: {count}</span>
        <span>·</span>
        <span>Avg CGPA: {averageCgpa}</span>
        <span>·</span>
        <span>Top CGPA: {highestCgpa}</span>
      </div>
    </footer>
  );
}

export default PortalFooter;
