import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { whatsappUrl } from "@/config/site";

export const metadata = {
  title: "Services — WebKaro",
  description:
    "Done-for-you website services for local businesses in India — dental clinics, salons, gyms, and more.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="⚡ Done-for-you website services"
        title={
          <>
            Everything You Need to
            <br />
            <span className="grad">Win Online</span>
          </>
        }
        description="Professional website services built specifically for local businesses in India — dental clinics, salons, gyms, and more."
      />

      <section className="services-section">
        <div className="services-grid">
          <Reveal>
            <div className="service-card">
              <div className="service-top">
                <div className="service-icon">🦷</div>
                <div className="service-price-tag">
                  <span className="from">Starting from</span>
                  <span className="price">₹7,999</span>
                </div>
              </div>
              <h3>Starter Website</h3>
              <p>
                Perfect for clinics or salons that just need a clean,
                professional online presence fast. Get live in 5 days.
              </p>
              <ul className="service-features">
                <li>Up to 5 pages (Home, About, Services, Gallery, Contact)</li>
                <li>Mobile-first responsive design</li>
                <li>Google Maps integration</li>
                <li>WhatsApp click-to-chat button</li>
                <li>Basic SEO setup</li>
                <li>Free homepage demo before payment</li>
              </ul>
              <div className="service-tags">
                <span className="tag">5-day delivery</span>
                <span className="tag">Mobile ready</span>
                <span className="tag">No tech skills needed</span>
              </div>
              <a
                href={whatsappUrl("Interested in Starter Website")}
                target="_blank"
                rel="noopener noreferrer"
                className="service-cta"
              >
                Get Started →
              </a>
            </div>
          </Reveal>
          <Reveal className="reveal-delay-1">
            <div className="service-card professional-card">
              <div className="popular-badge">⭐ Most Popular</div>
              <div className="service-top">
                <div className="service-icon">🚀</div>
                <div className="service-price-tag">
                  <span className="from">Starting from</span>
                  <span className="price">₹14,999</span>
                </div>
              </div>
              <h3>Professional Website</h3>
              <p>
                For businesses serious about getting more bookings and standing
                out from every competitor in their area.
              </p>
              <ul className="service-features">
                <li>Up to 10 pages with custom layout</li>
                <li>Online appointment booking form</li>
                <li>Patient/client testimonials section</li>
                <li>Before & After gallery</li>
                <li>Google Reviews integration</li>
                <li>Advanced SEO + Google Business setup</li>
                <li>3 months free support</li>
              </ul>
              <div className="service-tags">
                <span className="tag">7-day delivery</span>
                <span className="tag">Booking ready</span>
                <span className="tag">SEO included</span>
              </div>
              <a
                href={whatsappUrl("Interested in Professional Website")}
                target="_blank"
                rel="noopener noreferrer"
                className="service-cta"
              >
                Get Started →
              </a>
            </div>
          </Reveal>
          <Reveal className="reveal-delay-2">
            <div className="service-card">
              <div className="service-top">
                <div className="service-icon">💎</div>
                <div className="service-price-tag">
                  <span className="from">Starting from</span>
                  <span className="price">₹24,999</span>
                </div>
              </div>
              <h3>Premium Business Website</h3>
              <p>
                The complete growth package — custom design, top-of-the-line SEO,
                and everything to dominate local search.
              </p>
              <ul className="service-features">
                <li>Unlimited pages, fully custom design</li>
                <li>Custom animations & interactions</li>
                <li>Full local SEO campaign setup</li>
                <li>Speed optimization (Core Web Vitals)</li>
                <li>Blog / News section</li>
                <li>Monthly analytics report</li>
                <li>6 months priority support</li>
              </ul>
              <div className="service-tags">
                <span className="tag">10-day delivery</span>
                <span className="tag">Full SEO</span>
                <span className="tag">Priority support</span>
              </div>
              <a
                href={whatsappUrl("Interested in Premium Website")}
                target="_blank"
                rel="noopener noreferrer"
                className="service-cta"
              >
                Get Started →
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="addons-section">
        <Reveal>
          <div className="section-label">À La Carte</div>
          <h2 className="section-title">
            Optional <span className="grad">Add-Ons</span>
          </h2>
          <p
            className="section-sub"
            style={{
              color: "var(--text-muted)",
              fontSize: "1rem",
              marginBottom: "3rem",
            }}
          >
            Supercharge your website with extra features anytime.
          </p>
          <div className="addons-grid">
            <div className="addon-card">
              <div className="addon-icon">🔍</div>
              <h4>Local SEO Boost</h4>
              <p>
                Google Business setup, keyword targeting, citation building
              </p>
              <div className="addon-price">₹3,999/mo</div>
            </div>
            <div className="addon-card">
              <div className="addon-icon">📸</div>
              <h4>Photo & Content</h4>
              <p>Professional copy writing + stock photo selection</p>
              <div className="addon-price">₹2,499</div>
            </div>
            <div className="addon-card">
              <div className="addon-icon">🔔</div>
              <h4>Monthly Maintenance</h4>
              <p>Updates, security, backups, uptime monitoring</p>
              <div className="addon-price">₹1,499/mo</div>
            </div>
            <div className="addon-card">
              <div className="addon-icon">📱</div>
              <h4>WhatsApp Chatbot</h4>
              <p>Automated replies for bookings & FAQs</p>
              <div className="addon-price">₹4,999</div>
            </div>
            <div className="addon-card">
              <div className="addon-icon">⭐</div>
              <h4>Review Management</h4>
              <p>
                System to collect & showcase Google reviews automatically
              </p>
              <div className="addon-price">₹1,999/mo</div>
            </div>
            <div className="addon-card">
              <div className="addon-icon">📊</div>
              <h4>Analytics Dashboard</h4>
              <p>Monthly report showing traffic, leads, and performance</p>
              <div className="addon-price">₹999/mo</div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="process-section">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="section-label">How It Works</div>
            <h2 className="section-title">
              From <span className="grad">Call to Live</span> in Days
            </h2>
          </div>
          <div className="process-steps">
            <div className="step-card">
              <div className="step-num">1</div>
              <h4>Free Demo Call</h4>
              <p>
                20-minute chat to understand your business and goals
              </p>
            </div>
            <div className="step-card">
              <div className="step-num">2</div>
              <h4>Homepage Preview</h4>
              <p>
                Free mockup built — you approve before paying anything
              </p>
            </div>
            <div className="step-card">
              <div className="step-num">3</div>
              <h4>Full Build</h4>
              <p>All pages built and polished based on your feedback</p>
            </div>
            <div className="step-card">
              <div className="step-num">4</div>
              <h4>Go Live 🎉</h4>
              <p>We handle domain, hosting, launch — you sit back</p>
            </div>
            <div className="step-card">
              <div className="step-num">5</div>
              <h4>Ongoing Support</h4>
              <p>Monthly maintenance so your site stays fresh</p>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBanner
        title="Not Sure Which Plan?"
        description="Chat with us free — 20-minute demo, no commitment, no technical jargon."
      />
    </>
  );
}
