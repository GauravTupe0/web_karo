import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { whatsappUrl } from "@/config/site";

export const metadata = {
  title: "About — WebKaro",
  description:
    "The person behind WebKaro. Building websites that work as hard as you do for local Indian businesses.",
};

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="hero-text">
          <Reveal>
            <div className="page-badge">👋 The person behind WebKaro</div>
            <h1>
              Building Websites That Work{" "}
              <span className="grad">As Hard As You Do</span>
            </h1>
            <p>
              I&apos;m a web developer who got tired of watching great local
              businesses lose customers just because they didn&apos;t have a
              proper website. So I decided to fix that — one clinic and salon at
              a time.
            </p>
            <p>
              No big agency. No middlemen. Just me, my laptop, and a genuine
              passion for helping local businesses grow.
            </p>
            <div className="hero-ctas">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-green btn-lg"
              >
                💬 Chat With Me
              </a>
              <Link href="/portfolio" className="btn btn-ghost btn-lg">
                🎨 See My Work
              </Link>
            </div>
          </Reveal>
        </div>
        <Reveal style={{ transitionDelay: "0.15s" }}>
          <div className="avatar-card">
            <div className="availability-pill">
              <div className="pulse-dot" /> Available for new projects
            </div>
            <div className="avatar-img">🧑‍💻</div>
            <div className="avatar-name">Gaurav</div>
            <div className="avatar-title">
              Web Developer & Founder, WebKaro
            </div>
            <div className="avatar-location">📍 Maharashtra, India</div>
            <div className="avatar-stats">
              <div className="astat">
                <div className="astat-val">30+</div>
                <div className="astat-label">Sites Built</div>
              </div>
              <div className="astat">
                <div className="astat-val">4.9★</div>
                <div className="astat-label">Client Rating</div>
              </div>
              <div className="astat">
                <div className="astat-val">5 days</div>
                <div className="astat-label">Avg Delivery</div>
              </div>
              <div className="astat">
                <div className="astat-val">100%</div>
                <div className="astat-label">Satisfaction</div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="story-section">
        <Reveal>
          <div className="section-label">My Story</div>
          <h2 className="section-title">
            Why I Started <span className="grad">WebKaro</span>
          </h2>
          <div className="story-content">
            <p>
              A few years ago, I visited a <strong>dental clinic near my home</strong>. The doctor was
              excellent — best in the area. But when I Googled them before
              going, I couldn&apos;t find them anywhere. Their only &quot;online
              presence&quot; was a blurry photo on Justdial.
            </p>
            <p>
              That moment stuck with me. Here was a genuinely skilled
              professional, losing potential patients every single day — not
              because of anything they did wrong, but simply because{" "}
              <strong>they didn&apos;t have a proper website.</strong>
            </p>
            <blockquote className="highlight-quote">
              &quot;A good business deserves to be found. My job is to make sure
              that happens.&quot;
            </blockquote>
            <p>
              I started WebKaro with one mission: to give local businesses the
              same digital presence that big city brands enjoy — at a price that
              actually makes sense. No bloated agencies, no 3-month timelines,
              no tech jargon. Just clean, fast websites that bring in real
              enquiries.
            </p>
            <p>
              Today I&apos;ve helped 30+ businesses across Maharashtra get
              online, rank on Google, and grow their customer base. And the best
              part?{" "}
              <strong>
                I show you a free homepage demo before you pay a single rupee.
              </strong>{" "}
              Because that&apos;s how I&apos;d want to be treated.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="values-section">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="section-label">What I Stand For</div>
            <h2 className="section-title"> My <span className="grad">Values</span></h2>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h4>Honesty First</h4>
              <p>Free demo before payment. No contracts. If you don&apos;t love it, you don&apos;t pay. Simple as that.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">⚡</div>
              <h4>Speed Matters</h4>
              <p>Most agencies take months. I deliver in days. Because your business can&apos;t wait.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">📱</div>
              <h4>Mobile First</h4>
              <p>80%+ of your customers find you on their phone. Every site I build looks perfect on mobile.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">📞</div>
              <h4>Always Reachable</h4>
              <p>No ticket system. No waiting. WhatsApp me and I&apos;ll respond within hours, not days.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">📈</div>
              <h4>Results Focused</h4>
              <p>A beautiful website that brings zero customers is a failure. I build for conversions.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🇮🇳</div>
              <h4>Local Understanding</h4>
              <p>I understand Indian business owners, local customers, and what makes them pick up the phone.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="skills-section">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="section-label">Expertise</div>
            <h2 className="section-title"> What I <span className="grad">Build With</span></h2>
          </div>
          <div className="skills-grid">
            <div className="skill-group">
              <h4>Design & Frontend</h4>
              <div className="skill-item">
                <div className="skill-label"><span>HTML / CSS / JavaScript</span><span>95%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: "95%" }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-label"><span>WordPress + Elementor</span><span>90%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: "90%" }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-label"><span>Framer</span><span>85%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: "85%" }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-label"><span>Responsive Design</span><span>98%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: "98%" }}></div></div>
              </div>
            </div>
            <div className="skill-group">
              <h4>Growth & Visibility</h4>
              <div className="skill-item">
                <div className="skill-label"><span>Local SEO</span><span>85%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: "85%" }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-label"><span>Google Business Profile</span><span>90%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: "90%" }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-label"><span>WhatsApp Business</span><span>92%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: "92%" }}></div></div>
              </div>
              <div className="skill-item">
                <div className="skill-label"><span>Conversion Optimization</span><span>88%</span></div>
                <div className="skill-bar"><div className="skill-fill" style={{ width: "88%" }}></div></div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="timeline-section">
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <div className="section-label">Journey</div>
            <h2 className="section-title"> How It <span className="grad">Started</span></h2>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-date">2021</div>
              <h4>Started Learning Web Development</h4>
              <p>Built my first website for a friend&apos;s shop. Got hooked immediately.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-date">2022</div>
              <h4>First Paid Client — Dental Clinic</h4>
              <p>Built a website for a local dental clinic. They got 3 new patients in the first month from Google.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-date">2023</div>
              <h4>Expanded to Salons, Gyms & Clinics</h4>
              <p>Started focusing specifically on local service businesses. Found my niche.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-date">2024</div>
              <h4>30+ Websites Delivered</h4>
              <p>Crossed 30 websites. Maintained 4.9★ rating across all clients. Zero refund requests.</p>
            </div>
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-date">2025 →</div>
              <h4>WebKaro — Official Launch</h4>
              <p>Launched WebKaro as a dedicated brand to serve local Indian businesses at scale.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <CtaBanner
        title={
          <>
            Let&apos;s Build Something <span className="grad">Together</span>
          </>
        }
        description="20-minute free demo call. No pressure. Just a conversation about your business."
      />
    </>
  );
}
