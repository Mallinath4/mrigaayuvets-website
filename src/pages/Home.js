import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { servicesData } from '../data/siteData';
import '../App.css';

const heroSlides = [
  { image:'/images/generated/mrigaayuvets-home-vet.webp', title:'Veterinary care, in the comfort of home.', caption:'Thoughtful care for dogs and cats across Mumbai' },
  { image:'/images/home/veterinary-care.webp', title:'A calmer way to care for your pet.', caption:'Home consultations and preventive health support' },
  { image:'/images/home/pet-checkup.webp', title:'Small steps for a healthier life.', caption:'Vaccination and wellness guidance for pets' },
  { image:'/images/home/pet-family.webp', title:'Because every pet deserves gentle care.', caption:'Support for the pets who make a house a home' }
];
const fallbackDoctors = [
  { name:'Dr. Siddheshwar Khonde', role:'BVSc & AH', image:'/images/siddhu.png', bio:'Small-animal care, preventive medicine and veterinary support.' },
  { name:'Dr. Ganesh Jagtap', role:'Internal Medicine Specialist', image:'/images/Ganesh.jpg', bio:'Pet internal medicine, diagnostics and long-term wellness.' },
  { name:'Dr. Ankit Chavan', role:'BVSc & AH', image:'/images/Aniket.jpg', bio:'Small-animal treatment and diagnostic support.' }
];
const faqs = [
  ['Do you provide veterinary home visits in Mumbai?', 'MrigaAayu Vets accepts enquiries for veterinary home visits in Mumbai. Share your location, pet details and concern to confirm service availability.'],
  ['Can I book a home visit for my cat?', 'You can enquire about a home consultation for cats as well as dogs. Mention your cat’s age, symptoms and any handling concerns when requesting an appointment.'],
  ['What services can be requested at home?', 'Depending on the pet’s condition and the service required, you can enquire about consultations, vaccination, deworming, basic treatment, grooming, wound follow-up and other support. Some procedures require a suitably equipped clinic or hospital.'],
  ['How do I book a veterinarian?', 'Use the appointment form or contact the team by phone or WhatsApp. Share your area in Mumbai, your pet’s species and the reason for the visit.'],
  ['What should I do if my pet has an emergency?', 'Contact a veterinarian immediately. Severe breathing difficulty, collapse, uncontrolled bleeding, seizures or suspected poisoning need urgent in-person veterinary care and may require a hospital rather than a home visit.']
];

