interface SeparatorProps {
  className?: string
}

export function Separator({ className = '' }: SeparatorProps) {
  return (
    <div className={`flex items-center justify-center py-8 ${className}`} role="separator">
      <svg
        width="200"
        height="20"
        viewBox="0 0 200 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-terracotta/30"
        aria-hidden="true"
      >
        {/* Ligne gauche */}
        <line x1="0" y1="10" x2="80" y2="10" stroke="currentColor" strokeWidth="1" />
        {/* Losange central — motif géométrique kabyle simplifié */}
        <path
          d="M90 2 L100 10 L90 18 L80 10 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M110 2 L120 10 L110 18 L100 10 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        {/* Ligne droite */}
        <line x1="120" y1="10" x2="200" y2="10" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  )
}
