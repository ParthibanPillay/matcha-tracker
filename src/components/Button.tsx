import type { ButtonHTMLAttributes } from 'react';
import './Button.css';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
    size?: 'sm' | 'md'
    loading?: boolean
};

export function Button({ variant = 'primary', size = 'md', loading, disabled, children, ...rest }: Props) {
    return (
        <button
        {...rest}
        data-variant={variant}
        data-size={size}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        >
        {loading && <span className="btn-spinner" aria-hidden/>}
        {children}
        </button>
    );
}