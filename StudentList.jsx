import React from 'react';
import StudentCard from './StudentCard.jsx';

function StudentList({ students }) {
  if (!students || students.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-sm font-semibold text-slate-800">
          No students match the selected department filter.
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Select &ldquo;All Departments&rdquo; above to display the full roster.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {students.map((student) => (
        <StudentCard key={student.rollNumber} student={student} />
      ))}
    </div>
  );
}

export default StudentList;
