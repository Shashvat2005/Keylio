import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Topic = { id: string; title: string };
type GuideLayoutProps = {
  title: string;
  description: string;
  topics: Topic[];
  introduction?: ReactNode;
  children: ReactNode;
};

export default function GuideLayout({ title, description, topics, introduction, children }: GuideLayoutProps) {
  return (
    <main id="main-content" className="site-container info-page" tabIndex={-1}>
      <header className="info-hero">
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      {introduction}
      <div className="guide-layout">
        <nav aria-label="On this page" className="guide-nav">
          <p>On this page</p>
          {topics.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
        </nav>
        <div className="guide-content">
          {children}
          <Link href="/#generator" className="primary-button info-action">
            Open the generator <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
