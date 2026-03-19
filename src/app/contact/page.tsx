"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig, whatsappUrl } from "@/config/site";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function submitForm(e: React.FormEvent) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const name = (form.querySelector("#name") as HTMLInputElement)?.value?.trim();
    const phone = (form.querySelector("#phone") as HTMLInputElement)?.value?.trim();
    const biz = (form.querySelector("#biz") as HTMLInputElement)?.value?.trim();
    const service = (form.querySelector("#service") as HTMLSelectElement)?.value;
    const city = (form.querySelector("#city") as HTMLInputElement)?.value?.trim();
    const msg = (form.querySelector("#message") as HTMLTextAreaElement)?.value?.trim();

    if (!name || !phone || !service) {
      alert("Please fill in Name, Phone, and Service interest.");
      return;
    }

    const wa = `Hi WebKaro! 👋\nName: ${name}\nPhone: ${phone}\nBusiness: ${biz || "N/A"}\nInterested In: ${service}\nCity: ${city || "N/A"}\nMessage: ${msg || "N/A"}`;
    window.open(whatsappUrl(wa), "_blank");
    setSubmitted(true);
  }

  return (
    <>
      <PageHero
        badge="📞 Always available on WhatsApp"
        title={
          <>
            Let&apos;s <span className="grad">Talk</span>
          </>
        }
        description="Book a free 20-minute demo call. No pressure, no jargon — just a simple conversation about your business."
      />

      <div className="contact-layout">
        <div className="contact-info">
          <Reveal>
            <div>
              <h2>
                Get in <span className="grad">Touch</span>
              </h2>
              <p>
                The fastest way to reach me is WhatsApp. I typically reply
                within a few hours. Fill the form and I&apos;ll get back to you
                same day.
              </p>
            </div>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card"
            >
              <div className="contact-card-icon">💬</div>
              <div className="contact-card-info">
                <span className="contact-card-label">Fastest response</span>
                <span className="contact-card-value">
                  WhatsApp: +91 {siteConfig.whatsapp}
                </span>
              </div>
            </a>
            <a href={`tel:+91${siteConfig.whatsapp}`} className="contact-card">
              <div className="contact-card-icon">📞</div>
              <div className="contact-card-info">
                <span className="contact-card-label">Call us</span>
                <span className="contact-card-value">
                  +91 {siteConfig.whatsapp}
                </span>
              </div>
            </a>
            <a href={`mailto:${siteConfig.email}`} className="contact-card">
              <div className="contact-card-icon">📧</div>
              <div className="contact-card-info">
                <span className="contact-card-label">Email</span>
                <span className="contact-card-value">{siteConfig.email}</span>
              </div>
            </a>

            <div className="availability-box">
              <h4>
                <span className="pulse-dot" /> Currently Available
              </h4>
              <p>
                Taking on new website projects. Free homepage demo within 48
                hours of inquiry.
              </p>
              <div className="response-time">
                ⚡ Avg WhatsApp response: under 2 hours
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal>
          <div className="contact-form-wrap">
            {!submitted ? (
              <form id="formView" onSubmit={submitForm}>
                <div className="form-title">Book Your Free Demo</div>
                <div className="form-sub">
                  Tell us about your business — we&apos;ll build a free homepage
                  to show you first.
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Rahul Sharma"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="9XXXXXXXXX"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="biz">Business Name</label>
                  <input
                    type="text"
                    id="biz"
                    placeholder="e.g. Sharma Dental Clinic"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="service">I&apos;m interested in...</label>
                  <select id="service" name="service" required>
                    <option value="">Select a service</option>
                    <option value="starter">Starter Website (₹7,999)</option>
                    <option value="professional">Professional Website (₹14,999)</option>
                    <option value="premium">Premium Business Website (₹24,999)</option>
                    <option value="seo">Local SEO Boost</option>
                    <option value="other">Other / Custom Query</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="city">City</label>
                  <input
                    type="text"
                    id="city"
                    placeholder="e.g. Pune, Nagpur, Mumbai"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">
                    Anything else you&apos;d like to share?
                  </label>
                  <textarea
                    id="message"
                    placeholder="e.g. I want patients to be able to book appointments online..."
                  />
                </div>
                <button type="submit" className="submit-btn">
                  🚀 Book My Free Demo
                </button>
                <p className="form-note">
                  🔒 Your details are private. We never spam. We&apos;ll WhatsApp
                  you to confirm the demo time.
                </p>
              </form>
            ) : (
              <div className="form-success">
                <div className="success-icon">🎉</div>
                <h3>Request Received!</h3>
                <p>
                  Thank you! We&apos;ll WhatsApp you within a few hours to
                  confirm your free demo time. Looking forward to showing you
                  what your website could look like!
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      <section className="how-section">
        <Reveal>
          <div className="section-label">What Happens Next</div>
          <h2 className="section-title">
            After You <span className="grad">Reach Out</span>
          </h2>
          <div className="how-steps">
            <div className="step-card">
              <div className="step-num">1</div>
              <h4>Quick Reply</h4>
              <p>I&apos;ll read your message and reply via WhatsApp or Email within 2-4 hours.</p>
            </div>
            <div className="step-card">
              <div className="step-num">2</div>
              <h4>Intro Call</h4>
              <p>We&apos;ll have a 15-minute chat to discuss your business goals and requirements.</p>
            </div>
            <div className="step-card">
              <div className="step-num">3</div>
              <h4>Free Demo</h4>
              <p>I&apos;ll build a homepage mockup for you to see. No payment required at this stage.</p>
            </div>
            <div className="step-card">
              <div className="step-num">4</div>
              <h4>Project Launch</h4>
              <p>If you like the demo, we start the full build and go live within 5-7 days.</p>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
