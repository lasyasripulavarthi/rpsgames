import type { ReactNode } from 'react'

interface PrimaryButtonProps {
  children: ReactNode
  onClick: () => void
  variant?: 'green' | 'orange' | 'cream'
  className?: string
  disabled?: boolean
}

export function PrimaryButton({
  children,
  onClick,
  variant = 'green',
  className = '',
  disabled = false,
}: PrimaryButtonProps) {
  const colors = {
    green: 'bg-brand-green hover:bg-brand-green-dark text-white',
    orange: 'bg-citrus-orange hover:bg-citrus-orange-dark text-white',
    cream: 'bg-warm-cream-dark hover:bg-warm-cream text-gray-900 border-2 border-brand-green',
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`rounded-full px-8 py-4 text-lg font-bold uppercase tracking-wide shadow-lg transition-transform active:scale-95 disabled:opacity-50 ${colors[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
