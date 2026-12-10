import React, { useState } from "react";
import {
  ArrowUpRight, ArrowRight, Menu, X, Code2, Workflow, Layers3,
  Hotel, Boxes, GraduationCap, Building2, Check, ChevronRight,
  Mail, MapPin, ShieldCheck, Sparkles, Terminal, Globe2
} from "lucide-react";

const services = [
  { icon: Code2, number: "01", title: "Custom software", text: "Purpose-built web applications designed around the way your organisation works." },
  { icon: Workflow, number: "02", title: "Business automation", text: "Connect everyday workflows, reduce repetitive tasks and give your team time back." },
  { icon: Layers3, number: "03", title: "SaaS development", text: "Plan, build and launch subscription software with a foundation designed to scale." },
  { icon: ShieldCheck, number: "04", title: "Digital infrastructure", text: "Reliable application foundations, integrations, databases and ongoing improvements." }
];

const industries = [
  { icon: Hotel, title: "Hospitality", text: "Reservations, room operations and guest experiences." },
  { icon: Boxes, title: "Retail & distribution", text: "Inventory, orders, suppliers and operational visibility." },
  { icon: GraduationCap, title: "Education", text: "Admissions, student records and administration workflows." },
  { icon: Building2, title: "Professional services", text: "Client portals, scheduling and internal business systems." }
];

