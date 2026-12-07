import { Copy } from "./components/language";
import Link from "next/link";
import { ClosingCTA, Photo, ServiceRows, ShapeDirectory, StylistGrid, WorkGrid } from "./components/editorial";
import { ShapeQuiz } from "./components/shape-quiz";
import { salon, services, works } from "./salon";

const featuredServiceIds = ["cut", "colour", "perm", "hair-treatment"];

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero frame" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title"><Copy text="Good hair." /><br /><em><Copy text="Fair prices." /></em></h1>
          <p className="hero-description"><Copy text="Explore hairstyles, compare prices and try a booking." /></p>
          <div className="hero-actions">
            <Link className="button button-dark" href="#discover"><Copy text="Find your style" /></Link>
            <div className="hero-secondary-actions">
              <Link className="text-link" href="/booking"><Copy text="Booking demo" /></Link>
              <Link className="text-link" href="#sample-prices"><Copy text="View prices" /></Link>
            </div>
          </div>
        </div>
        <figure className="hero-photo">
          <Photo
            src="/images/hero.webp"
            alt="Long dark layers moving softly around the face in afternoon light"
            dimensions={{ width: 1536, height: 1024 }}
            preload
          />
          <figcaption><Link href="/portfolio/soft-layers"><Copy text="Sample look" /> <span><Copy text="Soft Layers" /></span></Link></figcaption>
        </figure>
      </section>

      <section className="menu-section" id="prices" aria-labelledby="prices-title">
        <div className="frame menu-layout" id="sample-prices">
          <div className="section-heading">
            <h2 id="prices-title"><Copy text="Sample price list" /></h2>
          </div>
          <ServiceRows items={services.filter((service) => featuredServiceIds.includes(service.id))} compact />
        </div>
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
            <h2><Copy text="Sample looks" /></h2>
            <Link className="text-link" href="/portfolio"><Copy text="Explore the lookbook" /></Link>
          </div>
          <WorkGrid items={works.slice(0, 3)} />
        </div>
      </section>

      <section className="people section-pad">
        <div className="frame people-layout">
          <div className="section-heading">
            <h2><Copy text="Sample stylists" /></h2>
            <Link className="text-link" href="/stylists"><Copy text="View profiles" /></Link>
          </div>
          <StylistGrid />
        </div>
      </section>

      <section className="atelier-section section-pad">
        <div className="frame atelier-layout">
          <figure className="atelier-photo" data-reveal="image">
            <Photo src="/images/atelier.webp" alt="Sunlight across oak counters and arched mirrors in the salon concept" className="atelier-image" />
            <figcaption className="fine-print"><Copy text="Salon concept image" /></figcaption>
          </figure>
          <div className="section-heading">
            <h2><Copy text="Inside" /><br /><Copy text="the atelier" /></h2>
            <Link className="text-link" href="/about"><Copy text="About {salon}" values={{ salon: salon.name }} /></Link>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </main>
  );
}
