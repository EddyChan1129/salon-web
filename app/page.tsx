import Link from "next/link";
import { ClosingCTA, Photo, ServiceRows, ShapeDirectory, StylistGrid, WorkGrid } from "./components/editorial";
import { ShapeQuiz } from "./components/shape-quiz";
import { services, works } from "./salon";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero frame" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">Hair, in<br /> harmony<br /><em>with you.</em></h1>
          <p className="hero-description">Explore cuts, lengths and fringes at Nagi, a Japanese-inspired hair atelier.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="#discover">Find your style</Link>
            <Link className="text-link" href="/booking">Preview booking</Link>
          </div>
        </div>
        <figure className="hero-photo">
          <Photo src="/images/hero.webp" alt="Long dark layers moving softly around the face in afternoon light" sizes="(max-width: 720px) 100vw, 61vw" preload />
          <figcaption><Link href="/portfolio/soft-layers">From the lookbook <span>Soft Layers</span></Link></figcaption>
        </figure>
      </section>

      <div className="discover section-pad" id="discover">
        <div className="frame">
          <ShapeQuiz />
          <ShapeDirectory />
        </div>
      </div>

      <section className="lookbook home-lookbook section-pad">
        <div className="frame">
          <div className="section-heading split-heading">
            <h2>Selected works</h2>
            <Link className="text-link" href="/portfolio">Explore the lookbook</Link>
          </div>
          <WorkGrid items={works.slice(0, 3)} />
        </div>
      </section>

      <section className="people section-pad">
        <div className="frame people-layout">
          <div className="section-heading">
            <h2>Meet your stylists</h2>
            <p>Explore each stylist’s approach to cut, colour and texture.</p>
            <Link className="text-link" href="/stylists">Meet the team</Link>
          </div>
          <StylistGrid />
        </div>
      </section>

      <section className="menu-section section-pad">
        <div className="frame menu-layout">
          <div className="section-heading">
            <h2>Service menu</h2>
            <p>Starting prices in HKD. Your estimate includes any hair-length or stylist adjustments.</p>
            <Link className="text-link" href="/services">View all services</Link>
          </div>
          <ServiceRows items={services.filter((service) => ["cut", "colour", "perm", "hair-treatment"].includes(service.id))} />
        </div>
      </section>

      <section className="atelier-section section-pad">
        <div className="frame atelier-layout">
          <div className="atelier-photo" data-reveal="image"><Photo src="/images/atelier.webp" alt="Sunlight across oak counters and arched mirrors in the salon concept" className="atelier-image" /></div>
          <div className="section-heading">
            <h2>Inside<br />the atelier</h2>
            <p>We start with a conversation about how you wear your hair, then consider its natural fall and the time you like to spend styling it.</p>
            <Link className="text-link" href="/about">About Nagi</Link>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
