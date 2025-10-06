import React from 'react';
import PropTypes from 'prop-types';

export const FormInput = ({ 
  label, 
  name, 
  value, 
  onChange, 
  type = 'text', 
  placeholder, 
  required = false,
  className = 'input-field'
}) => (
  <div className="input-group">
    <label className="input-label">{label}</label>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={className}
      required={required}
    />
  </div>
);

export const FormTextarea = ({ 
  label, 
  name, 
  value, 
  onChange, 
  placeholder, 
  rows = 4,
  required = false,
  className = 'textarea-field'
}) => (
  <div className="input-group">
    <label className="input-label">{label}</label>
    <textarea
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={className}
      rows={rows}
      required={required}
    />
  </div>
);

export const Button = ({ 
  children, 
  onClick, 
  type = 'button', 
  className = 'submit-button', 
  disabled = false,
  loading = false
}) => (
  <button 
    type={type}
    onClick={onClick}
    className={`${className} ${loading ? 'loading' : ''}`}
    disabled={disabled || loading}
  >
    {loading ? 'Processing...' : children}
  </button>
);

export const ActionButton = ({ 
  children, 
  onClick, 
  variant = 'primary',
  className = ''
}) => {
  const baseClass = variant === 'danger' ? 'delete-btn' : 'view-btn';
  return (
    <button 
      onClick={onClick}
      className={`${baseClass} ${className}`}
      type="button"
    >
      {children}
    </button>
  );
};

FormInput.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  type: PropTypes.string,
  placeholder: PropTypes.string,
  required: PropTypes.bool,
  className: PropTypes.string
};

FormTextarea.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  rows: PropTypes.number,
  required: PropTypes.bool,
  className: PropTypes.string
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  className: PropTypes.string,
  disabled: PropTypes.bool,
  loading: PropTypes.bool
};

ActionButton.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func.isRequired,
  variant: PropTypes.oneOf(['primary', 'danger']),
  className: PropTypes.string
};