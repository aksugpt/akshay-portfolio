import type { Project } from '../data/portfolio'
import '../styles/thumbnail-motion.css'

// Each overlay uses the artwork's native coordinates. The SVG and image
// both fit the same box with their original proportions at any card size.
function BookingMotion() {
  return (
    <svg viewBox="0 0 600 570" fill="none">
      <g transform="rotate(-6 200 385)">
        {[0, 1, 2].map(i => (
          <rect className="booking-day" key={i} x={180 + 59 * i} y="367" width="42" height="44"
            rx="6" fill="var(--orange)" style={{animationDelay: i * .28 + 's'}} />
        ))}
      </g>
      <g transform="translate(496 394)">
        <circle className="pin-echo" r="53" stroke="white" strokeWidth="5" />
        <path className="booking-check" d="M-22 0 -7 16 23 -17" pathLength="1"
          stroke="#e74b08" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

function MemoryMotion() {
  return (
    <svg viewBox="0 0 600 570" fill="none" strokeLinecap="round">
      <g className="neural-traces" stroke="#fff8ba" strokeWidth="7">
        <path pathLength="1" d="M354 353 Q341 285 303 307 C246 349 205 298 256 245 S343 203 389 198 Q425 194 419 141 T377 75" />
        <path pathLength="1" d="M305 421 L251 407 251 376 326 346 Q369 334 341 309 C317 284 410 260 435 254 S471 216 464 195" />
        <path pathLength="1" d="M121 339 213 312 Q248 291 225 269 C179 245 146 297 110 257 S119 193 151 178 Q198 165 204 126 T278 79" />
      </g>
      <g className="synapses" fill="#fffbd4">
        <circle cx="204" cy="126" r="10" /><circle cx="388" cy="198" r="10" />
        <circle cx="435" cy="254" r="9" /><circle cx="255" cy="245" r="8" />
      </g>
    </svg>
  )
}

function GuardMotion() {
  return (
    <svg viewBox="0 0 600 590" fill="none">
      <g className="visor">
        <rect x="249" y="188" width="57" height="96" rx="28" fill="#141414" />
        <rect x="360" y="179" width="53" height="94" rx="26" fill="#131313" />
        <g fill="white" className="robot-lights">
          <rect x="265" y="203" width="26" height="65" rx="13" />
          <rect x="376" y="194" width="23" height="63" rx="12" />
        </g>
      </g>
      <path className="shield-light" pathLength="1" d="M451 291 Q493 315 552 327 Q563 470 437 546 Q342 480 347 336 Q404 316 451 291Z"
        stroke="#fff8c6" strokeWidth="7" strokeLinecap="round" />
      <path className="verified" d="M402 409 438 446 503 374" stroke="white" strokeWidth="31"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CatalogMotion() {
  return (
    <svg viewBox="0 0 620 590" fill="none">
      <g transform="translate(443 304) rotate(-12)">
        <g className="barcode">
          <rect x="-68" y="-36" width="136" height="72" rx="4" fill="white" fillOpacity=".8" />
          {[-56,-49,-40,-34,-24,-15,-10,0,9,15,26,34,43,51,57].map((x,i) =>
            <path key={x} d={'M'+x+' -25v50'} stroke="#393637" strokeWidth={[3,6,2,4][i%4]} />
          )}
        </g>
        <path className="lens-scan" d="M-76 0H76" stroke="var(--orange)" strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  )
}

const effects = { medroute: BookingMotion, memory: MemoryMotion, lab: GuardMotion, npl: CatalogMotion }

export function ThumbnailMotion({ id, icon }: { id: Project['id'], icon: string }) {
  const Effect = effects[id]
  return (
    <span className="thumbnail-stage" aria-hidden="true">
      <span className="thumbnail-object">
        <img src={icon} alt="" loading="lazy" decoding="async" />
        <Effect />
      </span>
    </span>
  )
}
