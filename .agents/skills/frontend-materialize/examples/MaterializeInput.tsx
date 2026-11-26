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
      <div className="input-field col s12">
        <input
          ref={ref}
          id={inputId}
          type={type}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`validate ${error ? 'invalid' : ''} ${className}`}
          {...props}
        />
        <label htmlFor={inputId} className={hasValue ? 'active' : ''}>
          {label} {props.required && <span aria-hidden="true" style={{ color: '#bf0087' }}>*</span>}
        </label>
        {error && (
          <span id={errorId} role="alert" className="helper-text error-text" style={{ color: '#c2185b' }}>
            {error}
          </span>
        )}
        {!error && helperText && (
          <span id={helperId} className="helper-text text-muted">
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

MaterializeInput.displayName = 'MaterializeInput';
