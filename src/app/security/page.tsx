import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Security",
  description: "Learn where Keylio generates passwords and how to protect your master secret.",
};

export default function SecurityPage() {
  return (
    <main id="main-content" className="site-container info-page" tabIndex={-1}>
      <header className="info-hero">
        <p className="eyebrow">Security</p>
        <h1>Generated on your device.</h1>
        <p>Keylio derives passwords in your browser without sending your master secret, website entries, or generated passwords to a server.</p>
      </header>

      <ol className="security-flow" aria-label="How a password is generated">
        <li><strong>Your inputs</strong><span>Master secret, website, and settings</span></li>
        <li><strong>In-browser derivation</strong><span>Your browser calculates the password</span></li>
        <li><strong>Generated password</strong><span>Masked on screen, ready to reveal or copy</span></li>
      </ol>

      <section className="info-section" aria-labelledby="storage">
        <h2 id="storage">Storage and clipboard</h2>
        <div>
          <p>Keylio keeps your inputs and result in the current page. There’s no Keylio account, password vault, or sync service.</p>
          <p>When you copy a password, your browser writes it to your device’s clipboard. Your operating system and any clipboard tools manage it from there.</p>
        </div>
      </section>

      <section className="info-section" aria-labelledby="derivation">
        <h2 id="derivation">Password derivation</h2>
        <div>
          <p>Keylio defaults to Argon2id and also offers PBKDF2, SHA-256, and SHA-512 in Advanced settings. Keep the same algorithm when recreating a password.</p>
          <p>If Argon2id fails, Keylio uses SHA-512 as a fallback. That can produce a different password from the same inputs.</p>
          <p>The format estimate reflects your character choices and length. The security of a generated password also depends on how hard your master secret is to guess.</p>
        </div>
      </section>

      <section className="info-section" aria-labelledby="master-secret-guidance">
        <h2 id="master-secret-guidance">Protect your master secret</h2>
        <div>
          <p>Choose a long, unique passphrase that you use only with Keylio. Use a browser and device you trust. Malware, browser extensions with access to the page, or other people using an unlocked device can read what you enter.</p>
        </div>
      </section>

      <section className="info-section" aria-labelledby="open-source">
        <h2 id="open-source">Open source</h2>
        <p>You can inspect the password derivation and storage behavior in the <a className="text-link" href={SITE.github} target="_blank" rel="noreferrer">Keylio source code</a>.</p>
      </section>

      <Link href="/#generator" className="primary-button info-action">Open the generator <ArrowRight size={17} aria-hidden="true" /></Link>
    </main>
  );
}
