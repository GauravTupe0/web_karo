export const siteConfig = {
  name: "WebKaro", // Change to your Business Name
  whatsapp: "91XXXXXXXXXX", // Format: 91 followed by 10-digit number
  email: "hello@webkaro.in", // Your business email

  navLinks: [
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Work" },
    { href: "/pricing", label: "Pricing" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  /** Anchor links for home page sections (used within the home page) */
  homeAnchors: [
    { href: "#solution", label: "Services" },
    { href: "#portfolio", label: "Work" },
    { href: "#pricing", label: "Pricing" },
    { href: "#faq", label: "FAQ" },
  ] as const,
  footerPages: [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
} as const;


export const whatsappUrl = (text?: string) =>
  `https://wa.me/${siteConfig.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
