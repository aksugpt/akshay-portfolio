import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, GraduationCap, Send, X } from 'lucide-react'
import { FaLinkedin } from 'react-icons/fa6'
import { SiGithub, SiGmail } from 'react-icons/si'
import { links } from '../data/portfolio'
import { useInView } from '../hooks/useInView'
import { ActionLabel, ResumeLink } from './Hero'
import '../styles/contact.css'

function composeEmail(event: SubmitEvent<HTMLFormElement>) {
  event.preventDefault()
  const form = new FormData(event.currentTarget)
  const subject = encodeURIComponent(String(form.get('subject')))
  const message = encodeURIComponent([form.get('message'), '', form.get('name'), form.get('email')].join('\n'))
  window.location.href = 'mailto:' + links.email + '?subject=' + subject + '&body=' + message
}

function EmailRow({ academic = false }: { academic?: boolean }) {
  const address = academic ? links.academic : links.email
  const Icon = academic ? GraduationCap : SiGmail
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 2400)
    return () => clearTimeout(timer)
  }, [notice])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(address)
      setNotice('Copied')
    } catch {
      setNotice('Select the email to copy it manually')
    }
  }

  return (
    <div className="contact-email">
      <a href={'mailto:' + address}>
        <Icon className="contact-logo" aria-hidden />
        <span>
          <span className="mono">{academic ? 'IIT Jodhpur' : 'Personal email'}</span>
          {address}
        </span>
      </a>
      <button type="button" onClick={copyEmail} aria-label={'Copy ' + address} title="Copy email address">
        {notice === 'Copied' ? <Check aria-hidden /> : <Copy aria-hidden />}
      </button>
      <span role="status" className="copy-notice">{notice}</span>
    </div>
  )
}

export function Contact() {
  const ref = useRef<HTMLDialogElement>(null)
  const panel = useInView<HTMLElement>()
  return (
    <section className="contact" id="contact" ref={panel}>
      <div className="contact-intro gridpaper">
        <span className="tag">06 / Contact</span>
        <h2>Let’s connect</h2>
        <p>I’m open to AI engineering roles, research collaborations and conversations about MedRoute.</p>
        <div className="flight" aria-hidden="true">
          <svg viewBox="0 0 600 210" fill="none">
            <path d="M-12 92C104 214 253 158 226 82C206 26 118 69 170 130C224 194 316 174 358 139" />
          </svg>
          <img src="/images/plane.webp" alt="" loading="lazy" />
        </div>
      </div>
      <div className="contact-options">
        <EmailRow />
        <EmailRow academic />
        <div className="contact-socials">
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedin className="contact-logo" aria-hidden />LinkedIn<ArrowUpRight aria-hidden />
          </a>
          <a href={links.github} target="_blank" rel="noreferrer">
            <SiGithub className="contact-logo" aria-hidden />GitHub<ArrowUpRight aria-hidden />
          </a>
        </div>
        <button className="contact-write action" type="button" aria-haspopup="dialog" onClick={() => ref.current?.showModal()}>
          Write to me <Send aria-hidden />
        </button>
      </div>
      <dialog ref={ref} aria-labelledby="contact-title" onClick={e=>{if(e.target===ref.current)ref.current.close()}}>
        <form onSubmit={composeEmail}>
          <button type="button" className="close" aria-label="Close form" onClick={()=>ref.current?.close()}><X /></button>
          <h3 id="contact-title">Get in touch</h3>
          <label>Your name<input autoComplete="name" name="name" required maxLength={80} /></label>
          <label>Email address<input autoComplete="email" name="email" type="email" required maxLength={160} /></label>
          <label>Subject<input name="subject" required maxLength={120} /></label>
          <label>Your message<textarea rows={4} name="message" required maxLength={1000} /></label>
          <button className="action" type="submit"><ActionLabel text="Open email app" /></button>
        </form>
      </dialog>
    </section>
  )
}

export function Footer() {
  return (
    <footer>
      <span>© {new Date().getFullYear()} Akshay Gupta</span>
      <ResumeLink />
      <a href="#home">Back to top <ArrowUp size={15} /></a>
    </footer>
  )
}
