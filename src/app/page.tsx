import Link from "next/link";
import { BgCanvas } from "@/components/ui/BgCanvas";
import { MarqueeSection } from "@/components/ui/MarqueeSection";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappUrl } from "@/config/site";

export default function Home() {
  return (
    <>
      <BgCanvas />

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-badge">
          <span className="pulse-dot" />
          Trusted by 30+ local businesses across India
        </div>
        <h1 className="hero-title">
          Your Business Deserves a Website
          <br />
          That <span className="word-green">Actually Gets</span>
          <br />
          You <span className="word-green">Customers</span>
        </h1>
        <p className="hero-sub">
          Done-for-you websites for dental clinics, salons & local businesses.
          Professional, fast, mobile-first — live in 5 days.
        </p>
        <div className="hero-cta-row">
          <Link href="#form" className="btn btn-green btn-xl">
            📅 Get a Free Demo Website
          </Link>
          <a
            href={whatsappUrl("Hi, I want a website for my business")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-xl"
          >
            💬 WhatsApp Us
          </a>
        </div>
        <div className="hero-trust">
          <div className="trust-chip">
            <span className="dot" /> Free demo, no payment needed
          </div>
          <div className="trust-chip">
            <span className="dot" /> Live in 3–7 days
          </div>
          <div className="trust-chip">
            <span className="dot" /> No tech skills required
          </div>
          <div className="trust-chip">
            <span className="dot" /> Mobile-first design
          </div>
          <div className="trust-chip">
            <span className="dot" /> 30-day free support
          </div>
        </div>
        <div className="scroll-hint">
          <span>Scroll</span>
          <div className="scroll-arrow" />
        </div>
      </section>

      {/* Marquee */}
      <MarqueeSection />

      {/* Stats */}
      <div className="stats-section">
      <Reveal>
        <div className="stats-row">
            <div className="stat-cell">
              <div className="stat-num">30+</div>
              <div className="stat-label">Websites Delivered</div>
            </div>
            <div className="stat-cell">
              <div className="stat-num">4.9★</div>
              <div className="stat-label">Average Client Rating</div>
            </div>
            <div className="stat-cell">
              <div className="stat-num">5 Days</div>
              <div className="stat-label">Avg. Delivery Time</div>
            </div>
            <div className="stat-cell">
              <div className="stat-num">₹0</div>
              <div className="stat-label">Cost to See Your Demo</div>
            </div>
          </div>
      </Reveal>
      </div>

      {/* Problem */}
      <div className="section" id="problem">
        <Reveal>
          <span className="eyebrow">The Problem</span>
          <h2 className="section-title">
            You&apos;re Losing Customers
            <br />
            Every Single Day
          </h2>
          <p className="section-sub">
            80% of customers search online before visiting a local business. If
            you&apos;re not there — your competitor is.
          </p>
        </Reveal>
        <div className="problem-grid">
          <Reveal className="reveal-delay-1">
            <div className="problem-card">
              <div className="prob-icon">📉</div>
              <h3>No Website = Invisible</h3>
              <p>
                When someone Googles your clinic or salon and finds nothing —
                they don&apos;t call you. They call the next one.
              </p>
            </div>
          </Reveal>
          <Reveal className="reveal-delay-2">
            <div className="problem-card">
              <div className="prob-icon">🗣️</div>
              <h3>Word-of-Mouth Won&apos;t Scale</h3>
              <p>
                Referrals are unpredictable. A website brings you new customers
                24/7, even when you&apos;re busy treating patients.
              </p>
            </div>
          </Reveal>
          <Reveal className="reveal-delay-3">
            <div className="problem-card">
              <div className="prob-icon">🏆</div>
              <h3>Competitors Look More Pro</h3>
              <p>
                If a rival has a polished website and you don&apos;t — you&apos;ve
                already lost the comparison in a customer&apos;s mind.
              </p>
            </div>
          </Reveal>
          <Reveal className="reveal-delay-4">
            <div className="problem-card">
              <div className="prob-icon">⏱️</div>
              <h3>No Time to Figure It Out</h3>
              <p>
                You&apos;re running a business. You shouldn&apos;t need to learn
                hosting, domains, design, and SEO. That&apos;s what we do.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Solution / Bento */}
      <div className="section-full section-dark" id="solution">
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <Reveal style={{ textAlign: "center", marginBottom: 0 }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              What We Build
            </span>
            <h2 className="section-title">
              Everything Done For You —
              <br />
              Zero Tech Headaches
            </h2>
            <p className="section-sub" style={{ margin: "0 auto" }}>
              We handle design, development, hosting, and launch. You just
              share your business info and we deliver a professional site.
            </p>
          </Reveal>
          <div className="bento-grid" style={{ marginTop: 56 }}>
            <Reveal className="bento-cell span-6">
              <div className="bento-glow" />
              <div className="bento-icon">🚀</div>
              <h3>Live in 3–7 Days</h3>
              <p>
                No months of waiting. Most clients see their website live
                within a week of saying yes. Express delivery available.
              </p>
              <div className="bento-tag">⚡ Fast delivery</div>
            </Reveal>
            <Reveal className="bento-cell span-6 reveal-delay-1">
              <div className="bento-glow" />
              <div className="browser-mock">
                <div className="browser-bar">
                  <div className="b-dot" style={{ background: "#ff5f57" }} />
                  <div className="b-dot" style={{ background: "#febc2e" }} />
                  <div className="b-dot" style={{ background: "#28c840" }} />
                  <div className="browser-url">yourclinicinpune.com</div>
                </div>
                <div className="browser-body">
                  <div className="mock-line" style={{ width: "70%" }} />
                  <div className="mock-line" style={{ width: "90%" }} />
                  <div className="mock-line" style={{ width: "55%" }} />
                  <div className="mock-btn" />
                </div>
              </div>
              <h3 style={{ marginTop: 18 }}>Looks Stunning on Every Device</h3>
              <p style={{ fontSize: 14 }}>
                Pixel-perfect on mobile, tablet, and desktop. 80%+ of your
                customers browse on phones.
              </p>
            </Reveal>
            <Reveal className="bento-cell span-4">
              <div className="bento-number">₹0</div>
              <h3>Free Demo First</h3>
              <p style={{ fontSize: 14 }}>
                We build your homepage demo before you pay a single rupee. See
                it, love it, then decide.
              </p>
            </Reveal>
            <Reveal className="bento-cell span-4 reveal-delay-1">
              <div className="bento-icon">🎯</div>
              <h3>Built to Convert</h3>
              <p style={{ fontSize: 14 }}>
                Every page has a clear call-to-action — call button, WhatsApp
                link, booking form. Visitors become customers.
              </p>
            </Reveal>
            <Reveal className="bento-cell span-4 reveal-delay-2">
              <div className="bento-icon">🔍</div>
              <h3>Found on Google</h3>
              <p style={{ fontSize: 14 }}>
                Local SEO setup so people searching &quot;dental clinic near
                me&quot; can actually find you on Maps and Search.
              </p>
            </Reveal>
            <Reveal className="bento-cell span-6">
              <div className="bento-icon">💬</div>
              <h3>WhatsApp-First Integration</h3>
              <p>
                Every website we build has a floating WhatsApp button and
                pre-filled message. Customers reach you in one tap — no phone
                dialing needed.
              </p>
              <div className="bento-tag">Most clicked feature</div>
            </Reveal>
            <Reveal className="bento-cell span-6 reveal-delay-1">
              <div className="bento-icon">🛡️</div>
              <h3>30-Day Free Support</h3>
              <p>
                After launch, we&apos;re one WhatsApp away. Update timings, add
                a new offer, change photos — small changes are free for 30
                days.
              </p>
              <div className="bento-tag">No hidden charges</div>
            </Reveal>
          </div>

        </div>
      </div>

      {/* Portfolio */}
      <div className="section" id="portfolio">
        <Reveal style={{ textAlign: "center" }}>
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            Our Work
          </span>
          <h2 className="section-title">
            Websites That Get
            <br />
            Real Results
          </h2>
          <p className="section-sub">
            Built for dental clinics, salons, and local service businesses across
            India.
          </p>
        </Reveal>
        <div className="portfolio-grid">
          <Reveal className="portfolio-card reveal-delay-1">
            <div className="portfolio-screen">
              <div className="mock-site">
                <div className="mock-nav-bar">
                  <div className="mock-logo-text">🦷 Dr. Sharma Dental</div>
                  <div className="mock-cta-btn">Book Now</div>
                </div>
                <div className="mock-hero-area">
                  <div
                    className="mock-h"
                    style={{
                      width: "80%",
                      background: "rgba(0,229,160,.3)",
                    }}
                  />
                  <div className="mock-h sm" />
                  <div className="mock-h xs" />
                  <div
                    className="mock-action-btn"
                    style={{ background: "var(--green)" }}
                  />
                </div>
              </div>
            </div>
            <div className="portfolio-meta">
              <div className="portfolio-tags">
                <span className="ptag">Dental Clinic</span>
                <span className="ptag">Pune</span>
              </div>
              <h3>Dr. Sharma&apos;s Dental Clinic</h3>
              <p>
                Complete redesign with appointment booking, services list, and
                patient testimonials.
              </p>
              <div className="portfolio-result">
                40+ new patient calls/month after launch
              </div>
            </div>
          </Reveal>
          <Reveal className="portfolio-card reveal-delay-2">
            <div className="portfolio-screen">
              <div className="mock-site">
                <div className="mock-nav-bar">
                  <div
                    className="mock-logo-text"
                    style={{ color: "#ed93b1" }}
                  >
                    💅 Glam Studio
                  </div>
                  <div
                    className="mock-cta-btn"
                    style={{ background: "#ed93b1", color: "#fff" }}
                  >
                    Book Slot
                  </div>
                </div>
                <div className="mock-hero-area">
                  <div
                    className="mock-h"
                    style={{
                      width: "85%",
                      background: "rgba(212,83,126,.3)",
                    }}
                  />
                  <div className="mock-h sm" />
                  <div className="mock-h xs" />
                  <div
                    className="mock-action-btn"
                    style={{ background: "#D4537E" }}
                  />
                </div>
              </div>
            </div>
            <div className="portfolio-meta">
              <div className="portfolio-tags">
                <span className="ptag">Salon</span>
                <span className="ptag">Nashik</span>
              </div>
              <h3>Glam Beauty Studio</h3>
              <p>
                Portfolio gallery, service menu, Instagram feed, and online
                slot booking form.
              </p>
              <div className="portfolio-result">
                Online bookings up, Instagram traffic doubled
              </div>
            </div>
          </Reveal>
          <Reveal className="portfolio-card reveal-delay-3">
            <div className="portfolio-screen">
              <div className="mock-site">
                <div className="mock-nav-bar">
                  <div
                    className="mock-logo-text"
                    style={{ color: "#fac775" }}
                  >
                    ⚕️ PhysioPlus
                  </div>
                  <div
                    className="mock-cta-btn"
                    style={{ background: "#BA7517" }}
                  >
                    Consult
                  </div>
                </div>
                <div className="mock-hero-area">
                  <div
                    className="mock-h"
                    style={{
                      width: "75%",
                      background: "rgba(186,117,23,.3)",
                    }}
                  />
                  <div className="mock-h sm" />
                  <div className="mock-h xs" />
                  <div
                    className="mock-action-btn"
                    style={{ background: "#BA7517" }}
                  />
                </div>
              </div>
            </div>
            <div className="portfolio-meta">
              <div className="portfolio-tags">
                <span className="ptag">Physiotherapy</span>
                <span className="ptag">Mumbai</span>
              </div>
              <h3>PhysioPlus Clinic</h3>
              <p>
                Doctor profiles, treatment list, Google Maps integration, and
                patient enquiry form.
              </p>
              <div className="portfolio-result">
                Now ranking in &quot;physio near me&quot; searches
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal style={{ textAlign: "center", marginTop: 36 }}>
          <a
            href={whatsappUrl(
              "Hi, I want to see a demo for my business"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-lg"
          >
            👁️ Request a Free Demo for My Business →
          </a>
        </Reveal>
      </div>

      {/* Testimonials */}
      <div className="section-full section-dark">
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <Reveal style={{ textAlign: "center" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Reviews
            </span>
            <h2 className="section-title">
              Loved by Business Owners
              <br />
              Across Maharashtra
            </h2>
          </Reveal>
          <div className="testimonials-grid">
            <Reveal className="reveal-delay-1">
              <div className="testi-card">
                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="star" />
                  ))}
                </div>
                <p className="testi-text">
                  &quot;Before the website, new patients wouldn&apos;t even know
                  we existed. Now we get 3–4 new calls every day just from
                  Google. It&apos;s the best investment I&apos;ve made for my
                  clinic.&quot;
                </p>
                <div className="testi-author">
                  <div className="author-av">DS</div>
                  <div>
                    <div className="author-name">Dr. Dinesh Sawant</div>
                    <div className="author-role">Dental Clinic, Pune</div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal className="reveal-delay-2">
              <div className="testi-card">
                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="star" />
                  ))}
                </div>
                <p className="testi-text">
                  &quot;Gaurav delivered our salon website in just 5 days and it
                  looks so professional. Customers now walk in saying &apos;I saw
                  your website&apos; — that had never happened before!&quot;
                </p>
                <div className="testi-author">
                  <div
                    className="author-av"
                    style={{
                      background:
                        "linear-gradient(135deg,#ed93b1,#d4537e)",
                    }}
                  >
                    PK
                  </div>
                  <div>
                    <div className="author-name">Priya Kulkarni</div>
                    <div className="author-role">Salon Owner, Nashik</div>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal className="reveal-delay-3">
              <div className="testi-card">
                <div className="stars-row">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="star" />
                  ))}
                </div>
                <p className="testi-text">
                  &quot;Zero technical knowledge needed on my side — he handled
                  everything end to end. The website is fast, looks amazing on
                  mobile, and the WhatsApp button gets clicked constantly.&quot;
                </p>
                <div className="testi-author">
                  <div
                    className="author-av"
                    style={{
                      background:
                        "linear-gradient(135deg,#fac775,#ba7517)",
                    }}
                  >
                    RM
                  </div>
                  <div>
                    <div className="author-name">Rahul Mane</div>
                    <div className="author-role">
                      Physiotherapy Clinic, Nagpur
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal style={{ textAlign: "center", marginTop: 44 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 20,
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: 100,
                padding: "16px 36px",
              }}
            >
              <div
                style={{
                  fontFamily: "'Bricolage Grotesque',sans-serif",
                  fontSize: 36,
                  fontWeight: 800,
                  background:
                    "linear-gradient(135deg,var(--green),#00c4ff)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                  lineHeight: 1,
                }}
              >
                4.9
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <div style={{ display: "flex", gap: 4 }}>
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="star" />
                  ))}
                </div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                  Based on 30+ client reviews
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Offer Banner */}
      <div className="section">
        <Reveal>
          <div className="offer-banner">
            <div className="offer-inner">
              <div>
                <span className="eyebrow">Our Guarantee</span>
                <h2
                  className="section-title"
                  style={{ color: "white", marginBottom: 20 }}
                >
                  Get Your Website — Risk Free
                </h2>
                <div className="offer-tags">
                  <div className="offer-tag">✓ Free demo before you pay</div>
                  <div className="offer-tag">✓ No hidden charges</div>
                  <div className="offer-tag">✓ Pay only after you approve</div>
                  <div className="offer-tag">✓ 30-day free support</div>
                  <div className="offer-tag">✓ WhatsApp + Maps included</div>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 14,
                    flexWrap: "wrap",
                    marginTop: 32,
                  }}
                >
                  <Link href="#form" className="btn btn-green btn-lg">
                    📅 Book Free Consultation
                  </Link>
                  <a
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-wa btn-lg"
                  >
                    💬 WhatsApp Now
                  </a>
                </div>
              </div>
              <div className="offer-price-display">
                <div className="offer-from">Starting from</div>
                <div className="offer-price-big">₹7,999</div>
                <div className="offer-price-sub">One-time payment</div>
                <div
                  style={{
                    marginTop: 16,
                    fontSize: 12,
                    color: "var(--text-muted)",
                  }}
                >
                  No monthly fees until hosting (₹499/mo)
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Pricing */}
      <div className="section-full section-dark" id="pricing">
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <Reveal style={{ textAlign: "center" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Pricing
            </span>
            <h2 className="section-title">Simple, Transparent Pricing</h2>
            <p className="section-sub">
              No hidden fees. No confusing bundles. Just what your business
              needs.
            </p>
          </Reveal>
          <div className="pricing-grid">
            <Reveal className="reveal-delay-1">
              <div className="pricing-card">
                <div className="pricing-tier">Starter</div>
                <div className="pricing-amount">
                  <sup>₹</sup>7,999
                </div>
                <div className="pricing-cadence">
                  One-time + ₹499/mo hosting
                </div>
                <div className="pricing-divider" />
                <ul className="pricing-features">
                  <li>
                    <div className="pf-icon">✓</div>3-page website (Home,
                    Services, Contact)
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Mobile-first responsive
                    design
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>WhatsApp + Call Now button
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Google Maps integration
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Contact enquiry form
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Delivered in 5 days
                  </li>
                </ul>
                <Link
                  href="#form"
                  className="btn btn-ghost"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    width: "100%",
                    borderRadius: 50,
                  }}
                >
                  Get Started
                </Link>
              </div>
            </Reveal>
            <Reveal className="reveal-delay-2">
              <div className="pricing-card professional-card featured">
                <div className="featured-ribbon">⭐ Most Popular</div>
                <div className="pricing-tier">Professional</div>
                <div
                  className="pricing-amount"
                  style={{
                    background:
                      "linear-gradient(135deg,var(--green),#00c4ff)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  <sup
                    style={{
                      background:
                        "linear-gradient(135deg,var(--green),#00c4ff)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }}
                  >
                    ₹
                  </sup>
                  14,999
                </div>
                <div className="pricing-cadence">
                  One-time + ₹799/mo hosting
                </div>
                <div className="pricing-divider" />
                <ul className="pricing-features">
                  <li>
                    <div className="pf-icon">✓</div>5–7 page premium website
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Custom design + professional
                    photos/icons
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>WhatsApp, Call &
                    Appointment form
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Basic SEO setup for Google
                    ranking
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Testimonials + reviews
                    section
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Services photo gallery
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Delivered in 5–7 days
                  </li>
                </ul>
                <Link
                  href="#form"
                  className="btn btn-green"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    width: "100%",
                    borderRadius: 50,
                  }}
                >
                  Get Started →
                </Link>
              </div>
            </Reveal>
            <Reveal className="reveal-delay-3">
              <div className="pricing-card">
                <div className="pricing-tier">Premium</div>
                <div className="pricing-amount">
                  <sup>₹</sup>24,999
                </div>
                <div className="pricing-cadence">
                  One-time + ₹999/mo hosting
                </div>
                <div className="pricing-divider" />
                <ul className="pricing-features">
                  <li>
                    <div className="pf-icon">✓</div>Everything in Professional
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Custom animations & brand
                    identity
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Google Business Profile
                    setup
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Advanced SEO + blog section
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Before/after gallery
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Priority WhatsApp support
                    (same day)
                  </li>
                  <li>
                    <div className="pf-icon">✓</div>Delivered in 7 days
                  </li>
                </ul>
                <Link
                  href="#form"
                  className="btn btn-ghost"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    width: "100%",
                    borderRadius: 50,
                  }}
                >
                  Get Started
                </Link>
              </div>
            </Reveal>
          </div>
          <p
            style={{
              textAlign: "center",
              marginTop: 24,
              fontSize: 14,
              color: "var(--text-muted)",
            }}
          >
            Not sure which plan? Book a free call — I&apos;ll suggest the right
            fit for your business.
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div className="section" id="form">
        <div className="form-section-grid">
          <div className="form-left-content">
            <Reveal>
              <span className="eyebrow">Free Consultation</span>
              <h2 className="section-title">
                Let&apos;s Build
                <br />
                Your Website
              </h2>
              <p>
                Tell me about your business. I&apos;ll build a free homepage
                demo — no payment, no pressure, no commitment.
              </p>
              <ul className="form-guarantees">
                <li>
                  <div className="fg-icon">✓</div>Free custom demo created for
                  your business
                </li>
                <li>
                  <div className="fg-icon">✓</div>No payment until you approve
                  the design
                </li>
                <li>
                  <div className="fg-icon">✓</div>Response within 24 hours via
                  WhatsApp
                </li>
                <li>
                  <div className="fg-icon">✓</div>One-on-one consultation
                  included
                </li>
                <li>
                  <div className="fg-icon">✓</div>Zero sales pressure — just a
                  helpful chat
                </li>
              </ul>
            </Reveal>
          </div>
          <Reveal className="reveal-delay-2">
            <div className="form-box">
              <h3>Get Your Free Demo</h3>
              <p className="form-hint">
                Takes 60 seconds. Zero spam. Promise.
              </p>
              <div className="form-group">
                <label>YOUR NAME</label>
                <input type="text" placeholder="e.g. Dr. Suresh Patil" />
              </div>
              <div className="form-group">
                <label>PHONE NUMBER</label>
                <input type="tel" placeholder="+91 98765 XXXXX" />
              </div>
              <div className="form-group">
                <label>BUSINESS TYPE</label>
                <select>
                  <option value="">-- Select your business type --</option>
                  <option>Dental Clinic</option>
                  <option>Salon / Beauty Parlour</option>
                  <option>Medical / Health Clinic</option>
                  <option>Physiotherapy / Wellness</option>
                  <option>Restaurant / Café</option>
                  <option>Coaching / Education</option>
                  <option>Retail / Shop</option>
                  <option>Other Local Business</option>
                </select>
              </div>
              <div className="form-group">
                <label>CITY</label>
                <input
                  type="text"
                  placeholder="e.g. Pune, Mumbai, Nashik"
                />
              </div>
              <a
                href={whatsappUrl(
                  "Hi, I want a free website demo for my business"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-green form-submit-btn"
                style={{ display: "flex", fontSize: 16 }}
              >
                🚀 Get My Free Website Demo
              </a>
              <p className="form-legal">🔒 100% private. No spam. Ever.</p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Urgency CTA */}
      <div className="urgency-wrap">
        <div className="urgency-glow" />
        <div className="urgency-limit-badge">
          ⚠️ Only 3 consultation slots available this week
        </div>
        <h2>
          Your Competitors Are Online.
          <br />
          <span className="grad">Are You?</span>
        </h2>
        <p>
          Every day without a website is a day you&apos;re losing customers to
          someone else. The first step is completely free.
        </p>
        <div className="urgency-cta-row">
          <Link href="#form" className="btn btn-green btn-xl">
            📅 Book Free Consultation Now
          </Link>
          <a
            href={whatsappUrl(
              "Hi, I want to get a website for my business"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-xl"
          >
            💬 WhatsApp Me Now
          </a>
        </div>
      </div>

      {/* FAQ */}
      <div className="section-full section-dark" id="faq">
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
          <Reveal style={{ textAlign: "center" }}>
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              FAQ
            </span>
            <h2 className="section-title">
              Questions? We&apos;ve Got Answers.
            </h2>
          </Reveal>
          <div className="faq-grid">
            <Reveal className="reveal-delay-1">
              <div className="faq-card">
                <div className="faq-q">
                  How much does it cost? <span className="faq-toggle">+</span>
                </div>
                <div className="faq-a">
                  Packages start at ₹7,999 for a 3-page professional website.
                  Most local businesses choose the Professional plan at ₹14,999.
                  All costs are disclosed upfront — no hidden fees ever.
                </div>
              </div>
            </Reveal>
            <Reveal className="reveal-delay-2">
              <div className="faq-card">
                <div className="faq-q">
                  How long does it take? <span className="faq-toggle">+</span>
                </div>
                <div className="faq-a">
                  Your website goes live in 3 to 7 business days from the day we
                  start. Express delivery is available for urgent launches. Most
                  clients see their live site within a week.
                </div>
              </div>
            </Reveal>
            <Reveal className="reveal-delay-1">
              <div className="faq-card">
                <div className="faq-q">
                  Do I need technical knowledge?{" "}
                  <span className="faq-toggle">+</span>
                </div>
                <div className="faq-a">
                  Absolutely not. I handle domain, hosting, design, content, and
                  launch. You just share your business name, services, and a
                  phone number. That&apos;s it.
                </div>
              </div>
            </Reveal>
            <Reveal className="reveal-delay-2">
              <div className="faq-card">
                <div className="faq-q">
                  Will it actually bring customers?{" "}
                  <span className="faq-toggle">+</span>
                </div>
                <div className="faq-a">
                  A website makes it easier for customers to find and trust you.
                  With local SEO, Google Maps, and clear CTAs, most clients see
                  real results — calls and enquiries — within the first few
                  weeks.
                </div>
              </div>
            </Reveal>
            <Reveal className="reveal-delay-1">
              <div className="faq-card">
                <div className="faq-q">
                  What if I don&apos;t like the design?{" "}
                  <span className="faq-toggle">+</span>
                </div>
                <div className="faq-a">
                  We create a free demo before any payment. If you don&apos;t like
                  it, you simply don&apos;t pay. After payment, I include
                  unlimited revisions until you&apos;re 100% happy.
                </div>
              </div>
            </Reveal>
            <Reveal className="reveal-delay-2">
              <div className="faq-card">
                <div className="faq-q">
                  What about after launch support?{" "}
                  <span className="faq-toggle">+</span>
                </div>
                <div className="faq-a">
                  Monthly maintenance starts at ₹499/month — covers hosting and
                  small updates (new offers, timings, photos). I&apos;m also one
                  WhatsApp message away for any quick changes.
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal style={{ textAlign: "center", marginTop: 44 }}>
            <p
              style={{
                color: "var(--text-muted)",
                marginBottom: 16,
                fontSize: 15,
              }}
            >
              Still have a question? Just ask directly.
            </p>
            <a
              href={whatsappUrl("Hi, I have a question")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-lg"
            >
              💬 Ask on WhatsApp →
            </a>
          </Reveal>
        </div>
      </div>
    </>
  );
}
