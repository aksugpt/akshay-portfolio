import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Download, Globe2, Menu, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { PoweredChip } from './PoweredChip'
import { links, navigation } from '../data/portfolio'

export function ActionLabel({ text }: { text: string }) {
  return <>{text}<ArrowUpRight size={18} aria-hidden /></>
}

export function ResumeLink() {
  return (
    <a className="resume" href={links.resume} download="Akshay-Gupta-Resume.pdf">
      Resume <Download size={17} aria-hidden />
    </a>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  return (
    <header onKeyDown={e => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <a className="brand" href="#home" aria-label="Akshay Gupta home" onClick={() => setOpen(false)}>
        <svg viewBox="0 0 80 34" aria-hidden>
          <BrandMark />
        </svg>
      </a>
      <nav id="main-nav" aria-label="Main" className={open ? 'is-open' : ''}>
        {navigation.slice(1,-1).map(([title, id]) => <a key={id} href={'#'+id} onClick={() => setOpen(false)}>{title}</a>)}
      </nav>
      <a className="action" href="#contact" onClick={() => setOpen(false)}><ActionLabel text="Let’s talk" /></a>
      <button type="button" className="menu" ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}

const clock = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Kolkata',timeStyle:'medium'})
function LocalTime() {
  const [time, setTime] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  return (
    <a className="location mono" href={links.campus} target="_blank" rel="noreferrer"
      aria-label="View IIT Jodhpur on Google Maps">
      <Globe2 size={18} aria-hidden /><span>Jodhpur, IN<br />{clock.format(time)} IST</span>
    </a>
  )
}

export function Hero({ motionControl }: { motionControl: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = stage.current!
    const update = () => el.style.setProperty('--travel', String(Math.min(1,window.scrollY/el.clientHeight)))
    update()
    window.addEventListener('scroll',update)
    return () => window.removeEventListener('scroll',update)
  }, [])
  return (
    <section id="home" className="hero">
      <div className="stage" ref={stage} onPointerMove={e => {
        if(e.pointerType!=='mouse') return
        const box = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--rx', (0.5-(e.clientY-box.top)/box.height)*13+'deg')
        e.currentTarget.style.setProperty('--ry', (e.clientX/box.width-0.5)*17+'deg')
      }} onPointerLeave={e => {
        e.currentTarget.style.removeProperty('--rx')
        e.currentTarget.style.removeProperty('--ry')
      }}>
        <div className="band" aria-hidden><i/><i/></div>
        <div className="intro">
          <span className="tag">Open to work</span>
          <p>Pursuing an M.Tech in Data &amp; Computational Science at IIT Jodhpur.</p>
        </div>
        <h1><span>Akshay</span> <span>Gupta</span></h1>
        <LocalTime />
        <PoweredChip />
        {motionControl}
        <div className="role"><span>Data</span> <span>Scientist<span className="stop"/></span></div>
      </div>
      <div id="resume" className="hero-bar">
        <a className="view" href="#projects"><span><ArrowDownRight aria-hidden /></span>View projects</a>
        <ResumeLink />
        <a className="scroll mono" href="#about">Scroll to explore <ArrowDown size={17} aria-hidden /></a>
      </div>
    </section>
  )
}
