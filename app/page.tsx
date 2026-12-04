import { Copy } from "./components/language";
import Link from "next/link";
import { ClosingCTA, Photo, ServiceRows, ShapeDirectory, StylistGrid, WorkGrid } from "./components/editorial";
import { ShapeQuiz } from "./components/shape-quiz";
import { services, works } from "./salon";

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero frame" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title"><Copy text="Hair, in" /><br /> <Copy text="harmony" /><br /><em><Copy text="with you." /></em></h1>
          <p className="hero-description"><Copy text="Explore cuts, lengths and fringes at Nagi, a Japanese-inspired hair atelier." /></p>
          <div className="hero-actions">
            <Link className="button button-dark" href="#discover"><Copy text="Find your style" /></Link>
            <Link className="text-link" href="/booking"><Copy text="Preview booking" /></Link>
          </div>
        </div>
        <figure className="hero-photo">
          <Photo src="/images/hero.webp" alt="Long dark layers moving softly around the face in afternoon light" sizes="(max-width: 720px) 100vw, 61vw" preload />
          <figcaption><Link href="/portfolio/soft-layers"><Copy text="From the lookbook" /> <span><Copy text="Soft Layers" /></span></Link></figcaption>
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
            <h2><Copy text="Selected works" /></h2>
            <Link className="text-link" href="/portfolio"><Copy text="Explore the lookbook" /></Link>
          </div>
          <WorkGrid items={works.slice(0, 3)} />
        </div>
      </section>

      <section className="people section-pad">
        <div className="frame people-layout">
          <div className="section-heading">
            <h2><Copy text="Meet your stylists" /></h2>
            <p><Copy text="Explore each stylist’s approach to cut, colour and texture." /></p>
            <Link className="text-link" href="/stylists"><Copy text="Meet the team" /></Link>
          </div>
          <StylistGrid />
        </div>
      </section>

      <section className="menu-section section-pad">
        <div className="frame menu-layout">
          <div className="section-heading">
            <h2><Copy text="Service menu" /></h2>
            <p><Copy text="Starting prices in HKD. Your estimate includes any hair-length or stylist adjustments." /></p>
            <Link className="text-link" href="/services"><Copy text="View all services" /></Link>
          </div>
          <ServiceRows items={services.filter((service) => ["cut", "colour", "perm", "hair-treatment"].includes(service.id))} />
        </div>
      </section>

      <section className="atelier-section section-pad">
        <div className="frame atelier-layout">
          <div className="atelier-photo" data-reveal="image"><Photo src="/images/atelier.webp" alt="Sunlight across oak counters and arched mirrors in the salon concept" className="atelier-image" /></div>
          <div className="section-heading">
            <h2><Copy text="Inside" /><br /><Copy text="the atelier" /></h2>
            <p><Copy text="We start with a conversation about how you wear your hair, then consider its natural fall and the time you like to spend styling it." /></p>
            <Link className="text-link" href="/about"><Copy text="About Nagi" /></Link>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
