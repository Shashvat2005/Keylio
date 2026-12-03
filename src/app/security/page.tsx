import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import GuideLayout from "@/components/GuideLayout";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Security",
  description: "Learn where Keylio generates passwords and how to protect your master secret.",
};

const topics = [
  { id: "storage", title: "Storage and clipboard" },
  { id: "derivation", title: "Password derivation" },
  { id: "master-secret-guidance", title: "Protect your master secret" },
  { id: "open-source", title: "Open source" },
];

export default function SecurityPage() {
  return (
    <GuideLayout
      title="Generated on your device."
      description="Keylio derives passwords in your browser without sending your master secret, website entries, or generated passwords to a server."
      topics={topics}
      introduction={
        <ol role="list" className="security-flow" aria-label="How a password is generated">
          <li><strong>Your inputs</strong><span>Master secret, website, and settings</span><ArrowRight size={17} aria-hidden="true" /></li>
          <li><strong>In-browser derivation</strong><span>Your browser calculates the password</span><ArrowRight size={17} aria-hidden="true" /></li>
          <li><strong>Generated password</strong><span>Masked on screen, ready to reveal or copy</span></li>
        </ol>
      }
    >
      <section id="storage" className="info-section" aria-labelledby="storage-title">
        <h2 id="storage-title">Storage and clipboard</h2>
        <div>
          <p>Keylio keeps your inputs and result in the current page. There’s no Keylio account, password vault, or sync service.</p>
          <p>When you copy a password, your browser writes it to your device’s clipboard. Your operating system and any clipboard tools manage it from there.</p>
        </div>
      </section>

      <section id="derivation" className="info-section" aria-labelledby="derivation-title">
        <h2 id="derivation-title">Password derivation</h2>
        <div>
          <p>Keylio defaults to Argon2id and also offers PBKDF2, SHA-256, and SHA-512 in Advanced settings. Keep the same algorithm when recreating a password.</p>
          <p>If Argon2id fails, Keylio uses SHA-512 as a fallback. That can produce a different password from the same inputs.</p>
          <p>The format estimate reflects your character choices and length. The security of a generated password also depends on how hard your master secret is to guess.</p>
        </div>
      </section>

      <section id="master-secret-guidance" className="info-section" aria-labelledby="master-secret-guidance-title">
        <h2 id="master-secret-guidance-title">Protect your master secret</h2>
        <div>
          <p>Choose a long, unique passphrase that you use only with Keylio. Use a browser and device you trust. Malware, browser extensions with access to the page, or other people using an unlocked device can read what you enter.</p>
        </div>
      </section>

      <section id="open-source" className="info-section" aria-labelledby="open-source-title">
        <h2 id="open-source-title">Open source</h2>
        <p>You can inspect the password derivation and storage behavior in the <a className="text-link" href={SITE.github} target="_blank" rel="noreferrer">Keylio source code</a>.</p>
      </section>
    </GuideLayout>
  );
}
