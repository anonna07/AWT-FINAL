import PropTypes from 'prop-types';

function CourseTag({ courseName, color }) {
  return (
    <span
      className="course-tag"
      style={{ '--tag-color': color }}
    >
      {courseName}
    </span>
  );
}

CourseTag.propTypes = {
  courseName: PropTypes.string.isRequired,
  color: PropTypes.string,
};

CourseTag.defaultProps = {
  color: '#6366f1',
};

export default CourseTag;
