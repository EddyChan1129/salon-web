import { Copy } from "../../components/language";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InstagramBookingLink, Photo, WorkGrid } from "../../components/editorial";
import { cantonese } from "../../messages";
import { bookingLink, services, shapes, stylists, works } from "../../salon";

export function generateStaticParams() {
  return works.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const work = works.find((item) => item.id === slug);
  return { title: work ? cantonese[work.name] ?? work.name : "髮型作品" };
}

export default async function WorkDetail({ params }: PageProps<"/portfolio/[slug]">) {
  const { slug } = await params;
  const work = works.find((item) => item.id === slug);
  if (!work) notFound();
  const stylist = stylists.find((item) => item.id === work.stylist);
  const service = services.find((item) => item.id === work.service);
  const similar = works.filter((item) => item.id !== work.id && (item.length === work.length || item.service === work.service));

  return (
    <main id="main" tabIndex={-1}>
      <div className="frame detail-top">
        <Link className="text-link" href="/portfolio"><Copy text="All looks" /></Link>
        <div className="detail-grid">
          <figure>
            <Photo src={work.image} alt={work.description} className="detail-photo" />
            <figcaption className="fine-print"><Copy text="Sample look" /></figcaption>
          </figure>
          <div>
            <p className="eyebrow">{work.tags.map((tag, index) => <span key={tag}>{index > 0 && " / "}<Copy text={tag} /></span>)}</p>
            <h1><Copy text={work.name} /></h1>
            <p className="detail-lead"><Copy text={work.description} /></p>
            <dl className="detail-list">
              <div><dt><Copy text="Length" /></dt><dd><Copy text={work.length} /></dd></div>
              <div><dt><Copy text="Face shapes" /></dt><dd className="link-group">{shapes.filter((item) => work.shapes.includes(item.id)).map((item) => <Link key={item.id} href={`/discover/${item.id}`}><Copy text={item.name} /></Link>)}</dd></div>
              <div><dt><Copy text="Stylist" /></dt><dd>{stylist && <Link href={`/stylists/${stylist.id}`}>{stylist.name}</Link>}</dd></div>
              <div><dt><Copy text="Service" /></dt><dd>{service && <Copy text={service.name} />}</dd></div>
              <div><dt><Copy text="Styling at home" /></dt><dd><Copy text={work.maintenance} /></dd></div>
            </dl>
            <div className="form-actions">
              <InstagramBookingLink className="button button-dark" />
              <Link href={bookingLink({ look: work.id, service: work.service, stylist: work.stylist })} className="text-link"><Copy text="Booking demo" /></Link>
            </div>
          </div>
        </div>
      </div>
      <section className="section-pad lookbook">
        <div className="frame">
          <div className="section-heading"><p className="eyebrow"><Copy text="The lookbook" /></p><h2><Copy text="Similar" /> <em><Copy text="looks." /></em></h2></div>
          <WorkGrid items={similar.slice(0, 3)} />
        </div>
      </section>
    </main>
  );
}
