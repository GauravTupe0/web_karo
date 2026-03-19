import Link from "next/link";
import { siteConfig, whatsappUrl } from "@/config/site";

export function Footer() {
  return (
    <footer className="footer-main">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-logo-area">
            <div className="logo">
              <div className="logo-mark">🌐</div>
              Web<span>Karo</span>
            </div>
            <p className="footer-desc">
              Professional, high-converting websites for dental clinics, salons,
              and local businesses across India. Done for you. No tech hassle.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-btn">
                📸
              </a>
              <a href="#" className="social-btn">
                🔗
              </a>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="social-btn">
                💬
              </a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <Link href="/services">Dental Clinic Websites</Link>
            <Link href="/services">Salon & Beauty Websites</Link>
            <Link href="/services">Medical Clinic Websites</Link>
            <Link href="/services">Local Business Websites</Link>
            <Link href="/services">Monthly Maintenance</Link>
          </div>
          <div className="footer-col">
            <h4>Contact</h4>
            <a href={`tel:+${siteConfig.whatsapp}`}>📞 +91 XXXXX XXXXX</a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              💬 WhatsApp
            </a>
            <p>📍 Pune, Maharashtra</p>
            <a href={`mailto:${siteConfig.email}`}>📧 {siteConfig.email}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 WebKaro. Made with ❤️ in Pune for local Indian businesses.</span>
          <div className="footer-trust-pills">
            <div className="footer-pill">✓ Free Demo First</div>
            <div className="footer-pill">✓ Pay After Approval</div>
            <div className="footer-pill">✓ 30-Day Support</div>
            <div className="footer-pill">✓ No Hidden Fees</div>
          </div>
        </div>
      </div>
    </footer>
  );
}
