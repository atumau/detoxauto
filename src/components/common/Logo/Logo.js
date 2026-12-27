import Link from "next/link";
import "./Logo.css";

export default function Logo({ compact = false }) {
  return (
    <Link href="/" className="logo" aria-label="DETOX AUTO — Home">
      <span className="logo-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" role="img" aria-label="">
          <path d="M24 3 42 10v14c0 11-7.5 18.5-18 21C13.5 42.5 6 35 6 24V10L24 3z" fill="none" stroke="url(#lg)" strokeWidth="2.5" />
          <path d="M17 15h8.2c5 0 8.8 3.7 8.8 9s-3.8 9-8.8 9H17V15zm3.4 14.6h4.4c3 0 5-2.2 5-5.6s-2-5.6-5-5.6h-4.4v11.2z" fill="#fff" />
          <defs>
            <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0878C9" />
              <stop offset="1" stopColor="#168FE5" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      {!compact && (
        <span className="logo-text">
          <span className="logo-name">DETOX<span className="logo-accent"> AUTO</span></span>
          <span className="logo-tag">Premium Detailing Studio</span>
        </span>
      )}
    </Link>
  );
}
