import { useState } from 'react';
import PropTypes from 'prop-types';
import FieldLayout from './FieldLayout';

const Field = ({ label, type, validate, value, onChange }) => {
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const newValue = e.target.value;
    const newError = validate(newValue);
    setError(newError);
    onChange(newValue, newError);
  };

  return (
    <FieldLayout label={label} error={error}>
      <input type={type} value={value} onChange={handleChange} />
    </FieldLayout>
  );
};

Field.propTypes = {
  label: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  validate: PropTypes.func.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default Field;
