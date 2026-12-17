import PropTypes from 'prop-types';
import StatBadge from './StatBadge.jsx';

function DashboardHeader({
  title,
  tagline,
  navItems,
  totalStudents,
  averageGpa,
  favoritesCount,
}) {
  return (
    <header className="dashboard-header">
      <div className="dashboard-header__top">
        <div>
          <h1 className="dashboard-header__title">{title}</h1>
          <p className="dashboard-header__tagline">{tagline}</p>
        </div>
        <div className="dashboard-header__stats">
          <StatBadge label="Students" value={totalStudents} />
          <StatBadge label="Avg GPA" value={averageGpa} />
          <StatBadge label="★ Favorites" value={favoritesCount} />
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
  totalStudents: PropTypes.number.isRequired,
  averageGpa: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  favoritesCount: PropTypes.number,
};

DashboardHeader.defaultProps = {
  navItems: [],
  favoritesCount: 0,
};

export default DashboardHeader;
