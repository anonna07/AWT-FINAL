import { useCallback, useEffect, useState } from 'react';
import DashboardHeader from './components/DashboardHeader.jsx';
import StudentCard from './components/StudentCard.jsx';
import SearchBar from './components/SearchBar.jsx';
import SortControls from './components/SortControls.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import AddStudentForm from './components/AddStudentForm.jsx';
import Notification from './components/Notification.jsx';
import { useStudents } from './context/StudentContext.jsx';

function App() {
  // All shared state now comes from context — no prop drilling.
  const { visibleStudents, isLoading, query, resetData } = useStudents();
  const [notification, setNotification] = useState('');

  const dismissNotification = useCallback(() => setNotification(''), []);

  // Keep the browser tab title in sync with what's displayed.
  useEffect(() => {
    if (isLoading) {
      document.title = 'Dashboard — Loading...';
      return;
    }
    const count = visibleStudents.length;
    document.title = `Dashboard — ${count} ${count === 1 ? 'Student' : 'Students'}`;
  }, [visibleStudents.length, isLoading]);

  return (
    <div className="app" id="top">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and academic progress at a glance."
        navItems={['Overview', 'Students', 'Courses', 'Reports']}
      />

      <Notification message={notification} onDismiss={dismissNotification} />

      <main className="app__main">
        <AddStudentForm onSuccess={setNotification} />

        <div className="section-row">
          <h2 className="section-title">Enrolled Students</h2>
          {!isLoading && (
            <button type="button" className="btn-link" onClick={resetData}>
              ↺ Reset sample data
            </button>
          )}
        </div>

        {isLoading ? (
          <LoadingSpinner message="Fetching students..." />
        ) : (
          <>
            <div className="toolbar">
              <SearchBar />
              <SortControls />
            </div>

            {visibleStudents.length === 0 ? (
              <p className="empty-state">
                {query ? `No students match “${query}”.` : 'No students yet — add one above.'}
              </p>
            ) : (
              <section className="student-grid">
                {visibleStudents.map((student) => (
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
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
