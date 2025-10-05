import PropTypes from 'prop-types';

const FieldLayout = ({ label, error, children }) => (
  <div className="field">
    <label>{label}</label>
    {children}
    {error && <div className="error">{error}</div>}
  </div>
);

FieldLayout.propTypes = {
  label: PropTypes.string.isRequired,
  error: PropTypes.string,
  children: PropTypes.node.isRequired,
};
export default FieldLayout;
