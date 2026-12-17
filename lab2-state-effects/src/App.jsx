import { useEffect, useMemo, useState } from 'react';
import DashboardHeader from './components/DashboardHeader.jsx';
import StudentCard from './components/StudentCard.jsx';
import SearchBar from './components/SearchBar.jsx';
import SortControls from './components/SortControls.jsx';
import LoadingSpinner from './components/LoadingSpinner.jsx';
import { students as studentSeed } from './data/students.js';

function App() {
  const [students, setStudents] = useState([]);       
  const [isLoading, setIsLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favoriteIds, setFavoriteIds] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(studentSeed);
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const visibleStudents = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = q
      ? students.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.major.toLowerCase().includes(q)
        )
      : students;

    const sorted = [...filtered];
    if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'gpa') {
      sorted.sort((a, b) => b.gpa - a.gpa);
    }
    return sorted;
  }, [students, query, sortBy]);

  useEffect(() => {
    if (isLoading) {
      document.title = 'Dashboard — Loading...';
      return;
    }
    const count = visibleStudents.length;
    document.title = `Dashboard — ${count} ${count === 1 ? 'Student' : 'Students'}`;
  }, [visibleStudents.length, isLoading]);

  const handleFavoriteChange = (id, isFav) => {
    setFavoriteIds((prev) =>
      isFav ? (prev.includes(id) ? prev : [...prev, id]) : prev.filter((x) => x !== id)
    );
  };

  const averageGpa = students.length
    ? (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2)
    : '—';

  return (
    <div className="app" id="top">
      <DashboardHeader
        title="Student Dashboard"
        tagline="Track students, courses and academic progress at a glance."
        navItems={['Overview', 'Students', 'Courses', 'Reports']}
        totalStudents={students.length}
        averageGpa={averageGpa}
        favoritesCount={favoriteIds.length}
      />

      <main className="app__main">
        <h2 className="section-title">Enrolled Students</h2>

        {isLoading ? (
          <LoadingSpinner message="Fetching students..." />
        ) : (
          <>
            <div className="toolbar">
              <SearchBar value={query} onChange={setQuery} />
              <SortControls sortBy={sortBy} onSortChange={setSortBy} />
            </div>

            {visibleStudents.length === 0 ? (
              <p className="empty-state">No students match “{query}”.</p>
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
                    onFavoriteChange={handleFavoriteChange}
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
