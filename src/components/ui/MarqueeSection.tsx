"use client";

export interface MarqueeItem {
  icon: string;
  text: string;
}

const defaultItems: MarqueeItem[] = [
  { icon: "🦷", text: "Dental Clinics" },
  { icon: "💅", text: "Beauty Salons" },
  { icon: "⚕️", text: "Medical Clinics" },
  { icon: "🏋️", text: "Fitness Studios" },
  { icon: "🍽️", text: "Restaurants" },
  { icon: "📚", text: "Coaching Centers" },
  { icon: "💇", text: "Hair Salons" },
  { icon: "🧘", text: "Wellness Centers" },
  { icon: "👨‍⚕️", text: "Physiotherapy" },
  { icon: "🏪", text: "Retail Shops" },
];

interface MarqueeSectionProps {
  items?: MarqueeItem[];
}

export function MarqueeSection({ items = defaultItems }: MarqueeSectionProps) {
  const full = [...items, ...items, ...items, ...items];

  return (
    <div className="marquee-section">
      <div className="marquee-track">
        {full.map((item, i) => (
          <div key={i} className="marquee-item">
            <span>{item.icon}</span>
            {item.text}
          </div>
        ))}
      </div>
    </div>
  );
}
