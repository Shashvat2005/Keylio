import { ArrowUpRight, Fingerprint, RotateCcw, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Hero from "@/components/Hero";
import PasswordGenerator from "@/components/PasswordGenerator";

const features = [
  { icon: Fingerprint, title: "Recreate on demand", detail: "The same inputs give you the same password.", href: "/how-it-works" },
  { icon: RotateCcw, title: "Rotate by version", detail: "Increase the version to get a new password.", href: "/how-it-works#rotation" },
  { icon: ShieldCheck, title: "No password storage", detail: "No account or vault to set up.", href: "/security" },
];

export default function Home() {
  return (
    <main id="main-content" className="site-container home" tabIndex={-1}>
      <Hero />
      <PasswordGenerator />
      <div className="feature-rail">
        {features.map(({ icon: Icon, title, detail, href }) => (
          <Link key={title} href={href} className="feature-link">
            <span className="feature-icon"><Icon size={20} aria-hidden="true" /></span>
            <span><strong>{title}</strong><span>{detail}</span></span>
            <ArrowUpRight className="feature-arrow" size={15} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </main>
  );
}
