"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { whatsappUrl } from "@/config/site";

const FILTERS = [
  "All",
  "Dental Clinics",
  "Salons & Spas",
  "Restaurants",
  "Gyms & Fitness",
  "Professional Services",
];

const PORTFOLIO_ITEMS = [
  {
    category: "Dental Clinics",
    result: "📈 +340% patient calls",
    title: "Dr. Sameer's Dental Clinic",
    desc: "Complete digital transformation for a local dentist. Integrated appointment booking and local SEO.",
    stats: [
      { val: "#1", label: "Google Rank" },
      { val: "5 days", label: "Delivery time" },
      { val: "340%", label: "Call growth" },
    ],
    theme: "theme-dental",
    url: "www.sameerdentalpune.in",
  },
  {
    category: "Salons & Spas",
    result: "📈 +150% bookings",
    title: "Royal Unisex Salon & Spa",
    desc: "Premium website with service gallery and WhatsApp booking for a high-end salon in Pune.",
    stats: [
      { val: "4 days", label: "Delivery time" },
      { val: "150+", label: "Monthly bookings" },
      { val: "87%", label: "Mobile traffic" },
    ],
    theme: "theme-social",
    url: "www.royalsalon-pune.in",
  },
  {
    category: "Restaurants",
    result: "📈 +150% table bookings",
    title: "Healthy Bites Cafe",
    desc: "Order-ready website for a local cafe with menu integration and Google Maps optimization.",
    stats: [
      { val: "#2", label: "on Google Maps" },
      { val: "Menu", label: "Integrated" },
      { val: "5 days", label: "Delivery time" },
    ],
    theme: "theme-google",
    url: "www.healthybites.cafe",
  },
  {
    category: "Gyms & Fitness",
    result: "📈 +220% signups",
    title: "Muscle Hub Gym",
    desc: "High-energy website with membership plans and trainer profiles for a local fitness center.",
    stats: [
      { val: "Top 3", label: "Regional rank" },
      { val: "WhatsApp", label: "Integrated" },
      { val: "6 days", label: "Delivery time" },
    ],
    theme: "theme-speed",
    url: "www.musclehubgym.in",
  },
  {
    category: "Professional Services",
    result: "📈 120 new admissions",
    title: "Creative Corner Preschool",
    desc: "Trust-building website for a preschool with photo gallery and admission enquiry form.",
    stats: [
      { val: "120", label: "New admissions" },
      { val: "4.9★", label: "Google rating" },
      { val: "Parent", label: "Portal added" },
    ],
    theme: "theme-trust",
    url: "www.creativecorner.school",
  },
  {
    category: "Professional Services",
    result: "📈 5x faster ordering",
    title: "Fresh Flowers & More",
    desc: "B2B website for a flower wholesaler with catalog display and WhatsApp ordering.",
    stats: [
      { val: "5x", label: "Faster ordering" },
      { val: "Catalog", label: "Live now" },
      { val: "Wholesale", label: "Ready" },
    ],
    theme: "theme-whatsapp",
    url: "www.freshflowerswholesaler.in",
  },
];

export function PortfolioClient() {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
    <>
      <PageHero
        badge="🎨 Real websites, real results"
        title={
          <>
            Our <span className="grad">Work</span> Speaks for Itself
          </>
        }
        description="Websites built for local Indian businesses that now rank on Google and get enquiries daily."
      />

      <div className="filter-tabs">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`filter-tab ${activeFilter === f ? "active" : ""}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <section className="portfolio-section">
        <div className="portfolio-grid portfolio-page-grid">
          {PORTFOLIO_ITEMS.filter(
            (item) => activeFilter === "All" || item.category === activeFilter
          ).map((item, i) => (
            <Reveal key={i} className={i % 3 === 1 ? "reveal-delay-1" : i % 3 === 2 ? "reveal-delay-2" : ""}>
              <div className="portfolio-card portfolio-page-card">
                <div className="browser-mockup">
                  <div className="browser-bar">
                    <div className="browser-dots">
                      <span className="dot-r" />
                      <span className="dot-y" />
                      <span className="dot-g" />
                    </div>
                    <div className="browser-url">{item.url}</div>
                  </div>
                  <div className={`mock-screen ${item.theme}`}>
                    <div className="mock-nav-strip" />
                    <div className="mock-hero-area">
                      <div className="mock-title" />
                      <div className="mock-sub" />
                      <div className="mock-btn" />
                    </div>
                    <div className="mock-cards">
                      <div className="mock-card" />
                      <div className="mock-card" />
                      <div className="mock-card" />
                    </div>
                  </div>
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span className="card-type">{item.category}</span>
                    <span className="card-result">{item.result}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <div className="card-stats">
                    {item.stats.map((s, j) => (
                      <div key={j} className="stat-item">
                        <span className="stat-val">{s.val}</span>
                        <span className="stat-label">{s.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="testimonials-strip">
        <Reveal>
          <h2>
            What Our <span className="grad">Clients Say</span>
          </h2>
          <div className="tstrip-grid">
            <div className="tstrip-card">
              <div className="tstrip-stars">★★★★★</div>
              <p>
                &quot;Gaurav delivered a beautiful website in just 4 days.
                Patients started calling us from Google within the first week
                itself.&quot;
              </p>
              <div className="tstrip-author">
                <div className="tstrip-avatar">👨‍⚕️</div>
                <div className="tstrip-author-info">
                  <span className="tstrip-name">Dr. Rahul Deshmukh</span>
                  <span className="tstrip-biz">SmileCare Dental, Pune</span>
                </div>
              </div>
            </div>
            <div className="tstrip-card">
              <div className="tstrip-stars">★★★★★</div>
              <p>
                &quot;My salon looks so premium online now. WhatsApp bookings
                have increased a lot and customers say they found me on
                Google.&quot;
              </p>
              <div className="tstrip-author">
                <div className="tstrip-avatar">💇</div>
                <div className="tstrip-author-info">
                  <span className="tstrip-name">Priya Kulkarni</span>
                  <span className="tstrip-biz">Glow Beauty Salon, Nagpur</span>
                </div>
              </div>
            </div>
            <div className="tstrip-card">
              <div className="tstrip-stars">★★★★★</div>
              <p>
                &quot;Free demo pehle dikhaya, tabhi payment kiya. Very honest
                and professional. Highly recommend to all business owners.&quot;
              </p>
              <div className="tstrip-author">
                <div className="tstrip-avatar">🏋️</div>
                <div className="tstrip-author-info">
                  <span className="tstrip-name">Vikram Patil</span>
                  <span className="tstrip-biz">Iron Edge Gym, Mumbai</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBanner
        title="Want a Website Like These?"
        description="Free homepage demo — see your business online before you pay a single rupee."
      />
    </>
  );
}
