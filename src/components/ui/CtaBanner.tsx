import Link from "next/link";
import { whatsappUrl } from "@/config/site";

interface CtaBannerProps {
  title: React.ReactNode;
  description?: string;
}

export function CtaBanner({ title, description }: CtaBannerProps) {
  return (
    <div className="cta-banner">
      <div className="cta-inner">
        <h2>{title}</h2>
        {description && <p>{description}</p>}
        <div className="cta-buttons">
          <Link href="/contact" className="btn-lg primary">
            📅 Book Free Demo
          </Link>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-lg whatsapp"
          >
            💬 WhatsApp Us Now
          </a>
        </div>
      </div>
    </div>
  );
}
