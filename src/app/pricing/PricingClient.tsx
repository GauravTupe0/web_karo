"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { whatsappUrl } from "@/config/site";

const FAQ_ITEMS = [
  {
    q: "What if I don't have a logo or photos?",
    a: "No problem! We have a library of high-quality professional icons and photos for dental and salon businesses. We can also create a simple, clean text-based logo for you at no extra cost to get you started.",
  },
  {
    q: "Do I pay before or after seeing the website?",
    a: "You pay AFTER. We build a free homepage demo first. Only if you're happy with it, we proceed. No risk at all.",
  },
  {
    q: "Are there any hidden charges?",
    a: "No hidden charges. The price shown is what you pay. Domain and hosting may be separate (typically ₹1,500-3,000/year) but we'll always tell you upfront.",
  },
  {
    q: "What if I need changes after the website is live?",
    a: "Small text and photo changes are free during your support period. Bigger changes are charged at a reasonable hourly rate. We always quote before doing any paid work.",
  },
  {
    q: "Can I upgrade my plan later?",
    a: "Yes! You can start with Starter and upgrade to Professional or Premium anytime. You only pay the difference.",
  },
  {
    q: "Do you offer EMI or installment payments?",
    a: "Yes, for Professional and Premium plans we can split the payment into 2 installments — 50% on approval, 50% on delivery. Ask us on WhatsApp to set this up.",
  },
  {
    q: "What payment methods do you accept?",
    a: "UPI, bank transfer, Razorpay (credit/debit cards). All payment receipts provided.",
  },
];

