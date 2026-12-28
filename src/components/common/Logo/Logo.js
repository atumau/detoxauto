import Image from "next/image";
import Link from "next/link";
import "./Logo.css";

export default function Logo({ compact = false }) {
  return (
    <Link href="/" className={`logo ${compact ? "logo--compact" : ""}`} aria-label="DETOX AUTO — Home">
      <Image
        src="/images/logo.webp"
        alt="DETOX AUTO — Detailing Studio & Service Center"
        width={1022}
        height={134}
        priority
        className="logo-img"
      />
    </Link>
  );
}
