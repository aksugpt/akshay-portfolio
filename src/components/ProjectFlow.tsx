import { ThumbnailMotion } from './ThumbnailMotion'
import type { Project } from '../data/portfolio'
import { Box, Frame, Gate, MemoryFlow, Wire } from './FlowDiagram'

function Booking() {
  return (
    <Frame label="MedRoute compares travel time and waiting time to help a patient choose a doctor and book a visit.">
      <Wire d="M112 33H136L173 70H298M112 107H136L173 70" />
      <Box x={1} y={15} width={111} label="TRAVEL TIME" />
      <Box x={1} y={89} width={111} label="WAIT TIME" />
      <Gate x={219} label="COMPARE" />
      <g transform="translate(300 30)">
        <rect width="118" height="80" fill="var(--bright)" stroke="#999" />
        <path d="M0 19H118" stroke="#999" />
        <path d="M18 -5V8M100 -5V8" stroke="var(--ink)" strokeWidth="3" />
        <path d="M50 39L57 46L70 31" fill="none" stroke="var(--orange)" strokeWidth="4" />
        <text x="59" y="68">BOOK VISIT</text>
      </g>
    </Frame>
  )
}

function Guardrails() {
  return (
    <Frame label="The lab checks documents and tool calls against safeguards to decide which actions to allow or block.">
      <Wire d="M110 33H130L167 70H255L292 33H315M110 107H130L167 70" />
      <path d="M255 70L292 107H315" fill="none" stroke="#aaa" strokeWidth="2" />
      <Box x={1} y={15} width={109} label="DOCUMENT" />
      <Box x={1} y={89} width={109} label="TOOL CALL" />
      <path d="M210 16L258 33V66Q258 100 210 125Q162 100 162 66V33Z" fill="var(--orange)" />
      <path d="M201 47L208 54L221 39" stroke="var(--ink)" strokeWidth="3" fill="none" />
      <text x="210" y="81">CHECK</text>
      <Box x={315} y={15} width={103} label="ALLOW" />
      <Box x={315} y={89} width={103} label="BLOCK" />
    </Frame>
  )
}

function Publishing() {
  return (
    <Frame label="Staff publish product information through the CMS. Visitors search the published catalog and view product details.">
      <Wire d="M112 33H131L168 70H253L290 33H305M112 107H131L168 70M253 70L290 107H305" />
      <Box x={1} y={15} width={111} label="CMS UPDATE" />
      <Box x={1} y={89} width={111} label="SEARCH" />
      <path fill="var(--orange)" d="M161 36V103a49 14 0 0 0 98 0V36Z" />
      <ellipse cx="210" cy="36" rx="49" ry="14" fill="var(--orange)" stroke="#b53500" />
      <path d="M161 87a49 14 0 0 0 98 0" stroke="#b53500" fill="none" />
      <text x="210" y="76">CATALOG</text>
      <Box x={305} y={15} width={113} label="LISTINGS" />
      <Box x={305} y={89} width={113} label="DETAILS" />
    </Frame>
  )
}

const flows = {
  medroute: { icon: '/images/medroute.webp', label: 'Visit booking', Diagram: Booking },
  memory: { icon: '/images/memory.webp', label: 'Memory review', Diagram: MemoryFlow },
  lab: { icon: '/images/lab.webp', label: 'Agent safeguards', Diagram: Guardrails },
  npl: { icon: '/images/npl.webp', label: 'Product catalog', Diagram: Publishing },
}

type ProjectVisualProps = { id: Project['id'] }

export function ProjectThumbnail({ id }: ProjectVisualProps) {
  const { icon, label } = flows[id]
  return (
    <span className="project-thumbnail">
      <span className="tag" aria-hidden>{label}</span>
      <ThumbnailMotion id={id} icon={icon} />
      <span className="open-hint">View project</span>
    </span>
  )
}

export function ProjectFlow({ id }: ProjectVisualProps) {
  const { Diagram, label } = flows[id]
  return (
    <span className="project-flow">
      <span className="tag" aria-hidden>{label}</span>
      <span className="flow-art"><Diagram /></span>
    </span>
  )
}
