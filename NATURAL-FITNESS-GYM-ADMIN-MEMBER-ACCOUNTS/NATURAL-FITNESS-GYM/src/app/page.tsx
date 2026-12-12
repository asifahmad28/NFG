import Image from "next/image";
import { ArrowRight, ArrowUpRight, Award, Clock3, Dumbbell, HeartPulse, Instagram, MapPin, Phone, ShieldCheck, Users, Zap } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";

const facilities = [
  { title: "Strength Training", text: "A focused space for building strength with guided, progressive training.", image: "photo-1534438327276-14e5300c3a48" },
  { title: "Cardio Zone", text: "A dedicated area for conditioning, endurance and everyday movement.", image: "photo-1576678927484-cc907957088c" },
  { title: "Free Weights", text: "A versatile training floor with room to learn and improve your technique.", image: "photo-1583454110551-21f2fa2afe61" }
];
const plans = [
  { name: "01 MONTH", price: "Set your rate", detail: "A flexible starting point", featured: false },
  { name: "03 MONTHS", price: "Set your rate", detail: "Build a consistent routine", featured: true },
  { name: "06 MONTHS", price: "Set your rate", detail: "Commit to steady progress", featured: false },
  { name: "12 MONTHS", price: "Set your rate", detail: "Your long-term membership", featured: false }
];

