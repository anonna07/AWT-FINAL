import PropTypes from 'prop-types';
import CourseTag from './CourseTag.jsx';
import StatBadge from './StatBadge.jsx';

function StudentCard({ name, id, avatar, gpa, major, courses }) {
  return (
    <article className="student-card">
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
