import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react'
import { CONTACT_LINKS } from '../config.js'
import Reveal from '../components/Reveal.jsx'

export default function ContactPage() {
  return (
    <main className="page-main contact-page">
      <section className="contact-content">
        <Reveal>
          <p className="eyebrow">Good things start with a conversation</p>
          <h1>Need a hand<br />finding your <em>form?</em></h1>
          <p className="contact-intro">Tell us what you’re looking for, ask about a product, or just say hello. We’re always happy to help you find your next everyday favourite.</p>
        </Reveal>
        <div className="contact-actions">
          <Reveal delay={0.1}>
            <a className="contact-card whatsapp-card" href={CONTACT_LINKS.whatsapp} target="_blank" rel="noreferrer">
              <span className="contact-icon"><MessageCircle size={22} /></span>
              <span><small>QUICK QUESTION?</small><strong>Talk to us on WhatsApp</strong></span>
              <ArrowUpRight size={19} />
            </a>
          </Reveal>
          <Reveal delay={0.18}>
            <a className="contact-card instagram-card" href={CONTACT_LINKS.instagram} target="_blank" rel="noreferrer">
              <span className="contact-icon"><Instagram size={22} /></span>
              <span><small>FOLLOW THE EVERYDAY</small><strong>Find us on Instagram</strong></span>
              <ArrowUpRight size={19} />
            </a>
          </Reveal>
        </div>
        <p className="contact-footnote">We’ll be here. Usually with a good recommendation.</p>
      </section>
      <div className="contact-side-image" aria-hidden="true" />
    </main>
  )
}
