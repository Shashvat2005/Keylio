"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SITE } from "@/constants/site";

const links = [
  { href: "/", label: "Generator" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/security", label: "Security" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link href="/" className="wordmark">
          <span className="brand-icon"><LockKeyhole size={19} aria-hidden="true" /></span>
          {SITE.name}
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <a className="source-link" href={SITE.github} target="_blank" rel="noreferrer" aria-label="Keylio on GitHub">
          <FaGithub size={17} aria-hidden="true" />
          <span>GitHub</span>
          <ArrowUpRight className="source-arrow" size={14} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
