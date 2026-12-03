import type { Metadata } from "next";
import GuideLayout from "@/components/GuideLayout";

export const metadata: Metadata = {
  title: "How it works",
  description: "Learn how to generate, recreate, and rotate a password with Keylio.",
};

const topics = [
  { id: "getting-started", title: "Create a password" },
  { id: "recreation", title: "Keep track of your settings" },
  { id: "rotation", title: "Rotate a password" },
];

export default function HowItWorks() {
  return (
    <GuideLayout
      title="Recreate any password."
      description="Keylio uses your master secret, website, and settings to derive a password in your browser. Use the same inputs to get it back."
      topics={topics}
    >
      <section id="getting-started" className="info-section" aria-labelledby="getting-started-title">
        <h2 id="getting-started-title">Create a password</h2>
        <ol className="guide-steps">
          <li><strong>Choose a master secret.</strong> Use a long, unique passphrase you can enter again.</li>
          <li><strong>Enter the website.</strong> A domain such as <code>example.com</code> works. If you paste a URL, Keylio uses its hostname, including any subdomain other than <code>www</code>.</li>
          <li><strong>Match the site’s password rules.</strong> Open <strong>Password format</strong> to adjust the length and character types, then generate and copy the password.</li>
        </ol>
      </section>

      <section id="recreation" className="info-section" aria-labelledby="recreation-title">
        <h2 id="recreation-title">Keep track of your settings</h2>
        <div>
          <p>To recreate a password, use the same master secret, domain, length, character sets, version, and algorithm. The generator starts at version 1 with Argon2id, 16 characters, and all four character sets enabled.</p>
          <p>Keep a record of any settings you customize. You’ll need your master secret again, so keep it somewhere private that you can access later.</p>
        </div>
      </section>

      <section id="rotation" className="info-section" aria-labelledby="rotation-title">
        <h2 id="rotation-title">Rotate a password</h2>
        <div>
          <p>Open <strong>Advanced settings</strong> and increase the version for that website. Generate the new password, update it on the website, and record the new version. The previous version still recreates the previous password.</p>
        </div>
      </section>
    </GuideLayout>
  );
}
