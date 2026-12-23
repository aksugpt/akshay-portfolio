import type { ReactNode } from 'react'

export function Frame({ label, children }: { label: string, children: ReactNode }) {
  return (
    <svg className="flow-diagram" viewBox="0 0 420 140" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

export function Wire({ d }: { d: string }) {
  return (
    <g fill="none" strokeWidth="2">
      <path d={d} stroke="#aaa" />
      <path d={d} stroke="var(--orange)" className="flow" />
    </g>
  )
}

export function Box({ x, y, width, label }: { x: number, y: number, width: number, label: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={width} height="36" fill="var(--bright)" stroke="#999" />
      <text x={width / 2} y="23">{label}</text>
    </g>
  )
}

export function Gate({ x, label }: { x: number, label: string }) {
  return (
    <g transform={`translate(${x} 70)`}>
      <path fill="var(--orange)" d="M0 -45 50 0 0 45 -50 0Z" />
      <text y="5">{label}</text>
    </g>
  )
}

export function MemoryFlow({ showDecisions = false }: { showDecisions?: boolean }) {
  return (
    <Frame label="The memory gate checks a proposed memory and chooses to save, quarantine or block it.">
      <path d="M212 70H300M233 70L270 117H300" fill="none" stroke="#aaa" strokeWidth="2" />
      <Wire d={showDecisions ? 'M90 70H170' : 'M90 70H233L270 23H300'} />
      {showDecisions && <path d="M233 70L270 23H300" fill="none" stroke="#aaa" strokeWidth="2" />}
      <Box x={1} y={52} width={89} label="MEMORY" />
      <Gate x={170} label="GATE" />
      <Box x={300} y={5} width={118} label="SAVE" />
      <Box x={300} y={52} width={118} label="QUARANTINE" />
      <Box x={300} y={99} width={118} label="BLOCK" />
      {showDecisions && [23, 70, 117].map((y, i) => (
        <g key={y} className="decision" fill="none" style={{ animationDelay: (i - 3) * 2.5 + 's' }}>
          <path className="flow" d={'M220 70H233L270 ' + y + 'H300'} stroke="var(--orange)" strokeWidth="2" />
          <rect x="301" y={y - 17} width="116" height="34" />
        </g>
      ))}
    </Frame>
  )
}
