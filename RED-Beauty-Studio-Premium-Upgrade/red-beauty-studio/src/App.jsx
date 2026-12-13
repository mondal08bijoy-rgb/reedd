import React, { useEffect, useState } from 'react'
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight, ArrowRight, Menu, X, Instagram, Facebook, MapPin,
  Phone, Clock, Sparkles, ChevronDown, Check, Star, Heart, Flower2,
  Scissors, CalendarDays, MessageCircle, Mail, Plus, Minus
} from 'lucide-react'

const img = {
  hero: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=2000&q=88',
  hair: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=1100&q=85',
  skin: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1100&q=85',
  bridal: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1100&q=85',
  spa: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=85',
  interior: 'https://images.unsplash.com/photo-1600949021084-8a7d4f3a4f47?auto=format&fit=crop&w=1500&q=85',
  portrait: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85',
  makeup: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=85',
  hair2: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1200&q=85',
  face: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=85',
  room: 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=1200&q=85'
}

const services = [
  { title: 'Hair Studio', tag: '01 / HAIR', desc: 'Thoughtful cuts, colour and treatments that bring out your own signature.', image: img.hair, items: ['Hair cut & styling', 'Hair colour', 'Keratin & smoothing', 'Hair spa & treatments'] },
  { title: 'Skin Rituals', tag: '02 / SKIN', desc: 'Restorative facial experiences and skincare rituals tailored to you.', image: img.skin, items: ['Signature facial', 'Deep cleansing', 'Hydra care', 'Skin consultation'] },
  { title: 'Bridal Artistry', tag: '03 / BRIDAL', desc: 'A considered, personal approach to the moments you will remember forever.', image: img.bridal, items: ['Bridal makeup', 'Groom makeover', 'Engagement looks', 'Pre-bridal care'] },
  { title: 'Spa & Wellness', tag: '04 / WELLNESS', desc: 'A pause from the everyday, with calming body and wellness therapies.', image: img.spa, items: ['Body therapy', 'Aromatherapy', 'Relaxation rituals', 'Body care'] }
]

const branches = [
  { name: 'Banani Studio', area: 'Banani, Dhaka', address: 'House 75, Road 11, Banani, Dhaka', phone: '+880 1700-000000', hours: '10:00 AM – 8:00 PM' },
  { name: 'Mohammadpur Studio', area: 'Mohammadpur, Dhaka', address: 'Mohammadpur, Dhaka, Bangladesh', phone: '+880 1700-000000', hours: '10:00 AM – 8:00 PM' },
  { name: 'Mirpur Studio', area: 'Mirpur, Dhaka', address: 'Mirpur, Dhaka, Bangladesh', phone: '+880 1700-000000', hours: '10:00 AM – 8:00 PM' }
]

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) { setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 120) }
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname, hash])
  return null
}

