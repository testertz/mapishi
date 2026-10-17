export function AfricanDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`maasai-divider h-1.5 w-full ${className}`} aria-hidden="true" />
  )
}

export function KangaBorder({ className = '' }: { className?: string }) {
  return (
    <div
      className={`african-pattern h-2 w-full ${className}`}
      aria-hidden="true"
    />
  )
}

export function AfricanPatternOverlay({ className = '' }: { className?: string }) {
  return (
    <div
      className={`african-pattern absolute inset-0 opacity-40 ${className}`}
      aria-hidden="true"
    />
  )
}
