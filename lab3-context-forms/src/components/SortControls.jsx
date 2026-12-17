import { useStudents } from '../context/StudentContext.jsx';

export const SORT_OPTIONS = [
  { key: 'default', label: 'Default' },
  { key: 'name', label: 'Name (A–Z)' },
  { key: 'gpa', label: 'GPA (High → Low)' },
];

function SortControls() {
  const { sortBy, setSortBy } = useStudents();

  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span className="sort-controls__label">Sort:</span>
      {SORT_OPTIONS.map((option) => (
        <button
          key={option.key}
          type="button"
          className={`sort-controls__btn ${sortBy === option.key ? 'is-active' : ''}`}
          onClick={() => setSortBy(option.key)}
          aria-pressed={sortBy === option.key}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default SortControls;
