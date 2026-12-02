import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">Password generator</p>
        <h1 id="hero-title">One secret.<br /><span>Every password.</span></h1>
        <p className="hero-description">
          Generate a unique password for each website. Recreate it anytime with the same secret and settings.
        </p>
      </div>
      <div className="hero-art" aria-hidden="true">
        <Image
          src="/glass-lock.webp"
          alt=""
          fill
          loading="eager"
          sizes="(max-width: 720px) 28vw, (max-width: 960px) 40vw, 480px"
        />
        <span className="hero-reflection" data-testid="hero-reflection" />
      </div>
    </section>
  );
}