export function PricingClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <PageHero
        badge="💰 Simple, transparent pricing"
        title={
          <>
            Honest Pricing,
            <br />
            <span className="grad">Zero Surprises</span>
          </>
        }
        description="No hidden charges. No monthly fees unless you want them. See your demo first, pay only after you're happy."
      />
      <div className="guarantee-strip">
        🛡️ Free homepage demo before any payment
      </div>

      <section className="pricing-section pricing-page-section">
        <Reveal>
          <div className="pricing-grid">
            <div className="pricing-card">
              <div className="plan-icon">🌱</div>
              <div className="plan-name">Starter</div>
              <div className="plan-price">₹7,999 <span>one-time</span></div>
              <div className="plan-desc">
                Get online fast. Perfect for businesses that just need a clean,
                professional website.
              </div>
              <div className="plan-divider" />
              <ul className="plan-features">
                <li><span className="check">✓</span> Up to 5 pages</li>
                <li><span className="check">✓</span> Mobile responsive design</li>
                <li><span className="check">✓</span> WhatsApp button</li>
                <li><span className="check">✓</span> Google Maps embed</li>
                <li><span className="check">✓</span> Contact form</li>
                <li><span className="check">✓</span> Basic SEO setup</li>
                <li><span className="check">✓</span> 1 month free support</li>
                <li className="disabled"><span className="cross">✗</span> Booking system</li>
                <li className="disabled"><span className="cross">✗</span> Google Reviews widget</li>
                <li className="disabled"><span className="cross">✗</span> Blog section</li>
              </ul>
              <a
                href={whatsappUrl("Interested in Starter package")}
                target="_blank"
                rel="noopener noreferrer"
                className="plan-cta outline"
              >
                Get Started
              </a>
            </div>
            <div className="pricing-card professional-card featured">
              <div className="popular-badge">⭐ Most Popular</div>
              <div className="plan-icon">🚀</div>
              <div className="plan-name">Professional</div>
              <div className="plan-price" style={{ color: "var(--accent)" }}>
                ₹14,999 <span>one-time</span>
              </div>
              <div className="plan-desc">
                The complete package for businesses that want to rank on Google
                and get more bookings.
              </div>
              <div className="plan-divider" />
              <ul className="plan-features">
                <li><span className="check">✓</span> Up to 10 pages</li>
                <li><span className="check">✓</span> Mobile responsive design</li>
                <li><span className="check">✓</span> WhatsApp button + chatlink</li>
                <li><span className="check">✓</span> Google Maps embed</li>
                <li><span className="check">✓</span> Appointment booking form</li>
                <li><span className="check">✓</span> Advanced SEO + Google Business</li>
                <li><span className="check">✓</span> Google Reviews widget</li>
                <li><span className="check">✓</span> Before & After gallery</li>
                <li><span className="check">✓</span> 3 months free support</li>
                <li className="disabled"><span className="cross">✗</span> Blog section</li>
              </ul>
              <a
                href={whatsappUrl("Interested in Professional package")}
                target="_blank"
                rel="noopener noreferrer"
                className="plan-cta accent"
              >
                Get Started
              </a>
            </div>
            <div className="pricing-card">
              <div className="plan-icon">💎</div>
              <div className="plan-name">Premium</div>
              <div className="plan-price">₹24,999 <span>one-time</span></div>
              <div className="plan-desc">
                Everything included. Custom design, full SEO, and ongoing support
                to dominate locally.
              </div>
              <div className="plan-divider" />
              <ul className="plan-features">
                <li><span className="check">✓</span> Unlimited pages</li>
                <li><span className="check">✓</span> Custom design & animations</li>
                <li><span className="check">✓</span> Full local SEO campaign</li>
                <li><span className="check">✓</span> Speed optimization</li>
                <li><span className="check">✓</span> Blog / News section</li>
                <li><span className="check">✓</span> Google Ads landing page</li>
                <li><span className="check">✓</span> Monthly analytics report</li>
                <li><span className="check">✓</span> Review management system</li>
                <li><span className="check">✓</span> 6 months priority support</li>
                <li><span className="check">✓</span> WhatsApp chatbot setup</li>
              </ul>
              <a
                href={whatsappUrl("Interested in Premium package")}
                target="_blank"
                rel="noopener noreferrer"
                className="plan-cta outline"
              >
                Get Started
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="compare-section reveal">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div className="section-label">Full Comparison</div>
            <h2 className="section-title">
              Plan <span className="grad">Details</span>
            </h2>
          </div>
          <div className="compare-table-wrapper">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>
                    <span className="plan-header-cell">Starter</span>
                  </th>
                  <th>
                    <span className="plan-header-cell featured">Professional</span>
                  </th>
                  <th>
                    <span className="plan-header-cell">Premium</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="cat-row">
                  <td colSpan={4}>Design & Build</td>
                </tr>
                <tr>
                  <td>Number of pages</td>
                  <td>5</td>
                  <td>10</td>
                  <td>Unlimited</td>
                </tr>
                <tr>
                  <td>Mobile responsive</td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                </tr>
                <tr>
                  <td>Custom animations</td>
                  <td>
                    <span className="check-no">—</span>
                  </td>
                  <td>Basic</td>
                  <td>Full</td>
                </tr>
                <tr>
                  <td>Delivery time</td>
                  <td>5 days</td>
                  <td>7 days</td>
                  <td>10 days</td>
                </tr>
                <tr className="cat-row">
                  <td colSpan={4}>Features</td>
                </tr>
                <tr>
                  <td>WhatsApp button</td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                </tr>
                <tr>
                  <td>Booking / appointment form</td>
                  <td>
                    <span className="check-no">—</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                </tr>
                <tr>
                  <td>Google Maps embed</td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                </tr>
                <tr>
                  <td>Google Reviews widget</td>
                  <td>
                    <span className="check-no">—</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                </tr>
                <tr>
                  <td>Before & After gallery</td>
                  <td>
                    <span className="check-no">—</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                </tr>
                <tr>
                  <td>Blog section</td>
                  <td>
                    <span className="check-no">—</span>
                  </td>
                  <td>
                    <span className="check-no">—</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                </tr>
                <tr className="cat-row">
                  <td colSpan={4}>SEO & Growth</td>
                </tr>
                <tr>
                  <td>Basic SEO setup</td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                </tr>
                <tr>
                  <td>Google Business setup</td>
                  <td>
                    <span className="check-no">—</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                </tr>
                <tr>
                  <td>Full local SEO campaign</td>
                  <td>
                    <span className="check-no">—</span>
                  </td>
                  <td>
                    <span className="check-no">—</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                </tr>
                <tr>
                  <td>Monthly analytics report</td>
                  <td>
                    <span className="check-no">—</span>
                  </td>
                  <td>
                    <span className="check-no">—</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                </tr>
                <tr className="cat-row">
                  <td colSpan={4}>Support</td>
                </tr>
                <tr>
                  <td>Free support included</td>
                  <td>1 month</td>
                  <td>3 months</td>
                  <td>6 months</td>
                </tr>
                <tr>
                  <td>WhatsApp support</td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>
                    <span className="check-yes">✓</span>
                  </td>
                  <td>Priority</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <section className="addons-section">
        <Reveal>
          <div className="section-label">À La Carte</div>
          <h2 className="section-title">
            Monthly <span className="grad">Add-Ons</span>
          </h2>
          <p className="section-sub">Add these to any plan at any time.</p>
          <div className="addons-grid">
            <div className="addon-card">
              <div className="addon-icon">🔔</div>
              <h4>Maintenance</h4>
              <p>Updates, security, backups every month</p>
              <div className="addon-price">₹1,499/mo</div>
            </div>
            <div className="addon-card">
              <div className="addon-icon">🔍</div>
              <h4>Local SEO</h4>
              <p>Google Business + keyword targeting</p>
              <div className="addon-price">₹3,999/mo</div>
            </div>
            <div className="addon-card">
              <div className="addon-icon">⭐</div>
              <h4>Review System</h4>
              <p>Auto-collect Google reviews</p>
              <div className="addon-price">₹1,999/mo</div>
            </div>
            <div className="addon-card">
              <div className="addon-icon">📊</div>
              <h4>Analytics Report</h4>
              <p>Monthly traffic & leads report</p>
              <div className="addon-price">₹999/mo</div>
            </div>
            <div className="addon-card">
              <div className="addon-icon">📱</div>
              <h4>WhatsApp Chatbot</h4>
              <p>Auto-reply setup (one-time)</p>
              <div className="addon-price">₹4,999</div>
            </div>
            <div className="addon-card">
              <div className="addon-icon">📸</div>
              <h4>Content Package</h4>
              <p>Copywriting + photo selection</p>
              <div className="addon-price">₹2,499</div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="faq-section pricing-faq">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
            <div className="section-label">Questions</div>
            <h2 className="section-title">
              Pricing <span className="grad">FAQ</span>
            </h2>
          </div>
          {FAQ_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`faq-item ${openFaq === i ? "open" : ""}`}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              <div className="faq-q">
                {item.q} <span className="faq-icon">+</span>
              </div>
              <div className="faq-a">{item.a}</div>
            </div>
          ))}
        </Reveal>
      </section>

      <CtaBanner
        title={
          <>
            Ready to Get <span className="grad">Started?</span>
          </>
        }
        description="Book a free 20-minute call. We'll recommend the right plan for your business."
      />
    </>
  );
}
