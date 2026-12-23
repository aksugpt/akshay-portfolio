import { Pause, Play } from 'lucide-react'

export function MotionToggle({ paused, toggle }: { paused: boolean, toggle: () => void }) {
  const Icon = paused ? Play : Pause
  const label = paused ? 'Play' : 'Pause'
  return (
    <button type="button" className="motion-toggle" onClick={toggle}
      title={label + ' site animations'} aria-label={label + ' site animations'}>
      <Icon size={15} aria-hidden />
      <span>{label}</span>
    </button>
  )
}