export default function Home() {
  return <main>
    <SiteHeader/>
    <section className="hero">
      <div className="hero-image"/>
      <div className="hero-shade"/>
      <div className="container hero-content">
        <div className="eyebrow"><span/> NATURAL FITNESS GYM <span className="eyebrow-line"/></div>
        <h1>BUILD YOUR BODY.<br/><em>TRANSFORM</em> YOUR LIFE.</h1>
        <p>A welcoming space to move with purpose, build healthy habits and become stronger — one session at a time.</p>
        <div className="hero-actions"><a className="button button-red" href="#plans">Explore Membership <ArrowUpRight size={17}/></a><a className="button button-outline" href="#about">Discover Our Gym <ArrowRight size={17}/></a></div>
        <div className="hero-proof"><div className="proof-icon"><Dumbbell size={20}/></div><div><strong>TRAIN HARD. STAY NATURAL.</strong><small>Strength • Consistency • Community</small></div></div>
      </div>
      <div className="hero-side-label">EST. FOR YOUR NEXT CHAPTER</div>
    </section>

    <section className="ticker"><div className="container ticker-inner"><span>MOVE WITH PURPOSE</span><b>✳</b><span>TRAIN WITH CONFIDENCE</span><b>✳</b><span>STAY NATURAL</span><b>✳</b><span>GROW TOGETHER</span></div></section>

    <section className="section about-section" id="about"><div className="container about-grid">
      <div className="about-visual"><Image src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85" alt="Modern gym training floor" fill sizes="(max-width: 800px) 100vw, 50vw"/><div className="image-stamp"><span>NF</span><small>TRAIN<br/>NATURAL</small></div></div>
      <div className="about-copy"><div className="eyebrow red-eyebrow">WHO WE ARE</div><h2>MORE THAN A GYM.<br/><em>A PLACE TO GROW.</em></h2><p className="lead">Natural Fitness Gym is built around a simple belief: real progress comes from consistency, good guidance and a supportive environment.</p><p>Whether you are taking your first step or refining your training routine, our goal is to help you feel confident, capable and welcome on the gym floor.</p><a className="under-link" href="#facilities">Explore our facilities <ArrowUpRight size={16}/></a>
        <div className="value-row"><div><ShieldCheck/><strong>Supportive</strong><small>People-first training</small></div><div><Award/><strong>Purposeful</strong><small>Progress at your pace</small></div><div><HeartPulse/><strong>Balanced</strong><small>Healthy habits for life</small></div></div>
      </div>
    </div></section>

    <section className="section facilities-section" id="facilities"><div className="container"><div className="section-heading"><div><div className="eyebrow red-eyebrow">THE TRAINING FLOOR</div><h2>ROOM TO <em>GET STRONGER.</em></h2></div><p>Thoughtfully arranged spaces and equipment to support a variety of training goals.</p></div>
      <div className="facility-grid">{facilities.map((f, i)=><article className="facility-card" key={f.title}><div className="facility-photo"><Image src={`https://images.unsplash.com/${f.image}?auto=format&fit=crop&w=900&q=85`} alt={f.title} fill sizes="(max-width: 800px) 100vw, 33vw"/><span>0{i+1}</span></div><div className="facility-info"><h3>{f.title}</h3><p>{f.text}</p><ArrowUpRight size={19}/></div></article>)}</div>
    </div></section>

    <section className="section plans-section" id="plans"><div className="container"><div className="center-heading"><div className="eyebrow red-eyebrow">FIND YOUR FIT</div><h2>MEMBERSHIP <em>OPTIONS.</em></h2><p>Choose a duration that works for you. Final rates and benefits are managed by the gym team.</p></div><div className="plan-grid">{plans.map(p=><article className={`plan-card ${p.featured ? "plan-featured" : ""}`} key={p.name}>{p.featured && <span className="popular-tag">MEMBER FAVOURITE</span>}<div className="plan-name">{p.name}</div><h3>{p.price}</h3><p>{p.detail}</p><ul><li>Access to gym facilities</li><li>Member support</li><li>Personal progress tracking</li></ul><a className={p.featured ? "button button-red" : "button button-outline"} href="#contact">Ask about this plan <ArrowUpRight size={16}/></a></article>)}</div></div></section>

    <section className="trainer-section" id="trainers"><div className="trainer-photo"/><div className="container trainer-content"><div className="trainer-panel"><div className="eyebrow">GUIDANCE THAT MOVES YOU</div><h2>GOOD COACHING.<br/><em>BETTER HABITS.</em></h2><p>Meet our trainers in person and find the right support for your goals. Trainer profiles and specializations will be updated by the gym team.</p><a className="button button-red" href="#contact">Meet the team <ArrowUpRight size={16}/></a></div></div></section>

    <section className="section community-section"><div className="container community-grid"><div><div className="eyebrow red-eyebrow">THE NATURAL WAY</div><h2>CONSISTENCY IS<br/><em>YOUR SUPERPOWER.</em></h2><p>Show up, learn, move and keep going. We are here to make your training experience feel clear, motivating and sustainable.</p><a className="under-link" href="/member">Already a member? Visit your portal <ArrowUpRight size={16}/></a></div><div className="community-stats"><div><Users/><strong>YOUR COMMUNITY</strong><small>Encouragement at every level</small></div><div><Clock3/><strong>YOUR ROUTINE</strong><small>Build consistency over time</small></div><div><Zap/><strong>YOUR PROGRESS</strong><small>Small steps, meaningful change</small></div></div></div></section>

    <footer className="footer" id="contact"><div className="container footer-main"><div><div className="footer-brand"><Image src="/images/natural-fitness-logo.webp" alt="Natural Fitness Gym logo" width={84} height={84}/><div><strong>NATURAL</strong><small>FITNESS GYM</small></div></div><p>TRAIN HARD. STAY NATURAL.</p></div><div className="footer-contact"><h3>GET IN TOUCH</h3><p><Phone size={16}/> Add your gym phone number</p><p><MapPin size={16}/> Add your gym address</p><p><Instagram size={16}/> Add your social media link</p></div><div className="footer-links"><h3>QUICK LINKS</h3><a href="#about">About us</a><a href="#facilities">Facilities</a><a href="#plans">Membership</a><a href="/admin/login">Admin login</a><a href="/member/login">Member login</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Natural Fitness Gym. All rights reserved.</span><span>TRAIN HARD. STAY NATURAL.</span></div></footer>
  </main>;
}
