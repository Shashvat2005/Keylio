import Link from "next/link";
import { SITE } from "@/constants/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-inner">
        <span>© {new Date().getFullYear()} {SITE.name}</span>
        <div className="footer-links">
          <Link href="/how-it-works">How it works</Link>
          <Link href="/security">Security</Link>
          <a href={SITE.github} target="_blank" rel="noreferrer">Source code</a>
        </div>
      </div>
    </footer>
  );
}
