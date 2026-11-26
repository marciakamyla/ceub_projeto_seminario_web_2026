import React, { useId } from 'react';

export interface MaterializeInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helperText?: string;
}

export const MaterializeInput = React.forwardRef<HTMLInputElement, MaterializeInputProps>(
  (
    {
      label,
      error,
      helperText,
      id: customId,
      value,
      className = '',
      type = 'text',
      required,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = customId || generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;
    const hasValue = value !== undefined && value !== '';

    return (
      <div className="input-field col s12 custom-input-field">
        <input
          ref={ref}
          id={inputId}
          type={type}
          value={value}
          required={required}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`validate ${error ? 'invalid' : ''} ${className}`}
          {...props}
        />
        <label htmlFor={inputId} className={hasValue ? 'active' : ''}>
          {label} {required && <span aria-hidden="true" style={{ color: '#43054E', fontWeight: 'bold' }}>*</span>}
        </label>
        {error && (
          <span id={errorId} role="alert" className="helper-text error-message">
            {error}
          </span>
        )}
        {!error && helperText && (
          <span id={helperId} className="helper-text" style={{ color: '#64748b' }}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

MaterializeInput.displayName = 'MaterializeInput';
