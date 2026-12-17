import { useEffect } from 'react';
import PropTypes from 'prop-types';

function Notification({ message, onDismiss, duration }) {
  useEffect(() => {
    if (!message) return undefined;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer); // restart cleanly if a new message arrives
  }, [message, onDismiss, duration]);

  if (!message) return null;

  return (
    <div className="notification" role="status" aria-live="polite">
      <span>✅ {message}</span>
      <button type="button" onClick={onDismiss} aria-label="Dismiss notification">
        ✕
      </button>
    </div>
  );
}

Notification.propTypes = {
  message: PropTypes.string,
  onDismiss: PropTypes.func.isRequired,
  duration: PropTypes.number,
};

Notification.defaultProps = {
  message: '',
  duration: 3000,
};

export default Notification;
