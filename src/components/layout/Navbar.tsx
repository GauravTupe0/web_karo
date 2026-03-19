"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig, whatsappUrl } from "@/config/site";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // Always use full page routes so home connects to all pages.
  const mainLinks = siteConfig.navLinks;

  return (
    <nav className="nav-main">
      <div className="nav-inner">
        <Link href="/" className="logo">
          <div className="logo-mark">🌐</div>
          Web<span>Karo</span>
        </Link>
        <div className="nav-links">
          {mainLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="nav-ctas">
          <a
            href={whatsappUrl("Hi, I want a website for my business")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-sm"
          >
            💬 WhatsApp
          </a>
          <Link href={isHome ? "#form" : "/#form"} className="btn btn-green btn-sm">
            Book Free Demo →
          </Link>
        </div>
      </div>
    </nav>
  );
}

