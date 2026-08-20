import React from 'react';

const Input = ({ type = 'text', label, name, value, onChange, placeholder, className = '', required = false }) => {
  const baseClasses = 'w-full px-3 py-2 border border-border rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary';
  const inputTypes = ['text', 'email', 'tel', 'textarea', 'select'];

  if (!inputTypes.includes(type)) {
    throw new Error(`Invalid input type: ${type}. Valid types are: ${inputTypes.join(', ')}`);
  }

  const renderInput = () => {
    if (type === 'textarea') {
      return (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${baseClasses} ${className}`}
          required={required}
          rows="4"
        />
      );
    } else if (type === 'select') {
      return (
        <select
          name={name}
          value={value}
          onChange={onChange}
          className={`${baseClasses} ${className}`}
          required={required}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {React.Children.map(children, child => (
            React.cloneElement(child, {
              className: 'py-2 px-3 hover:bg-gray-100'
            })
          ))}
        </select>
      );
    } else {
      return (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`${baseClasses} ${className}`}
          required={required}
        />
      );
    }
  };

  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-text mb-1">
          {label}
        </label>
      )}
      {renderInput()}
    </div>
  );
};

export default Input;
