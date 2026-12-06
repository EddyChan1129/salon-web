import { Copy } from "../../components/language";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InstagramBookingLink, Photo, WorkGrid } from "../../components/editorial";
import { bookingLink, services, stylists, works } from "../../salon";

export function generateStaticParams() {
  return stylists.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: PageProps<"/stylists/[slug]">) {
  const { slug } = await params;
  return { title: stylists.find((stylist) => stylist.id === slug)?.name ?? "髮型師" };
}

export default async function StylistProfile({ params }: PageProps<"/stylists/[slug]">) {
  const { slug } = await params;
  const stylist = stylists.find((item) => item.id === slug);
  if (!stylist) notFound();

  return (
    <main id="main" tabIndex={-1}>
      <div className="frame detail-top">
        <Link className="text-link" href="/stylists"><Copy text="All stylists" /></Link>
        <div className="detail-grid">
          <Photo src={stylist.image} alt={stylist.name} className="detail-photo stylist-detail-photo" />
          <div>
            <p className="eyebrow"><Copy text="Sample stylist" /></p>
            <h1>{stylist.name}</h1>
            <p className="detail-lead"><Copy text={stylist.bio} /></p>
            <blockquote>“<Copy text={stylist.philosophy} />”</blockquote>
            <dl className="detail-list">
              <div><dt><Copy text="Specialties" /></dt><dd><Copy text={stylist.role} /></dd></div>
              <div><dt><Copy text="Languages" /></dt><dd><Copy text={stylist.languages} /></dd></div>
              <div><dt><Copy text="Services" /></dt><dd className="link-group">{services.filter((item) => stylist.services.includes(item.id)).map((item) => <Link key={item.id} href={bookingLink({ service: item.id, stylist: stylist.id })}><Copy text={item.name} /></Link>)}</dd></div>
            </dl>
            <div className="form-actions">
              <InstagramBookingLink className="button button-dark" />
              <Link href={bookingLink({ stylist: stylist.id })} className="text-link"><Copy text="Booking demo" /></Link>
            </div>
          </div>
        </div>
      </div>
      <section className="section-pad lookbook">
        <div className="frame">
          <div className="section-heading"><p className="eyebrow"><Copy text="The lookbook" /></p><h2><Copy text="By {name}." values={{ name: stylist.name }} /></h2></div>
          <WorkGrid items={works.filter((work) => work.stylist === stylist.id)} />
        </div>
      </section>
    </main>
  );
}
