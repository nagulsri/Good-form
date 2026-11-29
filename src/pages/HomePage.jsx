import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CATEGORIES } from '../config.js'
import { fetchOccasions, fetchProducts } from '../lib/supabase.js'
import ProductCard from '../components/ProductCard.jsx'
import ProductModal from '../components/ProductModal.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { ErrorState, LoadingState } from '../components/LoadState.jsx'

const categoryTiles = [
  { title: 'Skin, sorted', label: 'Skincare', image: 'photo-1608248543803-ba4f8c70ae0b', tone: 'category-skin' },
  { title: 'A better beard day', label: 'Beard care', image: 'photo-1621607512214-68297480165e', tone: 'category-beard' },
  { title: 'A little closer', label: 'Shaving', image: 'photo-1621607512022-6aecc4fed814', tone: 'category-shave' },
  { title: 'Leave a good trace', label: 'Fragrance', image: 'photo-1594035910387-fea47794261f', tone: 'category-scent' },
]
const img = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`
const heroImage = 'photo-1500648767791-00dcc994a43e'

const promises = [
  ['01', 'Useful by design', 'Nothing fussy. Just the things you’ll actually reach for.'],
  ['02', 'Picked with purpose', 'Thoughtful formulas and materials, chosen to earn their place.'],
  ['03', 'A ritual that’s yours', 'Start simple, find your rhythm, make it your own.'],
]

const testimonials = [
  { quote: 'Finally, a place that gets the everyday stuff right. Finding my routine feels easy now.', name: 'Arjun M.', detail: 'Customer, Bengaluru' },
  { quote: 'Less scrolling, better picks. The edit makes a surprisingly big difference to my mornings.', name: 'Kabir S.', detail: 'Customer, Mumbai' },
  { quote: 'I came for a beard oil and left with a whole routine I actually stick to.', name: 'Rohan D.', detail: 'Customer, Delhi' },
]

const ritualCategories = [
  ['01', 'SKINCARE'],
  ['02', 'BEARD'],
  ['03', 'HAIR'],
  ['04', 'FRAGRANCE'],
  ['05', 'SHAVING'],
  ['06', 'EVERYDAY'],
]

const dayMoments = [
  { title: 'Start with the basics', eyebrow: 'MORNING / 07:30', copy: 'A fresh face, a clean start, and a few minutes to yourself. Build an easy morning ritual around the essentials.', list: ['Cleanse & moisturise', 'Hair, without the fuss', 'A scent that stays close'], image: 'photo-1608248543803-ba4f8c70ae0b' },
  { title: 'Reset between things', eyebrow: 'OUT & ABOUT / 13:15', copy: 'Small resets have a way of changing the whole day. Keep a few considered essentials close, wherever you’re headed.', list: ['Daily carry, made simple', 'A quick refresh', 'Ready for whatever’s next'], image: 'photo-1523293182086-7651a899d37f' },
  { title: 'End on your own terms', eyebrow: 'WIND DOWN / 21:00', copy: 'Slow the pace, give your skin a little care and let the day settle. The evening can be its own kind of ritual.', list: ['Take the day off', 'Care for skin & beard', 'Make tomorrow easier'], image: 'photo-1598440947619-2c35fc9aa908' },
]

function useWideViewport() {
  const [isWide, setIsWide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 901px)').matches)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 901px)')
    const updateViewport = () => setIsWide(mediaQuery.matches)
    mediaQuery.addEventListener('change', updateViewport)
    return () => mediaQuery.removeEventListener('change', updateViewport)
  }, [])

  return isWide
}

function IntroSection() {
  const sectionRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const isDesktop = useWideViewport()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -32])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 1, 0.58])
  const orbitRotation = useTransform(scrollYProgress, [0, 1], [-8, 12])
  const orbitScale = useTransform(scrollYProgress, [0, 1], [0.94, 1.04])

  return (
    <section ref={sectionRef} className={`intro-section${reduceMotion ? ' intro-static' : ''}`} id="intro">
      <div className="intro-sticky">
        <motion.div
          className="intro-copy"
          style={{
            y: reduceMotion || !isDesktop ? 0 : copyY,
            opacity: reduceMotion || !isDesktop ? 1 : copyOpacity,
          }}
        >
          <p className="eyebrow">A good place to begin</p>
          <h2>Less noise in the bathroom.<br /><em>More you in the mirror.</em></h2>
          <p className="intro-copy-text">A considered collection of men's grooming and everyday essentials, for the way you actually live.</p>
        </motion.div>
        <div className="intro-visual" aria-hidden="true">
          <motion.div
            className="intro-orbit"
            style={{
              rotate: reduceMotion || !isDesktop ? 0 : orbitRotation,
              scale: reduceMotion || !isDesktop ? 1 : orbitScale,
            }}
          >
            {ritualCategories.map(([number, label], index) => (
              <span className={`intro-chip intro-chip-${index + 1}`} key={number}>
                <small>{number}</small>{label}
              </span>
            ))}
          </motion.div>
          <span className="intro-orbit-center"><b>g.</b><small>GOOD FORM</small></span>
        </div>
      </div>
    </section>
  )
}

function ProductSection({ products, loading, error, onSelect }) {
  return (
    <section className="section-pad featured-section" id="featured">
      <div className="section-topline">
        <SectionHeading eyebrow="The current edit / 01" title="Good things, in rotation." copy="A few everyday favourites, picked to make getting ready feel a little better." />
        <Link className="text-link" to="/products">See all products <ArrowUpRight size={16} /></Link>
      </div>
      {loading ? <LoadingState /> : error ? <ErrorState error={error} /> : products.length ? (
        <div className="product-grid">
          {products.map((product, index) => <ProductCard key={product.id} product={product} onSelect={onSelect} index={index} />)}
        </div>
      ) : <p className="empty-note">Our edit is taking shape. Check back soon for the first essentials.</p>}
    </section>
  )
}

function CategorySection() {
  return (
    <section className="section-pad category-section">
      <SectionHeading eyebrow="A place for every part of the ritual" title="Not just the first impression." copy="From the first rinse to the last detail, get the things that make every day feel like your own." />
      <div className="category-grid">
        {categoryTiles.map((item, index) => (
          <Reveal key={item.label} delay={index * 0.07}>
            <Link to={`/products?category=${encodeURIComponent(item.label)}`} className={`category-tile ${item.tone}`}>
              <img src={img(item.image, 700)} alt="" loading="lazy" />
              <div className="category-shade" />
              <span className="category-index">0{index + 1} / {item.label}</span>
              <div className="category-caption"><h3>{item.title}</h3><span><ArrowUpRight size={18} /></span></div>
            </Link>
          </Reveal>
        ))}
      </div>
      <Link to="/products" className="all-categories">{CATEGORIES.slice(4).join(' · ')} <ArrowRight size={16} /></Link>
    </section>
  )
}

function RitualSection() {
  return (
    <section className="section-pad ritual-section">
      <div className="ritual-image">
        <img src={img('photo-1611930022073-b7a4ba5fcccd', 1100)} alt="A calm, considered grooming setup" loading="lazy" />
        <div className="ritual-stamp"><span>THE DAILY</span><strong>RITUAL</strong><small>TAKE YOUR TIME</small></div>
      </div>
      <Reveal className="ritual-copy">
        <p className="eyebrow">A little more intention</p>
        <h2>Good grooming<br />isn’t a big thing.<br /><em>It’s a little thing, daily.</em></h2>
        <p>We think the best routine is the one you actually enjoy. So we bring together the useful, the well-made and the quietly brilliant — for skin, hair, beard, scent and everything in between.</p>
        <Link className="text-link" to="/suggestions">Find your starting point <ArrowUpRight size={16} /></Link>
      </Reveal>
    </section>
  )
}

function BenefitsSection() {
  return (
    <section className="benefit-section">
      <div className="benefit-inner">
        <Reveal className="benefit-intro">
          <p className="eyebrow">The Good Form point of view</p>
          <h2>Your routine<br />should feel like <em>you.</em></h2>
          <p>Good products should make the everyday simpler, not turn it into homework.</p>
        </Reveal>
        <div className="benefit-list">
          {promises.map(([number, title, copy], i) => (
            <Reveal key={number} delay={i * 0.08} className="benefit-item">
              <span className="benefit-number">{number}</span>
              <div><h3>{title}</h3><p>{copy}</p></div>
              <Check size={18} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Marquee() {
  const phrases = ['TAKE GOOD CARE', 'EVERYDAY, ELEVATED', 'FIND YOUR FORM', 'TAKE GOOD CARE']
  return (
    <div className="marquee" aria-label="Take good care. Everyday, elevated.">
      <div className="marquee-track" aria-hidden="true">
        {[...phrases, ...phrases].map((phrase, index) => <span key={index}>{phrase}<b>✳</b></span>)}
      </div>
    </div>
  )
}

function DaySection() {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)
  const reduceMotion = useReducedMotion()
  const isDesktop = useWideViewport()
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const trackX = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion || !isDesktop ? '0%' : '-66.6667%'])

  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    if (reduceMotion || !window.matchMedia('(min-width: 901px)').matches) return
    const next = Math.min(2, Math.round(progress * 2))
    setActive((current) => current === next ? current : next)
  })

  const selectMoment = (index) => {
    setActive(index)
    if (reduceMotion || !window.matchMedia('(min-width: 901px)').matches || !sectionRef.current) return
    const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: sectionTop + window.innerHeight * index, behavior: 'smooth' })
  }

  const item = dayMoments[active]

  return (
    <section ref={sectionRef} className={`day-section${reduceMotion ? ' day-section-static' : ''}`}>
      <div className="day-sticky">
        <div className="day-section-heading">
          <SectionHeading eyebrow="For all the in-between" title="A good routine meets you where you are." copy="Every day has its own rhythm. Find the essentials for yours." />
        </div>
        <div className="day-tabs" role="tablist" aria-label="Daily routines">
          {dayMoments.map((moment, index) => (
            <button type="button" id={`day-tab-${index + 1}`} key={moment.eyebrow} role="tab" aria-controls={isDesktop ? `day-panel-${index + 1}` : 'day-mobile-panel'} aria-selected={active === index} className={active === index ? 'day-tab active' : 'day-tab'} onClick={() => selectMoment(index)}>
              <span>0{index + 1}</span>{moment.eyebrow.split(' / ')[0]}<ArrowUpRight size={17} />
            </button>
          ))}
        </div>
        <div className="day-track-window" id="day-story">
          <motion.div className="day-track" style={{ x: trackX }}>
            {dayMoments.map((moment, index) => (
              <article className={`day-panel day-panel-${index + 1}`} id={`day-panel-${index + 1}`} key={moment.eyebrow} role="tabpanel" aria-labelledby={`day-tab-${index + 1}`}>
                <div className="day-copy">
                  <p className="eyebrow">{moment.eyebrow}</p>
                  <h3 id={`day-panel-title-${index + 1}`}>{moment.title}</h3>
                  <p>{moment.copy}</p>
                  <ul>{moment.list.map((line) => <li key={line}><Check size={15} />{line}</li>)}</ul>
                  <Link to="/suggestions" className="text-link">Explore suggestions <ArrowUpRight size={16} /></Link>
                </div>
                <img src={img(moment.image, 850)} alt="" loading="lazy" />
              </article>
            ))}
          </motion.div>
        </div>
        <motion.div className="day-card day-mobile-card" id="day-mobile-panel" role="tabpanel" aria-labelledby={`day-tab-${active + 1}`} key={active} initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32 }}>
          <div className="day-copy">
            <p className="eyebrow">{item.eyebrow}</p>
            <h3>{item.title}</h3>
            <p>{item.copy}</p>
            <ul>{item.list.map((line) => <li key={line}><Check size={15} />{line}</li>)}</ul>
            <Link to="/suggestions" className="text-link">Explore suggestions <ArrowUpRight size={16} /></Link>
          </div>
          <img src={img(item.image, 850)} alt="" loading="lazy" />
        </motion.div>
      </div>
    </section>
  )
}

function SuggestionStrip({ occasions, loading, error }) {
  return (
    <section className="suggestion-strip section-pad">
      <div className="suggestion-heading">
        <SectionHeading eyebrow="Consider the occasion" title="The right thing, right on time." copy="A little help getting ready for wherever the day takes you." />
        <Link className="text-link" to="/suggestions">Explore every edit <ArrowUpRight size={16} /></Link>
      </div>
      {loading ? <LoadingState label="Putting the edits together" /> : error ? <ErrorState error={error} /> : occasions.length ? (
        <div className="occasion-row">
          {occasions.slice(0, 3).map((occasion, index) => (
            <Link to="/suggestions" className="occasion-card" key={occasion.id}>
              <span>THE EDIT / 0{index + 1}</span><h3>{occasion.title}</h3><p>{occasion.description}</p><ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      ) : <p className="empty-note">Curated suggestions are on their way.</p>}
    </section>
  )
}

function TestimonialSection() {
  const [index, setIndex] = useState(0)
  const quote = testimonials[index]
  return (
    <section className="testimonial-section">
      <div className="testimonial-inner">
        <Reveal>
          <p className="eyebrow">Good words from good people</p>
          <h2>“{quote.quote}”</h2>
          <div className="testimonial-bottom">
            <p><strong>{quote.name}</strong><span>{quote.detail}</span></p>
            <div className="testimonial-controls">
              <button onClick={() => setIndex((index + testimonials.length - 1) % testimonials.length)} aria-label="Previous testimonial">←</button>
              <span>0{index + 1} / 0{testimonials.length}</span>
              <button onClick={() => setIndex((index + 1) % testimonials.length)} aria-label="Next testimonial">→</button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function StandardsSection() {
  return (
    <section className="section-pad standards-section">
      <SectionHeading eyebrow="No noise. Just good choices." title="A better standard for the everyday." copy="No complicated rules. No endless shelves. Just a more thoughtful way to find the things that work for you." />
      <div className="standards-grid">
        <Reveal className="standard-main">
          <Sparkles size={21} />
          <p className="eyebrow">THE GOOD FORM STANDARD</p>
          <h3>Only what<br />earns its place.</h3>
          <p>We’re here for useful products, honest details and routines that fit real life.</p>
          <Link to="/products" className="text-link">Explore the edit <ArrowUpRight size={16} /></Link>
        </Reveal>
        <Reveal className="standard-image" delay={0.1}>
          <img src={img('photo-1608571423902-eed4a5ad8108', 900)} alt="Minimal grooming essentials" loading="lazy" />
          <span>LESS, BUT BETTER / 001</span>
        </Reveal>
      </div>
    </section>
  )
}

function FAQSection() {
  const questions = [
    ['What kind of products can I find here?', 'A little bit of everything that belongs in a considered routine: skincare, beard and hair care, fragrance, shaving, accessories, clothing and everyday essentials.'],
    ['Can you help me choose?', 'Absolutely. Browse our curated suggestions or reach out through WhatsApp and tell us what you are looking for.'],
    ['Can I buy directly from this website?', 'This is a browse-first storefront. For availability, pricing or ordering details, use the WhatsApp enquiry link on any product.'],
    ['How do suggestions work?', 'Each edit is arranged around a moment or occasion, with essentials listed in the order you might use them.'],
  ]
  const [open, setOpen] = useState(0)
  return (
    <section className="section-pad faq-section">
      <div className="faq-heading">
        <SectionHeading eyebrow="A few things worth knowing" title="Good questions, straight answers." />
        <p>Still wondering about something? <Link to="/contact">Come say hello.</Link></p>
      </div>
      <div className="faq-list">
        {questions.map(([question, answer], index) => (
          <div className={`faq-item ${open === index ? 'open' : ''}`} key={question}>
            <button aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>
              <span>{question}</span><span className="faq-plus">{open === index ? '−' : '+'}</span>
            </button>
            {open === index && <p>{answer}</p>}
          </div>
        ))}
      </div>
    </section>
  )
}

export default function HomePage() {
  const heroRef = useRef(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroParallax = useTransform(scrollYProgress, [0, 1], [0, 30])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.12])
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.52])
  const [products, setProducts] = useState([])
  const [occasions, setOccasions] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [loadingOccasions, setLoadingOccasions] = useState(true)
  const [productError, setProductError] = useState(null)
  const [occasionError, setOccasionError] = useState(null)
  const [selectedProduct, setSelectedProduct] = useState(null)

  useEffect(() => {
    fetchProducts({ featured: true }).then(setProducts).catch(setProductError).finally(() => setLoadingProducts(false))
    fetchOccasions().then(setOccasions).catch(setOccasionError).finally(() => setLoadingOccasions(false))
  }, [])

  return (
    <>
      <section className="hero" id="top" ref={heroRef}>
        <div className="hero-fallback" />
        <motion.video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster={img(heroImage, 1800)} style={{ y: reduceMotion ? 0 : heroParallax, scale: reduceMotion ? 1.05 : heroScale, opacity: reduceMotion ? 1 : heroOpacity }} aria-hidden="true">
          <source src={`${import.meta.env.BASE_URL}hero.mp4`} type="video/mp4" />
        </motion.video>
        <div className="hero-overlay" />
        <div className="hero-content">
          <motion.p className="hero-kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>EVERYDAY GOODS, WITH GOOD INTENT</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32, duration: 0.8 }}>Make getting ready<br /><em>feel like you.</em></motion.h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>
            <p>Skincare, scent, hair, beard and all the in-between.<br />A better edit for the everyday ritual.</p>
            <Link className="button button-lime" to="/products">Shop the edit <ArrowUpRight size={17} /></Link>
          </motion.div>
        </div>
        <a href="#intro" className="hero-scroll"><ArrowDown size={16} />SCROLL A LITTLE</a>
        <span className="hero-index">01 — 06 / THE DAILY EDIT</span>
      </section>

      <IntroSection />

      <Marquee />
      <CategorySection />
      <RitualSection />
      <BenefitsSection />
      <ProductSection products={products} loading={loadingProducts} error={productError} onSelect={setSelectedProduct} />
      <DaySection />
      <SuggestionStrip occasions={occasions} loading={loadingOccasions} error={occasionError} />
      <TestimonialSection />
      <StandardsSection />

      <section className="closing-cta">
        <div className="closing-image"><img src={img('photo-1621607512214-68297480165e', 1500)} alt="" loading="lazy" /></div>
        <div className="closing-overlay" />
        <Reveal className="closing-content">
          <p className="eyebrow">A little better, every day</p>
          <h2>Find your<br /><em>good form.</em></h2>
          <p>Start with what feels right. The rest can follow.</p>
          <Link className="button button-lime" to="/products">Explore products <ArrowUpRight size={17} /></Link>
        </Reveal>
      </section>
      <FAQSection />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  )
}
