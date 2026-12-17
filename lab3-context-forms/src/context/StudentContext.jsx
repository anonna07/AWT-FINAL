import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { students as studentSeed } from '../data/students.js';

const StudentContext = createContext(null);

const STORAGE_KEY = 'student-dashboard:students';
const FAVORITES_KEY = 'student-dashboard:favorites';

/** Read JSON from localStorage; returns null when missing/corrupt. */
function readStorage(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function StudentProvider({ children }) {
  // ---- Rehydrate from localStorage on first render (Task 5) ----
  const [students, setStudents] = useState(() => readStorage(STORAGE_KEY) ?? []);
  const [isLoading, setIsLoading] = useState(() => readStorage(STORAGE_KEY) === null);
  const [favoriteIds, setFavoriteIds] = useState(() => readStorage(FAVORITES_KEY) ?? []);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // ---- Simulated API fetch — only when nothing is saved yet ----
  useEffect(() => {
    if (!isLoading) return undefined;
    const timer = setTimeout(() => {
      setStudents(studentSeed);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [isLoading]);

  // ---- Persist students + favorites whenever they change ----
  useEffect(() => {
    if (isLoading) return; // don't overwrite storage with the empty initial list
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      /* ignore quota / privacy-mode errors */
    }
  }, [students, isLoading]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch {
      /* ignore */
    }
  }, [favoriteIds]);

  // ---- Actions ----
  const addStudent = useCallback((student) => {
    setStudents((prev) => [...prev, student]);
  }, []);

  const removeStudent = useCallback((id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    setFavoriteIds((prev) => prev.filter((x) => x !== id));
  }, []);

  const toggleFavorite = useCallback((id) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const resetData = useCallback(() => {
    // Handy for demos: wipe saved data and re-run the simulated fetch.
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(FAVORITES_KEY);
    } catch {
      /* ignore */
    }
    setStudents([]);
    setFavoriteIds([]);
    setIsLoading(true);
  }, []);

  // ---- Derived data: filter, then sort ----
  const visibleStudents = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? students.filter(
          (s) => s.name.toLowerCase().includes(q) || s.major.toLowerCase().includes(q)
        )
      : students;

    const sorted = [...filtered];
    if (sortBy === 'name') sorted.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'gpa') sorted.sort((a, b) => b.gpa - a.gpa);
    return sorted;
  }, [students, query, sortBy]);

  const averageGpa = students.length
    ? (students.reduce((sum, s) => sum + s.gpa, 0) / students.length).toFixed(2)
    : '—';

  const value = useMemo(
    () => ({
      students,
      visibleStudents,
      isLoading,
      query,
      setQuery,
      sortBy,
      setSortBy,
      favoriteIds,
      toggleFavorite,
      addStudent,
      removeStudent,
      resetData,
      averageGpa,
    }),
    [
      students,
      visibleStudents,
      isLoading,
      query,
      sortBy,
      favoriteIds,
      toggleFavorite,
      addStudent,
      removeStudent,
      resetData,
      averageGpa,
    ]
  );

  return <StudentContext.Provider value={value}>{children}</StudentContext.Provider>;
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useStudents() {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error('useStudents must be used inside <StudentProvider>');
  return ctx;
}

export default StudentContext;