function Brand({ footer = false }) {
  return <a className={`brand ${footer ? "brand-footer" : ""}`} href="#home" aria-label="SI-GA t Technologies home">
    <span className="brand-mark"><span>S</span><i /></span>
    <span className="brand-name">SI-GA <b>t</b><small>TECHNOLOGIES</small></span>
  </a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", project: "", details: "" });

  const closeMenu = () => setMenuOpen(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nProject: ${form.project}\n\nProject details:\n${form.details}`
    );
    // Replace this placeholder with the company's verified business email before launch.
    window.location.href = `mailto:hello@YOURDOMAIN.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const nav = [
    ["Solutions", "#solutions"], ["Industries", "#industries"],
    ["Our product", "#product"], ["About", "#about"]
  ];

  return <div className="site-shell">
    <div className="announcement"><span className="pulse" /> SOFTWARE ENGINEERING · BUSINESS AUTOMATION · DIGITAL PRODUCTS</div>
    <header className="header">
      <div className="container nav-wrap">
        <Brand />
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>Start a project <ArrowUpRight size={16}/></a>
        </nav>
        <a className="button button-small button-outline header-cta" href="#contact">Let's talk <ArrowUpRight size={16}/></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </div>
    </header>

    <main>
      <section className="hero section" id="home">
        <div className="hero-grid" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> TECHNOLOGY WITH PURPOSE</div>
            <h1>Software that moves <span>business forward.</span></h1>
            <p className="hero-lede">We engineer intelligent software, connected systems and digital products that help ambitious businesses work smarter and grow with confidence.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Start a conversation <ArrowUpRight size={17}/></a>
              <a className="text-link" href="#solutions">Explore what we do <ArrowRight size={16}/></a>
            </div>
            <div className="hero-proof">
              <div className="proof-icon"><ShieldCheck size={19}/></div>
              <div><strong>Built around your business</strong><small>Thoughtful engineering. Practical outcomes.</small></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="Abstract software architecture illustration">
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="visual-glow"/>
            <div className="visual-core">
              <div className="core-top"><span className="core-dot"/><span>SI-GA t / SYSTEMS</span><span className="core-status">ACTIVE</span></div>
              <div className="core-symbol">S<span>.</span></div>
              <div className="core-caption">ENGINEERED TO CONNECT</div>
              <div className="core-lines"><i/><i/><i/></div>
            </div>
            <div className="float-card card-top"><span className="float-icon cyan"><Layers3 size={17}/></span><span><b>Connected systems</b><small>One clear foundation</small></span><span className="mini-check"><Check size={13}/></span></div>
            <div className="float-card card-bottom"><span className="float-icon violet"><Sparkles size={17}/></span><span><b>Intelligent workflows</b><small>Less friction. More focus.</small></span></div>
            <div className="visual-label label-left">01 / ENGINEERING</div>
            <div className="visual-label label-right">02 / POSSIBILITY</div>
          </div>
        </div>
        <div className="container hero-bottom">
          <span>INDEPENDENT SOFTWARE COMPANY</span><span className="bottom-rule"/><span>UGANDA · WORKING GLOBALLY</span>
        </div>
      </section>

      <section className="intro section" id="about">
        <div className="container intro-grid">
          <div><div className="eyebrow">01 — WHO WE ARE</div><h2>Technology should make complex work <span>feel simpler.</span></h2></div>
          <div className="intro-text"><p>SI-GA t Technologies is a software company focused on building useful, dependable digital solutions. We work from the business problem outward, shaping technology around real people, processes and goals.</p><a className="text-link" href="#contact">Tell us what you're solving <ArrowUpRight size={16}/></a></div>
        </div>
      </section>

      <section className="services section" id="solutions">
        <div className="container">
          <div className="section-heading">
            <div><div className="eyebrow">02 — WHAT WE DO</div><h2>Engineering for <span>what's next.</span></h2></div>
            <p>From a focused business tool to a connected digital platform, we help turn operational challenges into working software.</p>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, number, title, text }) => <article className="service-card" key={number}>
              <div className="service-card-top"><span>{number} / 04</span><Icon size={22}/></div>
              <h3>{title}</h3><p>{text}</p><a href="#contact" aria-label={`Enquire about ${title}`}><ArrowUpRight size={18}/></a>
            </article>)}
          </div>
        </div>
      </section>

      <section className="product section" id="product">
        <div className="container product-panel">
          <div className="product-copy">
            <div className="eyebrow"><span className="eyebrow-line"/> OUR FIRST PRODUCT</div>
            <div className="product-kicker">HOSPITALITY TECHNOLOGY</div>
            <h2>Meet <span>SI-GA t Hospitality.</span></h2>
            <p>A hotel operations platform in development, designed to bring reservations, rooms, guest records and daily workflows into one organised workspace.</p>
            <ul className="feature-list">
              {["Reservation and room management", "Guest profiles and stay records", "Billing and payment tracking", "Operational insights and reports"].map(x => <li key={x}><Check size={16}/>{x}</li>)}
            </ul>
            <a className="button button-primary" href="#contact">Discuss a hotel solution <ArrowUpRight size={17}/></a>
            <small className="product-note">Product concept · Availability and features will be confirmed before launch.</small>
          </div>
          <div className="dashboard-art">
            <div className="dash-window">
              <div className="dash-bar"><div className="dash-logo"><span/> SI-GA t <small>HOSPITALITY</small></div><div className="dash-avatar">AD</div></div>
              <div className="dash-content">
                <div className="dash-welcome"><div><small>OVERVIEW</small><b>Hotel operations</b></div><span>DEMO PREVIEW</span></div>
                <div className="dash-stats">
                  <div><small>ROOMS</small><b>—</b><em>Room overview</em></div>
                  <div><small>RESERVATIONS</small><b>—</b><em>Booking activity</em></div>
                  <div><small>GUESTS</small><b>—</b><em>Guest records</em></div>
                </div>
                <div className="dash-chart"><div className="chart-head"><b>Occupancy overview</b><small>ILLUSTRATIVE UI</small></div><div className="chart-bars">{[38,55,43,74,60,86,67,93,72,82,57,76].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div><div className="chart-days"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div></div>
                <div className="dash-footer"><span><i/> Workspace concept</span><span>SI-GA t / 01</span></div>
              </div>
            </div>
            <div className="dash-orb orb-a"/><div className="dash-orb orb-b"/>
          </div>
        </div>
      </section>

      <section className="industries section" id="industries">
        <div className="container">
          <div className="section-heading">
            <div><div className="eyebrow">03 — WHO WE WORK WITH</div><h2>Built for real-world <span>industries.</span></h2></div>
            <p>We focus on the systems behind the service: the people, processes and information that keep an organisation moving.</p>
          </div>
          <div className="industry-grid">
            {industries.map(({icon:Icon,title,text},i)=><div className="industry-item" key={title}><span className="industry-number">0{i+1}</span><Icon size={23}/><h3>{title}</h3><p>{text}</p><ChevronRight className="industry-arrow" size={18}/></div>)}
          </div>
        </div>
      </section>

      <section className="approach section">
        <div className="container approach-grid">
          <div><div className="eyebrow">04 — HOW WE WORK</div><h2>Clear thinking.<br/><span>Careful execution.</span></h2><p className="approach-lede">Good software starts with understanding. We keep the process collaborative, transparent and focused on outcomes.</p></div>
          <div className="steps">
            {[["01","Understand","We learn how your business works and where the friction lives."],["02","Shape","We define the right scope, experience and technical approach."],["03","Engineer","We build, test and refine with quality at every stage."],["04","Support","We help your solution stay useful as your needs evolve."]].map(([n,t,d])=><div className="step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowUpRight size={17}/></div>)}
          </div>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line"/> 05 — START A PROJECT</div><h2>Let's build something <span>that matters.</span></h2><p>Tell us what your organisation is working towards. We'll use the details to start a focused conversation about the right solution.</p>
            <div className="contact-detail"><span><Mail size={17}/></span><div><small>EMAIL</small><b>hello@YOURDOMAIN.com</b><em>Replace with your verified business email before publishing.</em></div></div>
            <div className="contact-detail"><span><Globe2 size={17}/></span><div><small>LOCATION</small><b>Uganda · Working globally</b></div></div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <div className="form-heading"><span>PROJECT ENQUIRY</span><span>01 / 01</span></div>
            <div className="form-row"><label>Your name<input required name="name" value={form.name} onChange={update} placeholder="Full name"/></label><label>Work email<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com"/></label></div>
            <label>Company or organisation<input name="company" value={form.company} onChange={update} placeholder="Company name (optional)"/></label>
            <label>What do you need?<select required name="project" value={form.project} onChange={update}><option value="">Select a project type</option><option>Custom software development</option><option>Hotel management software</option><option>Business automation</option><option>SaaS product development</option><option>Other / not sure yet</option></select></label>
            <label>Tell us a little about the project<textarea required name="details" value={form.details} onChange={update} rows="4" placeholder="What are you trying to improve or build?"/></label>
            <button className="button button-primary form-submit" type="submit">Prepare enquiry <ArrowUpRight size={17}/></button>
            {sent && <p className="form-hint">Your email app should open with the enquiry prepared. The email address is a launch placeholder and must be replaced.</p>}
            <p className="form-privacy">Please don't include passwords, payment details or sensitive personal information.</p>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container footer-main"><div><Brand footer/><p>Engineering intelligent systems for businesses ready to move forward.</p></div><div className="footer-links"><div><b>EXPLORE</b><a href="#solutions">Solutions</a><a href="#industries">Industries</a><a href="#product">Our product</a></div><div><b>COMPANY</b><a href="#about">About</a><a href="#contact">Contact</a></div></div></div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} SI-GA t Technologies. All rights reserved.</span><span>SOFTWARE WITH PURPOSE <span className="footer-star">✳</span></span></div>
    </footer>
  </div>;
}

export default App;
