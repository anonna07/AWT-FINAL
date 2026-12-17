import DashboardHeader from './components/DashboardHeader.jsx';
import StudentCard from './components/StudentCard.jsx';
import { students } from './data/students.js';

function App() {
  const averageGpa = (
    students.reduce((sum, s) => sum + s.gpa, 0) / students.length
  ).toFixed(2);

  return (
    <div className="app" id="top">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and academic progress at a glance."
        navItems={['Overview', 'Students', 'Courses', 'Reports']}
        totalStudents={students.length}
        averageGpa={averageGpa}
      />

      <main className="app__main">
        <h2 className="section-title">Enrolled Students</h2>
        <section className="student-grid">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              id={student.id}
              name={student.name}
              avatar={student.avatar}
              gpa={student.gpa}
              major={student.major}
              courses={student.courses}
            />
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
