import React from 'react';
import StudentLists from './components/StudentLists';
import Header from './components/Header';
import Footer from './components/Footer';
import DirectoryStats from './components/DirectoryStats';
import './App.css';
import './StudentCard.css';

const sampleStudents = [
  { id: 1, name: 'Aisha Khan', rollNumber: 'S101', course: 'Computer Science', email: 'aisha@example.com', skills: ['JavaScript', 'React'], isActive: true },
  { id: 2, name: 'Bilal Ahmed', rollNumber: 'S102', course: 'Information Systems', email: 'bilal@example.com', skills: ['Python', 'Django'], isActive: true },
  { id: 3, name: 'Chandni Roy', rollNumber: 'S103', course: 'Software Eng', email: 'chandni@example.com', skills: ['Java', 'Spring'], isActive: false },
  { id: 4, name: 'Deepak Patel', rollNumber: 'S104', course: 'Data Science', email: 'deepak@example.com', skills: ['Python', 'Pandas'], isActive: false }
];

export default function App() {
  const activeStudents = sampleStudents.filter(s => s.isActive);
  const alumniStudents = sampleStudents.filter(s => !s.isActive);

  return (
    <div className="app-root">
      <Header title="Student Directory" subtitle="Cohort 2025" author="Shabab" />

      <main className="main-content">
        <DirectoryStats allStudents={sampleStudents} activeCount={activeStudents.length} alumniCount={alumniStudents.length} />
        <StudentLists activeStudents={activeStudents} alumniStudents={alumniStudents} />
      </main>

      <Footer institute="Open Institute" contact="contact@example.com" year={2025} />
    </div>
  );
}