function Reveal({ children, className = '', delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}

function Header() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])
  const links = [['Home','/'],['Our story','/about'],['Services','/services'],['The RED Edit','/#signature'],['Bridal','/bridal'],['Journal','/gallery'],['Locations','/locations']]
  return <header className="header">
    <div className="header-inner">
      <Link to="/" className="brand" aria-label="RED Beauty Studio home"><img src="/images/red-logo.jpg" alt="RED by Afroza Parveen" /></Link>
      <nav className={`nav ${open ? 'nav-open' : ''}`}>
        {links.map(([label,path]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}
        <Link to="/book" className="nav-book">Book a visit <ArrowUpRight size={15}/></Link>
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    </div>
  </header>
}

function Footer() {
  return <footer className="footer">
    <div className="footer-top">
      <div className="footer-brand"><img src="/images/red-logo.jpg" alt="RED by Afroza Parveen"/><p>Beauty, thoughtfully considered.<br/>A little time for yourself changes everything.</p></div>
      <div><span className="footer-label">EXPLORE</span><Link to="/about">Our story</Link><Link to="/services">Services</Link><Link to="/bridal">Bridal studio</Link><Link to="/gallery">Gallery</Link></div>
      <div><span className="footer-label">VISIT</span><Link to="/locations">Our locations</Link><Link to="/book">Book an appointment</Link><a href="mailto:hello@redparlorbd.com">Email us</a><a href="tel:+8801700000000">Call the studio</a></div>
      <div><span className="footer-label">FOLLOW ALONG</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={15}/> Instagram</a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer"><Facebook size={15}/> Facebook</a><p className="footer-note">Dhaka, Bangladesh</p></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} RED Beauty Studio. All rights reserved.</span><span>By Afroza Parveen · The art of feeling like you.</span></div>
  </footer>
}

function FloatingBook() {
  return <Link to="/book" className="floating-book"><CalendarDays size={16}/> <span>Book a visit</span></Link>
}

function SectionHeading({ eyebrow, title, text, light=false }) {
  return <div className={`section-heading ${light ? 'light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function SignatureFinder() {
  const [mood, setMood] = useState('everyday')
  const options = {
    everyday: { label: 'Everyday polish', title: 'A little refresh, just for you.', copy: 'A considered cut, a fresh style or a glow-focused facial can make an ordinary day feel a little more special.', picks: ['Hair cut & styling', 'Signature facial'], service: 'Hair Studio' },
    occasion: { label: 'A moment to celebrate', title: 'Make the moment yours.', copy: 'For weddings, celebrations and days worth remembering, start with a personal conversation about the look you have in mind.', picks: ['Bridal makeup', 'Event styling'], service: 'Bridal Artistry' },
    reset: { label: 'Reset & restore', title: 'Take a pause. Feel renewed.', copy: 'Slow down with a restorative skin or wellness experience designed around the kind of care you are looking for.', picks: ['Restorative facial', 'Relaxation ritual'], service: 'Spa & Wellness' }
  }
  const current = options[mood]
  return <div className="signature-tool">
    <div className="signature-choices" role="group" aria-label="Choose your beauty mood">
      {Object.entries(options).map(([key, item], i) => <button key={key} className={mood === key ? 'signature-choice active' : 'signature-choice'} onClick={() => setMood(key)}><span>0{i+1}</span><strong>{item.label}</strong><ArrowUpRight size={17}/></button>)}
    </div>
    <AnimatePresence mode="wait"><motion.div key={mood} className="signature-result" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} transition={{duration:.3}}>
      <span className="eyebrow">YOUR RED STARTING POINT</span><h3>{current.title}</h3><p>{current.copy}</p><div className="signature-picks">{current.picks.map(p=><span key={p}><Check size={14}/>{p}</span>)}</div><Link to="/book" state={{service:current.service}} className="button button-dark">Explore your experience <ArrowUpRight size={16}/></Link>
    </motion.div></AnimatePresence>
    <div className="signature-foot"><span>01 — 03</span><span>YOUR BEAUTY, YOUR WAY.</span></div>
  </div>
}

function Home() {
  const [active, setActive] = useState(0)
  return <>
    <section className="hero">
      <div className="hero-image" style={{backgroundImage:`url(${img.hero})`}}/>
      <div className="hero-shade"/>
      <div className="hero-content">
        <motion.span className="hero-kicker" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.2}}>A BEAUTY EXPERIENCE, REIMAGINED</motion.span>
        <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.35}}>The art of<br/><em>feeling like you.</em></motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}>Where beauty meets the world. Discover a more considered kind of care at RED.</motion.p>
        <motion.div className="hero-actions" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:1}}><Link to="/book" className="button button-light">Book your experience <ArrowUpRight size={17}/></Link><Link to="/services" className="text-link light-link">Explore services <ArrowRight size={16}/></Link></motion.div>
      </div>
      <div className="hero-index"><span>01</span><i/><span>04</span></div>
      <div className="hero-caption">BEAUTY · CARE · CONFIDENCE</div>
    </section>

    <section className="intro section-pad">
      <Reveal><div className="intro-mark">R<span>.</span></div></Reveal>
      <Reveal delay={.1}><div className="intro-copy"><span className="eyebrow">WELCOME TO RED</span><h2>Not a new you.<br/><em>A more you, you.</em></h2><p>At RED, beauty is personal. It is in the details, the care, and the confidence that stays with you long after you leave. Our team brings together artistry and experience to make every visit feel entirely yours.</p><Link to="/about" className="under-link">Discover our story <ArrowUpRight size={16}/></Link></div></Reveal>
      <Reveal delay={.2}><div className="intro-photo"><img src={img.interior} alt="A calm, considered beauty studio"/><span>THE RED EXPERIENCE — EST. 2009</span></div></Reveal>
    </section>

    <section className="services-section section-pad">
      <div className="section-top"><SectionHeading eyebrow="THE RED MENU" title={<>A ritual for<br/><em>every version of you.</em></>} text="From everyday refreshes to once-in-a-lifetime moments, find the care that feels right."/><Link to="/services" className="under-link desktop-link">View all services <ArrowUpRight size={16}/></Link></div>
      <div className="service-grid">{services.map((s,i)=><Reveal key={s.title} delay={i*.08}><Link to={i===2?'/bridal':'/services'} className="service-card"><div className="service-image"><img src={s.image} alt={s.title}/><span className="service-number">0{i+1}</span><span className="service-arrow"><ArrowUpRight/></span></div><div className="service-meta"><span>{s.tag}</span><h3>{s.title}</h3><p>{s.desc}</p></div></Link></Reveal>)}</div>
      <Link to="/services" className="under-link mobile-link">View all services <ArrowUpRight size={16}/></Link>
    </section>

    <section className="signature-finder section-pad" id="signature">
      <div className="signature-glow" aria-hidden="true" />
      <Reveal><div className="signature-intro"><span className="eyebrow">A LITTLE PERSONAL, A LOT OF YOU</span><h2>Meet your<br/><em>RED ritual.</em></h2><p>Not sure what to book? Choose the feeling you are after and discover a starting point for your next visit.</p><span className="signature-note"><Sparkles size={15}/> THE RED EDIT · PERSONAL BEAUTY DISCOVERY</span></div></Reveal>
      <SignatureFinder />
    </section>

    <section className="quote-band"><div className="quote-orb">“</div><Reveal><p>Beauty is not about becoming someone else.<br/><em>It is about coming home to yourself.</em></p><span>THE RED PHILOSOPHY</span></Reveal></section>

    <section className="bridal-feature section-pad">
      <Reveal><div className="bridal-image"><img src={img.bridal} alt="Bridal beauty artistry"/><span className="image-stamp">A DAY<br/>TO REMEMBER</span></div></Reveal>
      <Reveal delay={.15}><div className="bridal-copy"><span className="eyebrow">FOR YOUR FOREVER MOMENTS</span><h2>Every detail.<br/><em>Every feeling.</em></h2><p>Your wedding day deserves a look that feels unmistakably yours. Our bridal team brings artistry, thoughtful preparation and calm confidence to every moment.</p><Link to="/bridal" className="button button-dark">Discover bridal <ArrowUpRight size={17}/></Link></div></Reveal>
    </section>

    <section className="locations-strip section-pad">
      <Reveal><SectionHeading eyebrow="FIND YOUR RED" title={<>A little closer<br/><em>to you.</em></>} text="Three welcoming spaces across Dhaka. Your next favourite ritual is closer than you think."/></Reveal>
      <div className="location-mini-grid">{branches.map((b,i)=><Reveal key={b.name} delay={i*.1}><Link to="/locations" className="location-mini"><span>0{i+1}</span><h3>{b.name}</h3><p>{b.area}</p><ArrowUpRight size={18}/></Link></Reveal>)}</div>
    </section>
    <section className="closing-cta"><span className="eyebrow">YOUR TIME. YOUR RITUAL.</span><h2>Make a little room<br/><em>for yourself.</em></h2><Link to="/book" className="button button-light">Plan your visit <ArrowUpRight size={17}/></Link></section>
  </>
}

function About() {
  return <PageHero eyebrow="THE STORY OF RED" title={<>Beauty, with<br/><em>a point of view.</em></>} image={img.interior} intro="A place built around care, craft and the belief that feeling good in your own skin never goes out of style.">
    <section className="story section-pad"><div className="story-year"><span>EST.</span><strong>2009</strong><i>Dhaka, Bangladesh</i></div><div className="story-text"><span className="eyebrow">OUR BEGINNING</span><h2>It started with<br/><em>a simple belief.</em></h2><p>RED was created to make beauty feel more personal. Since 2009, our focus has been on thoughtful service, skilled artistry and a welcoming experience where every guest feels seen.</p><p>Today, RED continues to grow across Dhaka while holding on to the details that matter: listening first, caring deeply and celebrating every individual's style.</p><Link to="/locations" className="under-link">Find your nearest studio <ArrowUpRight size={16}/></Link></div></section>
    <section className="values section-pad"><SectionHeading eyebrow="WHAT GUIDES US" title={<>The feeling behind<br/><em>everything we do.</em></>}/><div className="value-grid">{[['01','Personal, always','Your style, your comfort, your definition of beautiful.'],['02','Craft with care','A thoughtful approach, backed by skill and attention to detail.'],['03','A moment for you','A welcoming space to pause, reset and leave feeling refreshed.']].map(v=><div className="value-card" key={v[0]}><span>{v[0]}</span><h3>{v[1]}</h3><p>{v[2]}</p></div>)}</div></section>
    <section className="founder section-pad"><div className="founder-photo"><img src={img.portrait} alt="Beauty portrait"/></div><div><span className="eyebrow">THE PERSON BEHIND THE VISION</span><h2>Afroza<br/><em>Parveen.</em></h2><p>RED carries the name and vision of Afroza Parveen — a belief in beauty that feels expressive, welcoming and individual. The studio's next chapter continues to be shaped by that original spirit.</p><span className="signature">Afroza Parveen</span></div></section>
  </PageHero>
}

function PageHero({eyebrow,title,image, intro, children}) {
  return <><section className="page-hero"><div className="page-hero-photo" style={{backgroundImage:`url(${image})`}}/><div className="page-hero-overlay"/><div className="page-hero-content"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{intro&&<p>{intro}</p>}</div><span className="page-hero-side">RED BEAUTY STUDIO · DHAKA</span></section>{children}</>
}

function Services() {
  const [expanded,setExpanded] = useState(0)
  return <PageHero eyebrow="THE RED MENU" title={<>Care that<br/><em>feels like you.</em></>} image={img.hair} intro="A considered collection of beauty, hair, skin and wellness experiences.">
    <section className="service-detail-list section-pad">{services.map((s,i)=><Reveal key={s.title}><article className={`detail-row ${expanded===i?'detail-active':''}`}><button className="detail-main" onClick={()=>setExpanded(expanded===i?-1:i)}><span className="detail-no">0{i+1}</span><div><span className="eyebrow">{s.tag}</span><h2>{s.title}</h2><p>{s.desc}</p></div><span className="detail-toggle">{expanded===i?<Minus/>:<Plus/>}</span></button><AnimatePresence>{expanded===i&&<motion.div className="detail-expanded" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}><img src={s.image} alt={s.title}/><div><h3>Explore the experience</h3><ul>{s.items.map(item=><li key={item}><Check size={15}/>{item}</li>)}</ul><Link to="/book" className="under-link">Enquire or book <ArrowUpRight size={16}/></Link></div></motion.div>}</AnimatePresence></article></Reveal>)}</section>
    <section className="soft-cta"><h2>Not sure where to start?</h2><p>Tell us what you are looking for. We will help you find the right experience.</p><Link to="/book" className="button button-dark">Talk to our team <ArrowUpRight size={17}/></Link></section>
  </PageHero>
}

function Bridal() {
  return <PageHero eyebrow="THE BRIDAL STUDIO" title={<>For the day<br/><em>that stays forever.</em></>} image={img.bridal} intro="A personal beauty experience for your most meaningful moments.">
    <section className="bridal-intro section-pad"><div><span className="eyebrow">YOUR MOMENT, YOUR LOOK</span><h2>Made to feel<br/><em>like you.</em></h2><p>From the first conversation to the final touch, our bridal experience is built around your style, your outfit and the feeling you want to carry into your day. We believe the best bridal look is one that feels natural, confident and completely yours.</p><Link to="/book" className="button button-dark">Enquire about bridal <ArrowUpRight size={17}/></Link></div><img src={img.makeup} alt="Bridal makeup inspiration"/></section>
    <section className="bridal-gallery section-pad"><SectionHeading eyebrow="THE DETAILS MATTER" title={<>A look for every<br/><em>kind of forever.</em></>}/><div className="mosaic"><img src={img.bridal} alt="Bridal inspiration"/><img src={img.makeup} alt="Makeup artistry"/><img src={img.portrait} alt="Beauty portrait"/></div></section>
    <section className="bridal-process section-pad"><SectionHeading eyebrow="THE EXPERIENCE" title="A thoughtful process."/><div className="process-grid">{[['01','A conversation','We learn about your event, style and expectations.'],['02','The preparation','Plan your look and the details that make it yours.'],['03','Your moment','Enjoy a calm, considered experience on your special day.']].map(x=><div key={x[0]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}</div><p className="fine-print">Bridal availability, packages and pricing are confirmed directly with the studio.</p></section>
  </PageHero>
}

function Gallery() {
  const photos=[img.hair,img.skin,img.bridal,img.spa,img.makeup,img.interior,img.face,img.hair2,img.room]
  const [selected,setSelected]=useState(null)
  return <PageHero eyebrow="A VISUAL NOTEBOOK" title={<>The RED<br/><em>point of view.</em></>} image={img.makeup} intro="A glimpse into the details, spaces and artistry that make up the RED experience.">
    <section className="gallery-section section-pad"><div className="gallery-top"><span className="eyebrow">SELECTED MOMENTS · 2026</span><p>Explore the gallery. Tap any image to take a closer look.</p></div><div className="gallery-grid">{photos.map((p,i)=><motion.button key={p} className={`gallery-item gallery-item-${i%5}`} onClick={()=>setSelected(i)} whileHover={{y:-5}}><img src={p} alt={`RED beauty gallery ${i+1}`}/><span>0{i+1} <ArrowUpRight size={14}/></span></motion.button>)}</div></section>
    <AnimatePresence>{selected!==null&&<motion.div className="lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}><button aria-label="Close gallery" className="lightbox-close"><X/></button><img src={photos[selected]} alt="Selected gallery image"/><span>{String(selected+1).padStart(2,'0')} / 09</span></motion.div>}</AnimatePresence>
  </PageHero>
}

function Locations() {
  return <PageHero eyebrow="COME FIND US" title={<>Your RED.<br/><em>Your neighbourhood.</em></>} image={img.interior} intro="Three welcoming studios across Dhaka, each ready to make a little time for you.">
    <section className="locations-list section-pad">{branches.map((b,i)=><Reveal key={b.name}><article className="branch-card"><div className="branch-count">0{i+1}</div><div className="branch-info"><span className="eyebrow">{b.area}</span><h2>{b.name}</h2><p><MapPin size={16}/>{b.address}</p><p><Phone size={16}/>{b.phone}</p><p><Clock size={16}/>{b.hours} <small>· Hours shown are demo placeholders</small></p></div><div className="branch-actions"><a href={`tel:${b.phone.replace(/[^+0-9]/g,'')}`} className="button button-dark">Call studio <Phone size={15}/></a><Link to="/book" className="under-link">Book this studio <ArrowUpRight size={16}/></Link></div></article></Reveal>)}</section>
    <section className="location-note"><MapPin/><h2>Good things are<br/><em>closer than you think.</em></h2><p>Choose your preferred branch when making an appointment. Our team will help confirm the details.</p></section>
  </PageHero>
}

function Book() {
  const [sent,setSent]=useState(false)
  const [form,setForm]=useState({name:'',phone:'',branch:'Banani Studio',service:window.history.state?.usr?.service || 'Hair Studio',date:'',time:'',notes:''})
  const update=e=>setForm({...form,[e.target.name]:e.target.value})
  const submit=e=>{e.preventDefault();setSent(true)}
  return <PageHero eyebrow="MAKE TIME FOR YOU" title={<>Your next ritual<br/><em>starts here.</em></>} image={img.spa} intro="Share a few details and our team can help arrange your visit.">
    <section className="booking-wrap section-pad"><div className="booking-aside"><span className="eyebrow">THE FIRST STEP</span><h2>Let's make<br/><em>it yours.</em></h2><p>Tell us a little about the experience you have in mind. This demo form shows the booking journey; your appointment is not confirmed until the studio contacts you.</p><div className="booking-contact"><p><Phone size={16}/> +880 1700-000000</p><p><Clock size={16}/> Daily · 10 AM – 8 PM <small>(demo hours)</small></p><p><MapPin size={16}/> Dhaka, Bangladesh</p></div></div>
      <div className="booking-form-card">{sent?<motion.div className="success-state" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}}><div className="success-icon"><Check/></div><span className="eyebrow">REQUEST RECEIVED — DEMO</span><h2>Thank you,<br/><em>{form.name || 'there'}.</em></h2><p>Your sample request has been recorded on this page. No message has been sent to the salon. In a live version, the team would contact you to confirm availability.</p><button className="button button-dark" onClick={()=>{setSent(false);setForm({...form,name:'',phone:'',date:'',time:'',notes:''})}}>Make another request <ArrowRight size={16}/></button></motion.div>:<form onSubmit={submit}><div className="form-heading"><span className="eyebrow">APPOINTMENT REQUEST</span><span>01 — 02</span></div><h3>Tell us about your visit.</h3><div className="form-grid"><label>Your name<input name="name" value={form.name} onChange={update} required placeholder="Full name"/></label><label>Phone number<input name="phone" value={form.phone} onChange={update} required placeholder="+880"/></label><label>Preferred studio<select name="branch" value={form.branch} onChange={update}>{branches.map(b=><option key={b.name}>{b.name}</option>)}</select></label><label>I'm interested in<select name="service" value={form.service} onChange={update}>{services.map(s=><option key={s.title}>{s.title}</option>)}</select></label><label>Preferred date<input type="date" name="date" value={form.date} onChange={update} min={new Date().toISOString().split('T')[0]}/></label><label>Preferred time<select name="time" value={form.time} onChange={update}><option value="">Select a time</option>{['10:00 AM','11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM'].map(t=><option key={t}>{t}</option>)}</select></label><label className="full-field">Anything else we should know?<textarea name="notes" value={form.notes} onChange={update} rows="3" placeholder="Share any preferences or questions…"/></label></div><button className="button button-dark submit-button" type="submit">Send appointment request <ArrowUpRight size={17}/></button><p className="form-disclaimer">Demo interaction only · No data is sent or stored.</p></form>}</div>
    </section>
  </PageHero>
}

function Contact() {
  return <PageHero eyebrow="WE WOULD LOVE TO HEAR FROM YOU" title={<>Let's start<br/><em>a conversation.</em></>} image={img.room} intro="Questions, ideas or a little help choosing your service? Our team is here for you.">
    <section className="contact-layout section-pad"><div><span className="eyebrow">GET IN TOUCH</span><h2>We're just<br/><em>a hello away.</em></h2><p>For appointment enquiries, service details and branch information, please contact your preferred studio directly.</p><a className="contact-line" href="tel:+8801700000000"><Phone/>+880 1700-000000 <ArrowUpRight/></a><a className="contact-line" href="mailto:hello@redparlorbd.com"><Mail/>hello@redparlorbd.com <ArrowUpRight/></a><a className="contact-line" href="https://wa.me/8801700000000" target="_blank" rel="noreferrer"><MessageCircle/>WhatsApp the studio <ArrowUpRight/></a></div><div className="contact-image"><img src={img.interior} alt="RED studio interior"/><span>WE LOOK FORWARD TO WELCOMING YOU.</span></div></section><section className="contact-bottom"><Link to="/locations">Explore our locations <ArrowUpRight/></Link><Link to="/book">Request an appointment <ArrowUpRight/></Link></section>
  </PageHero>
}

function NotFound(){return <div className="not-found"><span className="eyebrow">404 · LOST IN THE DETAILS?</span><h1>This page took<br/><em>a little detour.</em></h1><Link to="/" className="button button-dark">Back to home <ArrowUpRight/></Link></div>}

export default function App() {
  return <><ScrollToTop/><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/bridal" element={<Bridal/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/locations" element={<Locations/>}/><Route path="/book" element={<Book/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/><FloatingBook/></>
}