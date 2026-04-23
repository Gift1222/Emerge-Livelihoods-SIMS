import { ReactNode, ButtonHTMLAttributes } from 'react';

interface BrandButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export default function BrandButton({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: BrandButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all';

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  };

  const variantStyles = {
    primary: {
      backgroundColor: '#4C808A',
      color: '#ffffff',
      border: 'none',
    },
    secondary: {
      backgroundColor: '#3B4167',
      color: '#ffffff',
      border: 'none',
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#4C808A',
      border: '2px solid #4C808A',
    },
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (props.disabled) return;

    if (variant === 'primary') {
      e.currentTarget.style.backgroundColor = '#3A6570';
    } else if (variant === 'secondary') {
      e.currentTarget.style.backgroundColor = '#2C3150';
    } else if (variant === 'outline') {
      e.currentTarget.style.backgroundColor = '#E8F1F3';
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (props.disabled) return;

    if (variant === 'primary') {
      e.currentTarget.style.backgroundColor = '#4C808A';
    } else if (variant === 'secondary') {
      e.currentTarget.style.backgroundColor = '#3B4167';
    } else if (variant === 'outline') {
      e.currentTarget.style.backgroundColor = 'transparent';
    }
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${className}`}
      style={{
        ...variantStyles[variant],
        opacity: props.disabled ? 0.5 : 1,
        cursor: props.disabled ? 'not-allowed' : 'pointer',
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </button>
  );
}
