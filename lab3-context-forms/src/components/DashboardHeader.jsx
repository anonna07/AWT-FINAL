import PropTypes from 'prop-types';
import StatBadge from './StatBadge.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useStudents } from '../context/StudentContext.jsx';

function DashboardHeader({ title, tagline, navItems }) {
  const { theme, toggleTheme } = useTheme();
  const { students, averageGpa, favoriteIds } = useStudents();

  return (
    <header className="dashboard-header">
      <div className="dashboard-header__top">
        <div>
          <h1 className="dashboard-header__title">{title}</h1>
          <p className="dashboard-header__tagline">{tagline}</p>
        </div>
        <div className="dashboard-header__right">
          <div className="dashboard-header__stats">
            <StatBadge label="Students" value={students.length} />
            <StatBadge label="Avg GPA" value={averageGpa} />
            <StatBadge label="★ Favorites" value={favoriteIds.length} />
          </div>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>
      </div>

      <nav className="dashboard-header__nav" aria-label="Main navigation">
        <ul>
          {navItems.map((item, index) => (
            <li key={item}>
              <a href="#top" className={index === 0 ? 'is-active' : ''}>
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

DashboardHeader.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string.isRequired,
  navItems: PropTypes.arrayOf(PropTypes.string),
};

DashboardHeader.defaultProps = {
  navItems: [],
};

export default DashboardHeader;
