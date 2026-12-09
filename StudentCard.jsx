import React, { useState } from 'react';

function StudentCard({ student }) {
  const [imgError, setImgError] = useState(false);

  const initials = student.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300">
      <div className="flex items-start gap-4">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 flex items-center justify-center">
          {!imgError && student.photo ? (
            <img
              src={student.photo}
              alt={`${student.name} portrait`}
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="text-sm font-bold text-slate-600">{initials}</span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-500 font-mono tabular-nums">
            {student.rollNumber}
          </p>
          <h3 className="mt-0.5 truncate text-base font-bold text-slate-900">
            {student.name}
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            {student.department} · {student.semester}
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-slate-100 pt-4 text-xs">
        <div>
          <span className="block text-slate-500">Department</span>
          <span className="mt-0.5 block font-semibold text-slate-800 truncate">
            {student.departmentShort}
          </span>
        </div>
        <div>
          <span className="block text-slate-500">Semester</span>
          <span className="mt-0.5 block font-semibold text-slate-800 tabular-nums">
            {student.semester}
          </span>
        </div>
        <div className="text-right">
          <span className="block text-slate-500">CGPA</span>
          <span
            className={`mt-0.5 block font-mono text-sm font-bold tabular-nums ${
              student.cgpa >= 9.0
                ? 'text-emerald-700'
                : student.cgpa >= 8.0
                ? 'text-blue-700'
                : 'text-slate-800'
            }`}
          >
            {student.cgpa.toFixed(2)}
          </span>
        </div>
      </div>
    </article>
  );
}

export default StudentCard;
