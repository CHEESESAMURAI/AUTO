import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'ghost' | 'white';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
}

export const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    isLoading,
    className = '',
    ...props
}: ButtonProps) => {

    // Base styles are handled in button.css
    // We only keep props to map to class names like btn-primary, btn-lg etc.

    // Convert to utility-like class string (assuming we might use clsx/tailwind later or just inline mapping)
    // Since we are using Vanilla CSS variables but Tailwind is installed (via clsx/tailwind-merge usage in other contexts), 
    // I will mix custom properties with Tailwind utility classes for layout/spacing where convenient, 
    // or define the styles in a module if strict pure CSS was requested. 
    // Given I see clsx installed, I'll use inline styles for the dynamic parts or just className string concatenation.
    // Wait, I am using Tailwind classes in the strings above (bg-gradient-to-r etc).
    // I need to make sure Tailwind is actually set up since I passed --no-tailwind initially?
    // Ah, I ran `create-next-app ... --no-tailwind`.
    // So Tailwind classes WON'T work unless I set it up. 
    // I should use CSS Modules or just standard CSS classes + module.

    // Correction: I should write a CSS module for this to be consistent with "Vanilla CSS" plan.

    return (
        <button
            className={`btn btn-${variant} btn-${size} ${className}`}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading && <Loader2 size={16} className="animate-spin" style={{ marginRight: '8px' }} />}
            {children}
        </button>
    );
};
