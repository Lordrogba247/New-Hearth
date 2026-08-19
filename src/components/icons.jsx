// Small set of hand-picked line icons used across the Services grid.
// Kept as inline SVG (not an icon library) so they inherit currentColor
// and can be restyled purely through CSS.

export function IconCabinet() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3.5" y="3.5" width="17" height="17" rx="1.5" />
      <path d="M12 3.5v17" />
      <circle cx="9.3" cy="12" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="14.7" cy="12" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconTable() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 7.5h18" />
      <path d="M3 7.5l1.6 3.2M21 7.5l-1.6 3.2" />
      <path d="M6 10.5l-1.5 10M18 10.5l1.5 10" />
      <path d="M3 7.5L6.5 3h11L21 7.5" />
    </svg>
  )
}

export function IconRestore() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M20 11a8 8 0 1 1-2.6-5.9" />
      <path d="M20 4v5h-5" />
    </svg>
  )
}

export function IconBuiltIn() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 20V6l8-3 8 3v14" />
      <path d="M9 20v-6h6v6" />
      <path d="M4 12h16" />
    </svg>
  )
}

export function IconDesign() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 17.5V20h2.5L18 8.5l-2.5-2.5z" />
      <path d="M13.5 6.5l2.5-2.5 2.5 2.5-2.5 2.5" />
    </svg>
  )
}

export function IconDelivery() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="2.5" y="7" width="12" height="9" rx="1" />
      <path d="M14.5 10h3.5l3.5 3.5V16h-7z" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17.5" cy="18" r="1.6" />
    </svg>
  )
}
