import React, { useMemo, useState } from 'react';
import PortalHeader from './components/PortalHeader.jsx';
import StudentList from './components/StudentList.jsx';
import PortalFooter from './components/PortalFooter.jsx';

const INITIAL_STUDENTS = [
  {
    rollNumber: 'CS22B014',
    name: 'Meera Krishnan',
    department: 'Computer Science',
    departmentShort: 'CSE',
    semester: 'Sem 6',
    cgpa: 9.42,
    photo: '/src/assets/images/student_portrait_1_1796483365810.jpg',
  },
  {
    rollNumber: 'ME22B031',
    name: 'Rohan Malhotra',
    department: 'Mechanical Engineering',
    departmentShort: 'ME',
    semester: 'Sem 6',
    cgpa: 8.35,
    photo: '/src/assets/images/student_portrait_2_1796483366392.jpg',
  },
  {
    rollNumber: 'EE23B008',
    name: 'Nadia Al-Mansoor',
    department: 'Electrical Engineering',
    departmentShort: 'EEE',
    semester: 'Sem 4',
    cgpa: 9.18,
    photo: '/src/assets/images/student_portrait_3_1796483366544.jpg',
  },
  {
    rollNumber: 'DS22B027',
    name: 'Ethan Chen',
    department: 'Data Science',
    departmentShort: 'DS',
    semester: 'Sem 6',
    cgpa: 8.87,
    photo: '/src/assets/images/student_portrait_4_1796483366364.jpg',
  },
  {
    rollNumber: 'CS23B042',
    name: 'Sofia Lindqvist',
    department: 'Computer Science',
    departmentShort: 'CSE',
    semester: 'Sem 4',
    cgpa: 9.64,
    photo: '/src/assets/images/student_portrait_5_1796483366916.jpg',
  },
];

function Assignment2App() {
  const [sortOrder, setSortOrder] = useState('default');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  const departments = useMemo(
    () => Array.from(new Set(INITIAL_STUDENTS.map((s) => s.department))),
    []
  );

  const visibleStudents = useMemo(() => {
    const filtered =
      departmentFilter === 'All'
        ? [...INITIAL_STUDENTS]
        : INITIAL_STUDENTS.filter((s) => s.department === departmentFilter);

    if (sortOrder === 'cgpa-desc') {
      return filtered.sort((a, b) => b.cgpa - a.cgpa);
    }
    if (sortOrder === 'cgpa-asc') {
      return filtered.sort((a, b) => a.cgpa - b.cgpa);
    }
    return filtered;
  }, [sortOrder, departmentFilter]);

  const averageCgpa = useMemo(() => {
    if (visibleStudents.length === 0) return '0.00';
    const sum = visibleStudents.reduce((acc, s) => acc + s.cgpa, 0);
    return (sum / visibleStudents.length).toFixed(2);
  }, [visibleStudents]);

  const highestCgpa = useMemo(() => {
    if (visibleStudents.length === 0) return '0.00';
    return Math.max(...visibleStudents.map((s) => s.cgpa)).toFixed(2);
  }, [visibleStudents]);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
      <PortalHeader
        totalCount={visibleStudents.length}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        departmentFilter={departmentFilter}
        departments={departments}
        onDepartmentChange={setDepartmentFilter}
      />

      <main className="p-6">
        <StudentList students={visibleStudents} />
      </main>

      <PortalFooter
        count={visibleStudents.length}
        averageCgpa={averageCgpa}
        highestCgpa={highestCgpa}
      />
    </div>
  );
}

export default Assignment2App;