function Home(){
  const [doctors,setDoctors]=useState(fallbackDoctors);
  const [slide,setSlide]=useState(0);
  const [faqOpen,setFaqOpen]=useState(0);
  const [christmasOfferOpen,setChristmasOfferOpen]=useState(false);
  const services=useMemo(()=>Object.values(servicesData).slice(0,6),[]);
  const serviceImages={vaccination:'/images/generated/home-vaccination.jpg',general_treatment:'/images/home/vet-examination.webp',deworming:'/images/home/puppy-care.webp',grooming:'/images/generated/services-grooming.jpg',nail_trimming:'/images/nail.jpeg',dental_care:'/images/generated/home-dental.jpg'};
  useEffect(()=>{ fetch('/api/doctors').then(r=>r.ok?r.json():null).then(data=>{ if(data?.doctors?.length) setDoctors(data.doctors.slice(0,3).map(d=>({name:d.name,role:d.qualification||'Veterinarian',image:d.image||'/images/siddhu.png',bio:d.bio||'Veterinary care and support for pets.'}))); }).catch(()=>{}); },[]);
  useEffect(()=>{ const id=setInterval(()=>setSlide(v=>(v+1)%heroSlides.length),6500); return()=>clearInterval(id); },[]);
  useEffect(()=>{
    // Show the Christmas campaign only from 18 Dec 2026 through 31 Dec 2026
    // (inclusive), using the visitor's local calendar date.
    const now=new Date();
    const campaignStart=new Date(2026,11,18,0,0,0,0);
    const campaignEnd=new Date(2027,0,1,0,0,0,0);
    if(now<campaignStart || now>=campaignEnd) return undefined;

    let dismissedAt=0;
    try { dismissedAt=Number(window.localStorage.getItem('mv-christmas-offer-dismissed-v2')||0); } catch (_) {}
    const sevenDays=7*24*60*60*1000;
    if(!dismissedAt || Date.now()-dismissedAt>sevenDays){
      const timer=window.setTimeout(()=>setChristmasOfferOpen(true),1200);
      return ()=>window.clearTimeout(timer);
    }
    return undefined;
  },[]);
  useEffect(()=>{
    if(!christmasOfferOpen) return undefined;
    const onKeyDown=(event)=>{ if(event.key==='Escape'){ setChristmasOfferOpen(false); try { window.localStorage.setItem('mv-christmas-offer-dismissed-v2',String(Date.now())); } catch (_) {} } };
    window.addEventListener('keydown',onKeyDown);
    return ()=>window.removeEventListener('keydown',onKeyDown);
  },[christmasOfferOpen]);
  const closeChristmasOffer=()=>{
    setChristmasOfferOpen(false);
    try { window.localStorage.setItem('mv-christmas-offer-dismissed-v2',String(Date.now())); } catch (_) {}
  };
  useEffect(()=>{
    const sections=document.querySelectorAll('.home-reveal');
    if(!('IntersectionObserver' in window)){ sections.forEach(section=>section.classList.add('is-visible')); return undefined; }
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }),{threshold:0.08,rootMargin:'0px 0px -24px 0px'});
    sections.forEach(section=>observer.observe(section));
    return()=>observer.disconnect();
  },[]);
  const current=heroSlides[slide];
  return <div className="site-page home-page">
    {christmasOfferOpen && <div className="christmas-offer-backdrop" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget) closeChristmasOffer();}}>
      <section className="christmas-offer-modal" role="dialog" aria-modal="true" aria-labelledby="christmas-offer-title" aria-describedby="christmas-offer-copy">
        <button className="christmas-offer-close" type="button" onClick={closeChristmasOffer} aria-label="Close Christmas offer">×</button>
        <div className="christmas-offer-sparkles" aria-hidden="true">✦　❄　✦</div>
        <div className="christmas-offer-icon" aria-hidden="true">🎄🐾</div>
        <span className="christmas-offer-kicker">A Little Festive Love for Your Furry Family</span>
        <h2 id="christmas-offer-title">Make This Christmas <em>Happier &amp; Healthier</em>! 🎁</h2>
        <p id="christmas-offer-copy">Because their happiness is the best gift. Celebrate the season with thoughtful pet-care packages and convenient home-visit support from MrigaAayu Vets.</p>
        <div className="christmas-offer-perks" aria-label="Pet care services">
          <span>🐾 Wellness Checks</span><span>💉 Vaccination Support</span><span>🏡 Gentle Care at Home</span>
        </div>
        <p className="christmas-offer-note">Tell us what your pet needs. Our team will help you explore the available festive packages and find a convenient appointment.</p>
        <a className="christmas-offer-cta" href="https://wa.me/918208657969?text=Hello%20MrigaAayu%20Vets!%20I%E2%80%99d%20love%20to%20know%20about%20your%20Christmas%20pet-care%20offers.%20Please%20share%20the%20available%20packages%20and%20appointments." target="_blank" rel="noreferrer" onClick={closeChristmasOffer}>Explore Christmas Care <span aria-hidden="true">→</span></a>
        <button className="christmas-offer-later" type="button" onClick={closeChristmasOffer}>Maybe Later</button>
        <div className="christmas-offer-footnote">Offers and availability are confirmed by our team.</div>
      </section>
    </div>}
    <Helmet>
      <meta name="keywords" content="veterinary doctor at home Mumbai, home visit vet Mumbai, cat vet at home Mumbai, dog vet at home Mumbai, pet vaccination Mumbai, veterinary home service Mumbai, pet doctor Mumbai" />
      <meta name="author" content="MrigaAayu Vets" />
      <meta property="og:image:alt" content="Veterinarian providing gentle pet care at home" />
      <link rel="preload" as="image" href="/images/generated/mrigaayuvets-home-vet.webp" />
      <script type="application/ld+json">{JSON.stringify({
        '@context':'https://schema.org','@type':'FAQPage',
        mainEntity:faqs.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))
      })}</script>
    </Helmet>
    <Navbar />
    <main>
      <section className="hero-modern home-reveal is-visible" aria-labelledby="home-title"><div className="container hero-grid">
        <div className="hero-copy-wrap">
          <span className="hero-kicker"><span aria-hidden="true">🐾</span> Veterinary home visits in Mumbai</span>
          <h1 id="home-title" className="hero-title">Veterinary home visits in Mumbai.<br/><em>Care for your pet, at home.</em></h1>
          <p className="hero-copy">Your pet is family, and their health deserves thoughtful attention. MrigaAayu Vets makes it easier to enquire about veterinary home visits in Mumbai, routine health checks, vaccination, preventive care and follow-up guidance for dogs and cats. Tell us what your companion needs and we’ll help you understand the next step.</p>
          <div className="hero-actions"><Link className="btn-primary" to="/appointment">Book a home visit <span aria-hidden="true">→</span></Link><a className="btn-secondary" href="https://wa.me/918208657969?text=Hello%20MrigaAayu%20Vets%2C%20I%20would%20like%20to%20enquire%20about%20a%20home%20visit." target="_blank" rel="noreferrer">Chat on WhatsApp</a></div>
          <div className="hero-note"><span><i>✓</i> Care for dogs and cats</span><span><i>✓</i> Home-visit enquiries</span><span><i>✓</i> Convenient booking</span></div>
          <p className="hero-local-note">Serving pet parents across Mumbai, subject to location and appointment availability.</p>
        </div>
        <div className="hero-image-wrap"><img key={current.image} className="hero-image" src={current.image} alt={current.title} width="1536" height="1024" loading={slide===0?'eager':'lazy'} onError={(e)=>{e.currentTarget.src='/images/generated/home-hero.jpg';}} /><div className="hero-image-caption"><strong>{current.title}</strong><span>{current.caption}</span></div><div className="hero-dots" aria-label="Choose featured image">{heroSlides.map((item,i)=><button type="button" key={item.image} className={`hero-dot ${i===slide?'active':''}`} onClick={()=>setSlide(i)} aria-label={`Show image ${i+1}`} aria-pressed={i===slide}/>)}</div></div>
      </div></section>

      <section className="trust-strip home-reveal" aria-label="Our care approach"><div className="container trust-grid"><div className="trust-item"><strong>Dogs & cats</strong><span>Companion animal care</span></div><div className="trust-item"><strong>At home</strong><span>Convenient visit enquiries</span></div><div className="trust-item"><strong>Pet first</strong><span>Gentle, thoughtful approach</span></div><div className="trust-item"><strong>Easy booking</strong><span>Phone, WhatsApp or online</span></div></div></section>

      <section className="section home-reveal"><div className="container"><div className="section-heading center"><span className="eyebrow">Veterinary services</span><h2>Pet Healthcare Support, Made More Convenient</h2><p>Explore veterinary and pet-care services for dogs and cats. The right service and visit format depend on your pet’s needs and clinical assessment.</p></div><div className="service-grid">{services.map(s=><article className="service-card-modern" key={s.id}><img src={serviceImages[s.id]||s.image} alt={`${s.title} for dogs and cats`} loading="lazy"/><div className="service-card-body"><h3>{s.title}</h3><p>{s.description}</p><Link className="text-link" to={s.route}>Explore service <span aria-hidden="true">→</span></Link></div></article>)}</div><div className="home-center-action"><Link className="btn-secondary" to="/services">Explore all veterinary services</Link></div></div></section>

      <section className="section home-reveal home-photo-story"><div className="container"><div className="section-heading center"><span className="eyebrow">A little more about our care</span><h2>Comfort, Patience and Care in Every Visit</h2><p>From a new puppy’s first check-up to ongoing support for an older companion, each pet has different needs. Share your concerns, health history and preferences so the veterinary team can guide you towards an appropriate consultation.</p></div><div className="home-photo-grid"><article className="home-photo-card"><img src="/images/generated/services-hero.jpg" alt="Veterinary professional caring for a pet" loading="lazy"/><div><h3>Gentle Examinations</h3><p>Routine checks help you discuss appetite, activity, skin, digestion and changes in behaviour with a veterinarian.</p></div></article><article className="home-photo-card"><img src="/images/home/cat-care.webp" alt="Cat receiving calm, attentive care" loading="lazy"/><div><h3>Care for Cats Too</h3><p>Tell us about your cat’s temperament and handling needs before the appointment, so the visit can be planned thoughtfully.</p></div></article><article className="home-photo-card"><img src="/images/home/dog-wellness.webp" alt="Dog enjoying outdoor wellness time" loading="lazy"/><div><h3>Everyday Wellbeing</h3><p>Ask about coat, nail, ear and dental care as part of your pet’s overall health and comfort.</p></div></article></div></div></section>

      <section className="section home-reveal home-why-section"><div className="container split-section"><div><span className="eyebrow">Why choose MrigaAayu Vets</span><div className="section-heading"><h2>Care That Starts with Understanding Your Pet</h2><p>A home visit can make routine veterinary care more convenient for pets and their families. We aim to make the enquiry and booking process clear, helpful and centred on your pet’s comfort.</p></div><ul className="feature-list"><li><b>✓</b><span>Convenient home-visit enquiries for dogs and cats.</span></li><li><b>✓</b><span>Guidance on preventive care, vaccination and follow-ups.</span></li><li><b>✓</b><span>Clear communication about the next steps for your pet.</span></li><li><b>✓</b><span>Simple booking through the website, phone or WhatsApp.</span></li></ul><div className="home-inline-actions"><Link className="btn-primary" to="/about">Know about us</Link><Link className="text-link" to="/contact">Contact the team →</Link></div></div><img className="about-photo" src="/images/generated/home-story.jpg" alt="A happy dog receiving gentle attention" loading="lazy"/></div></section>

      <section className="section home-reveal"><div className="container"><div className="section-heading center"><span className="eyebrow">Meet the veterinary team</span><h2>People Behind Your Pet’s Care</h2><p>Get to know the veterinary professionals listed by MrigaAayu Vets. Credentials and availability should be confirmed when booking.</p></div><div className="doctor-grid">{doctors.map((d,i)=><article className="doctor-card" key={d.name||i}><img src={d.image} alt={`Veterinary professional ${d.name}`} loading="lazy"/><h3>{d.name}</h3><p className="doctor-role">{d.role}</p><p>{d.bio}</p></article>)}</div></div></section>

      <section className="section home-reveal home-preparation-section"><div className="container home-preparation-grid"><img src="/images/home/pet-family.webp" alt="Pet enjoying time with family" loading="lazy"/><div><span className="eyebrow">Before your appointment</span><h2>Help Us Make the Visit Useful for Your Pet</h2><p>A little preparation can help the veterinarian understand your pet’s needs. You can keep these details ready when you enquire:</p><ul className="feature-list"><li><b>✓</b><span>Your pet’s age, breed, weight and current concern.</span></li><li><b>✓</b><span>Previous prescriptions, test reports and vaccination records, if available.</span></li><li><b>✓</b><span>Your full neighbourhood or location and a convenient contact number.</span></li><li><b>✓</b><span>Any medicines being taken, allergies or handling sensitivities you know about.</span></li></ul><p className="home-small-note">If your pet is severely unwell, contact an emergency veterinary hospital immediately rather than waiting for a home-visit booking.</p><Link className="text-link" to="/appointment">Request an appointment →</Link></div></div></section>

      <section className="section home-reveal home-process-section"><div className="container"><div className="section-heading center"><span className="eyebrow">How home visits work</span><h2>Three Simple Steps to Request a Visit</h2><p>Tell us what your pet needs and our team can help you understand the next step.</p></div><div className="process-grid"><article><span>01</span><h3>Share Your Pet’s Details</h3><p>Tell us whether you have a dog or cat, your Mumbai area and the reason for the visit.</p></article><article><span>02</span><h3>Confirm Availability</h3><p>Our team can discuss the suitable service, appointment slot and visit details.</p></article><article><span>03</span><h3>Get Ready for the Visit</h3><p>Keep previous prescriptions or vaccination records handy for the veterinarian.</p></article></div></div></section>

      <section className="section home-reveal home-area-section"><div className="container area-card"><div><span className="eyebrow">Local veterinary care</span><h2>Looking for a Vet at Home in Mumbai?</h2><p>MrigaAayu Vets helps pet parents enquire about veterinary home visits across Mumbai. Share your neighbourhood when booking so the team can check travel coverage and availability before confirming.</p><p className="area-keywords">Veterinary home visit · Dog doctor at home · Cat vet at home · Pet vaccination · General pet consultation</p><Link className="btn-primary" to="/appointment">Request a home visit</Link></div><img src="/images/generated/services-hero.jpg" alt="Veterinarian examining a dog during a pet health consultation" loading="lazy"/></div></section>

      <section className="section home-reveal home-faq-section"><div className="container"><div className="section-heading center"><span className="eyebrow">Frequently asked questions</span><h2>Helpful Answers for Pet Parents</h2><p>Quick information about booking a veterinary home visit in Mumbai.</p></div><div className="faq-list">{faqs.map(([q,a],i)=><article className={`faq-item ${faqOpen===i?'open':''}`} key={q}><button type="button" aria-expanded={faqOpen===i} onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>{q}</span><b aria-hidden="true">{faqOpen===i?'−':'+'}</b></button>{faqOpen===i&&<p>{a}</p>}</article>)}</div></div></section>

      <section className="section home-reveal home-final-cta"><div className="container"><div className="cta-band"><div><span className="eyebrow">We’re here to help</span><h2>Make Your Pet’s Care a Little Easier</h2><p>Tell us what your pet needs and enquire about a veterinary home visit in Mumbai.</p></div><div className="hero-actions"><Link className="btn-secondary" to="/appointment">Book a visit</Link><a className="btn-secondary" href="tel:+918208657969">Call +91 82086 57969</a></div></div></div></section>
    </main>
    <Footer />
  </div>;
}
export default Home;
