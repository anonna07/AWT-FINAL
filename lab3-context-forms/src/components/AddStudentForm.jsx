import { useState } from 'react';
import PropTypes from 'prop-types';
import { useStudents } from '../context/StudentContext.jsx';

const INITIAL_VALUES = { name: '', id: '', major: '', gpa: '', courses: '' };

const AVATARS = ['🧑‍🎓', '👩‍🎓', '👨‍🎓', '🧑‍💻', '👩‍🔬', '🧑‍🏫'];
const TAG_COLORS = ['#6366f1', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

function validate(values, existingIds) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Full name is required.';
  }

  const id = values.id.trim();
  if (!id) {
    errors.id = 'Student ID is required.';
  } else if (!/^\d+$/.test(id)) {
    errors.id = 'Student ID must be numeric.';
  } else if (existingIds.includes(id)) {
    errors.id = 'This Student ID already exists.';
  }

  if (!values.major.trim()) {
    errors.major = 'Major is required.';
  }

  const gpaText = values.gpa.trim();
  if (gpaText === '') {
    errors.gpa = 'GPA is required.';
  } else {
    const gpa = Number(gpaText);
    if (Number.isNaN(gpa)) {
      errors.gpa = 'GPA must be a number.';
    } else if (gpa < 0 || gpa > 4) {
      errors.gpa = 'GPA must be between 0 and 4.0.';
    }
  }

  return errors;
}

function AddStudentForm({ onSuccess }) {
  const { students, addStudent } = useStudents();
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const foundErrors = validate(
      values,
      students.map((s) => s.id)
    );
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    const courses = values.courses
      .split(',')
      .map((c) => c.trim())
      .filter(Boolean)
      .map((courseName, i) => ({
        courseName,
        color: TAG_COLORS[i % TAG_COLORS.length],
      }));

    const newStudent = {
      id: values.id.trim(),
      name: values.name.trim(),
      major: values.major.trim(),
      gpa: Number(values.gpa),
      avatar: AVATARS[students.length % AVATARS.length],
      credits: 0,
      courses,
    };

    addStudent(newStudent);
    setValues(INITIAL_VALUES); 
    setErrors({});
    onSuccess(`${newStudent.name} was added successfully!`);
  };

  const field = (name, label, props = {}) => (
    <div className={`form-field ${errors[name] ? 'has-error' : ''}`}>
      <label htmlFor={`student-${name}`}>{label}</label>
      <input
        id={`student-${name}`}
        name={name}
        value={values[name]}
        onChange={handleChange}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `student-${name}-error` : undefined}
        {...props}
      />
      {errors[name] && (
        <p className="form-error" id={`student-${name}-error`} role="alert">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form className="add-student-form" onSubmit={handleSubmit} noValidate>
      <h2 className="section-title">Add New Student</h2>
      <div className="form-grid">
        {field('name', 'Full Name', { type: 'text', placeholder: 'e.g. mr. meow' })}
        {field('id', 'Student ID', { type: 'text', inputMode: 'numeric', placeholder: 'e.g. 2024010' })}
        {field('major', 'Major', { type: 'text', placeholder: 'e.g. Physics' })}
        {field('gpa', 'GPA (0 – 4.0)', { type: 'text', inputMode: 'decimal', placeholder: 'e.g. 3.5' })}
        {field('courses', 'Courses (comma-separated)', {
          type: 'text',
          placeholder: 'e.g. Mechanics, Optics',
        })}
      </div>
      <button type="submit" className="btn-primary">
        ＋ Add Student
      </button>
    </form>
  );
}

AddStudentForm.propTypes = {
  onSuccess: PropTypes.func,
};

AddStudentForm.defaultProps = {
  onSuccess: () => {},
};

export default AddStudentForm;
