import { Box, Frame, Gate, MemoryFlow, Wire } from './FlowDiagram'
import type { research } from '../data/portfolio'

type Topic = (typeof research)[number][0]

function Retrieval() {
  return (
    <Frame label="A query searches document passages. The matching passage provides evidence for the answer.">
      <Wire d="M86 70H143M241 70H314" />
      <Box x={1} y={52} width={85} label="QUERY" />
      <g stroke="#999" fill="var(--bright)">
        <rect x="132" y="10" width="109" height="92" />
        <rect x="138" y="16" width="109" height="92" />
        <rect x="144" y="22" width="109" height="92" />
      </g>
      <path d="M158 36H228M158 44H208M158 55H235M158 63H218M158 74H239M158 82H212M158 93H226M158 101H202" stroke="#999" strokeWidth="2" />
      <g className="passage">
        <rect x="151" y="67" width="95" height="20" fill="var(--orange)" />
        <path d="M158 74H236M158 81H212" stroke="var(--ink)" strokeWidth="2" />
      </g>
      <text x="198" y="134">PASSAGES</text>
      <Box x={314} y={52} width={104} label="ANSWER" />
    </Frame>
  )
}

function Allocation() {
  return (
    <Frame label="Course needs, student preferences and workload inform the recommended teaching assistant match.">
      <Wire d="M128 23H150L187 70H312M128 70H187M128 117H150L187 70" />
      <Box x={1} y={5} width={127} label="COURSE NEEDS" />
      <Box x={1} y={52} width={127} label="PREFERENCES" />
      <Box x={1} y={99} width={127} label="WORKLOAD" />
      <Gate x={239} label="MATCH" />
      <Box x={312} y={52} width={106} label="TA PAIRING" />
    </Frame>
  )
}

function Sensing() {
  return (
    <Frame label="Two frequency bands feed a wireless sensor that detects a drone.">
      <Wire d="M93 36H120L148 70H175M93 104H120L148 70" />
      <Box x={1} y={18} width={92} label="2.4 GHz" />
      <Box x={1} y={86} width={92} label="5 GHz" />
      <circle cx="183" cy="70" r="12" fill="var(--orange)" />
      <g fill="none" stroke="var(--orange)" strokeWidth="3">
        {[32,53,74,95].map((r,i) => (
          <path key={r} className="wave" style={{animationDelay: i * .27 + 's'}}
            d={`M${183 + r*.8} ${70 - r*.6} a${r} ${r} 0 0 1 0 ${r*1.2}`} />
        ))}
      </g>
      <g transform="translate(362 70)">
        <path d="M-55 -20V-42H-33M33 -42H55V-20M55 20V42H33M-33 42H-55V20" stroke="#999" fill="none" />
        <g className="sensor-drone" stroke="var(--ink)" fill="none" strokeWidth="3">
          <path d="M-31 -12V0L-12 7H12L31 0V-12M-10 12L-15 21M10 12L15 21" />
          <path d="M-46 -13H-16M16 -13H46" />
        </g>
        <rect x="-17" y="-2" width="34" height="17" fill="var(--orange)" />
        <circle cy="6" r="4" />
      </g>
      <text x="183" y="126">SENSOR</text>
      <text x="362" y="132">DRONE</text>
    </Frame>
  )
}

function Hackathon() {
  return (
    <Frame label="Neuro Robotics Hackathon at IIT Jodhpur in 2026. Akshay’s team earned third place.">
      <path d="M12 20L68 85 12 60 68 35 12 100 68 85 118 60" stroke="#aaa" fill="none" />
      <Wire d="M12 20L68 35 118 60H174M12 100L68 85 118 60M249 60H305" />
      {[[12,20],[12,60],[12,100],[68,35],[68,85],[118,60]].map(([x,y]) =>
        <circle key={x+'-'+y} cx={x} cy={y} r="7" stroke="var(--ink)" fill={x===118?'var(--orange)':'var(--bright)'} />
      )}
      <g transform="translate(210 60)">
        <path d="M0 -24V-40M-43 -9V10M43 -9V10" stroke="var(--ink)" strokeWidth="4" />
        <circle cy="-41" r="5" fill="var(--orange)" />
        <rect x="-36" y="-25" width="72" height="53" fill="var(--bright)" stroke="#999" />
        <rect x="-24" y="-13" width="48" height="21" fill="var(--ink)" />
        <path className="robot-eyes" d="M-11 -7V2M11 -7V2" stroke="var(--orange)" strokeWidth="6" />
        <path d="M-9 17H9" stroke="var(--ink)" strokeWidth="2" />
      </g>
      <path d="M309 6H339L363 45H333ZM375 6H405L381 45H351Z" fill="var(--bright)" stroke="#999" />
      <circle cx="357" cy="68" r="39" fill="var(--orange)" />
      <circle cx="357" cy="68" r="32" fill="none" stroke="var(--ink)" />
      <text x="357" y="76" fontSize="23" fontWeight="700">3RD</text>
      <text x="65" y="132">NEURO</text>
      <text x="210" y="132">ROBOTICS</text>
      <text x="357" y="132">TEAM RESULT</text>
    </Frame>
  )
}

const diagrams = { memory: () => <MemoryFlow showDecisions />, retrieval: Retrieval, allocation: Allocation, sensing: Sensing, hackathon: Hackathon }

export function ResearchDiagram({ topic }: { topic: Topic }) {
  const Diagram = diagrams[topic]
  return <Diagram />
}
