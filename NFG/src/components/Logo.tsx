import Image from "next/image";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand ${compact ? "brand-compact" : ""}`} href="/" aria-label="Natural Fitness Gym home">
      <Image src="/images/natural-fitness-logo.webp" alt="Natural Fitness Gym logo" width={68} height={68} priority />
      {!compact && <span><strong>NATURAL</strong><small>FITNESS GYM</small></span>}
    </a>
  );
}
