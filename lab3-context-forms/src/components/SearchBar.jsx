import PropTypes from 'prop-types';
import { useStudents } from '../context/StudentContext.jsx';

function SearchBar({ placeholder }) {
  const { query, setQuery } = useStudents();

  return (
    <div className="search-bar">
      <span className="search-bar__icon" aria-hidden="true">🔍</span>
      <input
        type="text"
        className="search-bar__input"
        value={query}
        placeholder={placeholder}
        aria-label="Search students"
        onChange={(e) => setQuery(e.target.value)}
      />
      {query && (
        <button
          type="button"
          className="search-bar__clear"
          onClick={() => setQuery('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}

SearchBar.propTypes = {
  placeholder: PropTypes.string,
};

SearchBar.defaultProps = {
  placeholder: 'Search by name or major...',
};

export default SearchBar;
