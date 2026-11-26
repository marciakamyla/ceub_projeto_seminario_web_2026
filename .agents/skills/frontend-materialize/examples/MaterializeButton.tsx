import React from 'react';

export interface MaterializeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'flat';
  size?: 'small' | 'medium' | 'large';
  isLoading?: boolean;
}

export const MaterializeButton = React.forwardRef<HTMLButtonElement, MaterializeButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'medium',
      isLoading = false,
      disabled,
      className = '',
      type = 'button',
      ...props
    },
    ref
  ) => {
    const sizeClass = size === 'large' ? 'btn-large' : size === 'small' ? 'btn-small' : '';
    const variantClass = variant === 'flat' ? 'btn-flat' : '';

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        className={`btn waves-effect waves-light ${sizeClass} ${variantClass} ${className}`}
        style={
          variant === 'primary'
            ? { backgroundColor: '#bf0087', color: '#ffffff' }
            : undefined
        }
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2" role="status">
            <svg
              className="animate-spin"
              style={{ width: '1rem', height: '1rem', marginRight: '0.5rem' }}
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.25" />
              <path fill="currentColor" opacity="0.75" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Carregando...
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

MaterializeButton.displayName = 'MaterializeButton';
