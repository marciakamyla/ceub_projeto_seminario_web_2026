import React from 'react';

export interface MaterializeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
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
    const variantClass = variant === 'primary' ? 'btn-primary-theme' : 'btn-secondary-theme';

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-busy={isLoading}
        className={`btn waves-effect ${sizeClass} ${variantClass} ${className}`}
        {...props}
      >
        {isLoading ? (
          <span className="flex items-center gap-2" role="status" aria-label="Processando...">
            <span
              style={{
                display: 'inline-block',
                width: '14px',
                height: '14px',
                border: '2px solid currentColor',
                borderTopColor: 'transparent',
                borderRadius: '50%',
                marginRight: '8px',
                animation: 'spin 0.6s linear infinite',
              }}
            />
            Processando...
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

MaterializeButton.displayName = 'MaterializeButton';
