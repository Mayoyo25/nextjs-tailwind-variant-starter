// ✅ DO THIS - Clean, maintainable, professional

import React from 'react'
import clsx from 'clsx'

// 📝 TYPES: Define what variants and sizes are allowed
type ButtonVariant = 'primary' | 'secondary' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

// 🎨 STYLE MAPS: All possible styles defined ONCE
// This is the secret sauce - declare your styles upfront
const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
  secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'py-1 px-3 text-sm',
  md: 'py-2 px-4 text-base',
  lg: 'py-3 px-6 text-lg',
}

// ⚡ COMPONENT: Props interface
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
}

// ⚡ COMPONENT: The actual Button
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  isLoading,
  className,
  children,
  ...props
}) => {
  // This is where clsx does its magic
  const classes = clsx(
    // 1. Base styles (always applied)
    'transition-all duration-200 ease-in-out font-semibold rounded-md focus:outline-none focus:ring-2',

    // 2. Variant and size (simple lookups - no ternaries!)
    variantStyles[variant],
    sizeStyles[size],

    // 3. Conditional states (clean object syntax)
    {
      'opacity-50 cursor-not-allowed': props.disabled || isLoading,
      'animate-pulse': isLoading,
    },

    // 4. User overrides (always last so they can override defaults)
    className
  )

  return (
    <button
      className={classes}
      disabled={props.disabled || isLoading}
      {...props}
    >
      {isLoading ? 'Loading...' : children}
    </button>
  )
}
