"use client";

import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/ui/CtaBanner";

const BLOG_POSTS = [
  {
    title: "How to Rank #1 on Google Maps for Your Local Business",
    desc: "Google Maps is where most local customers find businesses. Here's a simple checklist to rank higher than your competitors.",
    date: "Feb 2025",
    readTime: "5 min read",
    tag: "Google Business",
    icon: "📍",
    theme: "theme-google",
  },
  {
    title: "5 Ways to Get More Enquiries Through WhatsApp Business",
    desc: "Most business owners use WhatsApp just for chatting. Here's how to turn it into a booking machine.",
    date: "Jan 2025",
    readTime: "4 min read",
    tag: "WhatsApp",
    icon: "💬",
    theme: "theme-whatsapp",
  },
  {
    title: "Why 80% of Your Customers Are on Mobile (And What to Do About It)",
    desc: "If your website doesn't look great on a phone, you're losing patients and bookings every single day.",
    date: "Jan 2025",
    readTime: "3 min read",
    tag: "Mobile Website",
    icon: "📱",
    theme: "theme-mobile",
  },
  {
    title: "How to Get More 5-Star Google Reviews (Without Asking Awkwardly)",
    desc: "A simple system that gets happy customers to leave reviews automatically — no awkward asking needed.",
    date: "Dec 2024",
    readTime: "5 min read",
    tag: "Reviews",
    icon: "⭐",
    theme: "theme-trust",
  },
  {
    title: "Slow Website = Lost Customers: How Page Speed Affects Your Business",
    desc: "If your website takes more than 3 seconds to load, 53% of visitors leave. Here's what to fix.",
    date: "Nov 2024",
    readTime: "4 min read",
    tag: "Website Speed",
    icon: "⚡",
    theme: "theme-speed",
  },
  {
    title: "Does a ₹7,999 Website Actually Bring Customers? Here's the Real Answer",
    desc: "Many business owners are skeptical. Fair enough. Let's look at real numbers and honest expectations.",
    date: "Oct 2024",
    readTime: "6 min read",
    tag: "Business Advice",
    icon: "💰",
    theme: "theme-pricing",
  },
  {
    title: "The Complete Guide to Getting New Patients Online for Dental Clinics",
    desc: "A dental clinic without a website is invisible to 70% of potential patients. Here's your complete fix.",
    date: "Sep 2024",
    readTime: "8 min read",
    tag: "Dental Clinics",
    icon: "🦷",
    theme: "theme-dental",
  },
  {
    title: "Instagram Page vs Website: Which One Brings More Customers?",
    desc: "Many salon owners rely only on Instagram. Here's why that's risky and what a website adds that Instagram can't.",
    date: "Aug 2024",
    readTime: "5 min read",
    tag: "Instagram vs Website",
    icon: "📸",
    theme: "theme-social",
  },
  {
    title: "Local SEO for Beginners: How to Show Up When People Search Near You",
    desc: "When someone searches \"dentist near me\" — do they find you? This guide helps you appear in those searches.",
    date: "Jul 2024",
    readTime: "7 min read",
    tag: "Local SEO",
    icon: "🎯",
    theme: "theme-seo",
  },
];

const QUICK_TIPS = [
  {
    num: "01",
    title: "Claim your Google Business profile",
    desc: "Free and takes 10 minutes. Huge impact on local search visibility.",
  },
  {
    num: "02",
    title: "Add a WhatsApp link to everything",
    desc: "Your bio, Google listing, visiting card, website. Make it effortless to contact you.",
  },
  {
    num: "03",
    title: "Ask your top 5 patients for a Google review",
    desc: "A simple WhatsApp message is all you need. 5 reviews makes a huge difference.",
  },
  {
    num: "04",
    title: "Add your business hours everywhere",
    desc: "On Google, on your website, on WhatsApp. Reduce friction for new customers.",
  },
  {
    num: "05",
    title: "Add real photos of your clinic/salon",
    desc: "Even phone photos beat stock images. People want to see the real place before they visit.",
  },
  {
    num: "06",
    title: "Make sure your website loads fast on mobile",
    desc: "Test on Google PageSpeed Insights. If it's below 70, talk to us — we'll fix it.",
  },
];

export function BlogClient() {
  return (
    <>
      <section className="featured-section">
        <Reveal>
          <div className="featured-card">
            <div className="featured-img theme-seo">
              <div className="featured-img-icon">🔍</div>
              <div>
                <div className="featured-img-stat">340%</div>
                <div className="featured-img-stat-label">
                  More calls from Google in 90 days
                </div>
              </div>
            </div>
            <div className="featured-body">
              <div className="featured-tag">⭐ Featured Article</div>
              <h2>
                How a Dental Clinic in Pune Got 340% More Patient Calls in 90
                Days
              </h2>
              <p>
                Dr. Rahul&apos;s clinic was doing great treatment — but nobody
                could find him online. Here&apos;s exactly what we did to change
                that, step by step.
              </p>
              <div className="featured-meta">
                <span>📅 March 2025</span>
                <span>⏱ 7 min read</span>
                <span>🦷 Dental Clinics</span>
              </div>
              <br />
              <button
                className="read-more"
                onClick={() => alert("Full article coming soon!")}
              >
                Read Full Story →
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="blog-section">
        <Reveal>
          <div className="section-label">Latest Articles</div>
          <h2 className="section-title">
            Tips & <span className="grad">Guides</span>
          </h2>
          <div className="blog-grid">
            {BLOG_POSTS.map((post, i) => (
              <div
                key={i}
                className="blog-card"
                onClick={() =>
                  alert("Full article coming soon! Subscribe on WhatsApp to get notified.")
                }
              >
                <div className={`blog-card-img ${post.theme}`}>
                  <div className="emoji">{post.icon}</div>
                  <div className="blog-card-tag">{post.tag}</div>
                </div>
                <div className="blog-card-body">
                  <h3>{post.title}</h3>
                  <p>{post.desc}</p>
                  <div className="blog-card-footer">
                    <span className="blog-meta">{post.date}</span>
                    <span className="read-time">{post.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="tips-strip">
        <Reveal>
          <h2>
            ⚡ Quick Wins — <span className="grad">Do These Today</span>
          </h2>
          <div className="tips-grid">
            {QUICK_TIPS.map((tip, i) => (
              <div key={i} className="tip-card">
                <div className="tip-num">{tip.num}</div>
                <div className="tip-text">
                  <h4>{tip.title}</h4>
                  <p>{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <CtaBanner
        title={
          <>
            Want Us to Do All This <span className="grad">For You?</span>
          </>
        }
        description="Free homepage demo — see exactly what your business website could look like before paying anything."
      />
    </>
  );
}
