import PropTypes from 'prop-types';
import CourseTag from './CourseTag.jsx';
import StatBadge from './StatBadge.jsx';
import { useStudents } from '../context/StudentContext.jsx';

function StudentCard({ name, id, avatar, gpa, major, courses }) {
  const { favoriteIds, toggleFavorite, removeStudent } = useStudents();
  const isFavorite = favoriteIds.includes(id);

  const handleRemove = () => {
    if (window.confirm(`Remove ${name} from the dashboard?`)) {
      removeStudent(id);
    }
  };

  return (
    <article className={`student-card ${isFavorite ? 'is-favorite' : ''}`}>
      <button
        type="button"
        className={`favorite-btn ${isFavorite ? 'is-on' : ''}`}
        onClick={() => toggleFavorite(id)}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? `Remove ${name} from favorites` : `Add ${name} to favorites`}
        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <div className="student-card__top">
        <div className="student-card__avatar" aria-hidden="true">{avatar}</div>
        <div>
          <h3 className="student-card__name">{name}</h3>
          <p className="student-card__meta">ID: {id}</p>
          <p className="student-card__major">{major}</p>
        </div>
      </div>

      <div className="student-card__stats">
        <StatBadge label="GPA" value={gpa.toFixed(1)} />
      </div>

      <div className="student-card__courses">
        {courses.map((course) => (
          <CourseTag
            key={course.courseName}
            courseName={course.courseName}
            color={course.color}
          />
        ))}
      </div>

      <button type="button" className="remove-btn" onClick={handleRemove}>
        🗑 Remove Student
      </button>
    </article>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseName: PropTypes.string.isRequired,
      color: PropTypes.string,
    })
  ),
};

StudentCard.defaultProps = {
  courses: [],
};

export default StudentCard;
