// ❌ components/ui/BadButton.tsx - The WRONG way (what you're doing now)

interface BadButtonProps {
  variant?: 'primary' | 'secondary' | 'danger'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
  children: React.ReactNode
  onClick?: () => void
}

export function BadButton({
  variant,
  size,
  disabled,
  children,
  onClick,
}: BadButtonProps) {
  const btnClasses = `transition duration-200 ease-in-out font-semibold rounded-md ${
    disabled ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg'
  } ${
    variant === 'primary'
      ? 'bg-indigo-600 text-white'
      : variant === 'secondary'
      ? 'bg-gray-200 text-gray-800'
      : variant === 'danger'
      ? 'bg-red-600 text-white'
      : 'bg-gray-100 text-gray-600'
  } ${
    size === 'large'
      ? 'py-3 px-6 text-lg'
      : size === 'medium'
      ? 'py-2 px-4 text-base'
      : 'py-1 px-3 text-sm'
  }`

  return (
    <button className={btnClasses} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
