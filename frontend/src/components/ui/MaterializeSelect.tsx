import React, { useId } from 'react';

export interface OptionItem {
  value: string;
  label: string;
}

export interface MaterializeSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: OptionItem[];
  error?: string;
  helperText?: string;
  placeholder?: string;
}

export const MaterializeSelect = React.forwardRef<HTMLSelectElement, MaterializeSelectProps>(
  (
    {
      label,
      options,
      error,
      helperText,
      id: customId,
      value,
      className = '',
      required,
      placeholder = 'Selecione uma opção',
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const selectId = customId || generatedId;
    const errorId = `${selectId}-error`;
    const helperId = `${selectId}-helper`;

    return (
      <div className="input-field col s12 custom-input-field" style={{ marginBottom: '1.25rem' }}>
        <label
          htmlFor={selectId}
          className="active"
          style={{
            position: 'static',
            display: 'block',
            fontSize: '0.9rem',
            color: '#1e293b',
            fontWeight: 600,
            marginBottom: '0.35rem',
          }}
        >
          {label} {required && <span aria-hidden="true" style={{ color: '#43054E', fontWeight: 'bold' }}>*</span>}
        </label>

        <select
          ref={ref}
          id={selectId}
          value={value}
          required={required}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={`browser-default custom-select ${error ? 'invalid' : ''} ${className}`}
          style={{
            width: '100%',
            height: '44px',
            padding: '0 0.75rem',
            borderRadius: '6px',
            border: `1px solid ${error ? '#c2185b' : '#cbd5e1'}`,
            backgroundColor: '#ffffff',
            fontSize: '0.95rem',
            color: '#1e293b',
            outline: 'none',
          }}
          {...props}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {error && (
          <span id={errorId} role="alert" className="helper-text error-message" style={{ color: '#c2185b', fontSize: '0.8rem', fontWeight: 600, marginTop: '4px', display: 'block' }}>
            {error}
          </span>
        )}
        {!error && helperText && (
          <span id={helperId} className="helper-text" style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>
            {helperText}
          </span>
        )}
      </div>
    );
  }
);

MaterializeSelect.displayName = 'MaterializeSelect';
