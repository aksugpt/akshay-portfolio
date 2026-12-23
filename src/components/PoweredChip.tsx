import { BrandMark } from './BrandMark'
import { useInView } from '../hooks/useInView'
import '../styles/power.css'

// All paths use the original artwork's pixel coordinates, including the tilt of the sockets.
const feeds = [
  {
    cable: 'M-18 674 C238 680 337 510 491 512',
    socket: 'M619 417 C655 410 689 548 642 559',
    traces: [
      'M822 376 L889 367 Q917 364 922 396 L929 435 Q933 458 962 451 L1003 445',
      'M904 486 L1012 471',
      'M910 504 L1016 489',
      'M911 521 L1019 506',
    ],
  },
  {
    cable: 'M-18 845 C234 866 374 713 535 707',
    socket: 'M665 616 C702 609 733 747 694 756',
    traces: [
      'M918 546 L952 541 Q980 540 987 573 L1005 650 L1053 643 Q1092 640 1080 590 L1075 559',
      'M919 556 L952 551 Q972 550 978 578 L993 642',
      'M1014 622 L1050 617 Q1078 614 1066 565',
    ],
  },
]

const processor = 'M1008 360 Q1004 339 1024 337 L1172 315 Q1193 312 1199 335 L1240 510 Q1245 535 1222 538 L1073 560 Q1051 563 1046 540 Z'

export function PoweredChip() {
  const moduleRef = useInView<HTMLDivElement>()
  return (
    <div className="module" ref={moduleRef}>
      <div className="chip-face">
        <img src="/images/core.webp" alt="Orange glass processor with the AG logo and twin power cables"
          width={1536} height={1024} fetchPriority="high" />
        <svg className="power" viewBox="0 0 1536 1024" fill="none" strokeLinecap="round" aria-hidden="true">
          <defs>
            <radialGradient id="chip-finish">
              <stop offset=".64" stopColor="#a99387" />
              <stop offset="1" stopColor="#a99387" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="chip-light">
              <stop stopColor="#fffef1" />
              <stop offset=".24" stopColor="#ffce5c" stopOpacity=".98" />
              <stop offset=".59" stopColor="#ff6700" stopOpacity=".65" />
              <stop offset="1" stopColor="#ff4500" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Cover only the star printed on the original plate, even when motion is off. */}
          <circle cx="1125" cy="433" r="46" fill="url(#chip-finish)" />
          {feeds.map(({ cable, socket, traces }) => (
            <g className="feed" key={cable}>
              <path d={cable} stroke="#ff5c00" strokeOpacity=".38" strokeWidth="6" />
              <path className="current current-halo" d={cable} pathLength={1} />
              <path className="current current-line" d={cable} pathLength={1} />
              <path className="current current-hot" d={cable} pathLength={1} />
              <path className="socket" d={socket} />
              <g className="traces">
                {traces.map(d => <path key={d} d={d} pathLength={1} />)}
              </g>
            </g>
          ))}
          <g className="powered">
            <circle cx="1125" cy="433" r="325" fill="url(#chip-light)" opacity=".68" />
            <path d={processor} fill="#ff8700" fillOpacity=".4" stroke="#fff2ab" strokeWidth="5" />
            <path strokeWidth="5" stroke="#ffe798"
              d="M1031 310L1011 236M1055 305L1035 232M1081 301L1062 228M1106 298L1088 225M1132 294L1114 222
                 M1111 585L1123 640M1136 581L1149 636M1162 577L1175 632M1188 573L1201 628M1213 569L1226 624" />
          </g>
          {/* Match the plate's two sloping edges and center the 80 × 34 mark. */}
          <g transform="translate(1125 433) matrix(1.95 -.29 .46 2.05 0 0) translate(-40 -17)">
            <BrandMark />
            <g className="chip-glow" color="#fffdf0">
              <BrandMark />
            </g>
          </g>
        </svg>
      </div>
    </div>
  )
}
