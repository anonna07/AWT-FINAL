import PropTypes from 'prop-types';

export const SORT_OPTIONS = [
  { key: 'default', label: 'Default' },
  { key: 'name', label: 'Name (A–Z)' },
  { key: 'gpa', label: 'GPA (High → Low)' },
];

function SortControls({ sortBy, onSortChange }) {
  return (
    <div className="sort-controls" role="group" aria-label="Sort students">
      <span className="sort-controls__label">Sort:</span>
      {SORT_OPTIONS.map((option) => (
        <button
          key={option.key}
          type="button"
          className={`sort-controls__btn ${sortBy === option.key ? 'is-active' : ''}`}
          onClick={() => onSortChange(option.key)}
          aria-pressed={sortBy === option.key}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

SortControls.propTypes = {
  sortBy: PropTypes.oneOf(['default', 'name', 'gpa']).isRequired,
  onSortChange: PropTypes.func.isRequired,
};

export default SortControls;
