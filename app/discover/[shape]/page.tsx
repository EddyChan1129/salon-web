import { Copy } from "../../components/language";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaceDrawing, StylistGrid, WorkGrid } from "../../components/editorial";
import { cantonese } from "../../messages";
import { shapes, stylists, works } from "../../salon";

export function generateStaticParams() {
  return shapes.map(({ id }) => ({ shape: id }));
}

export async function generateMetadata({ params }: PageProps<"/discover/[shape]">) {
  const { shape } = await params;
  const guide = shapes.find(({ id }) => id === shape);
  return { title: guide ? `${cantonese[guide.name]}指南` : "面形指南" };
}

export default async function ShapeGuide({ params }: PageProps<"/discover/[shape]">) {
  const { shape } = await params;
  const guide = shapes.find(({ id }) => id === shape);
  if (!guide) notFound();
  const relatedWorks = works.filter((work) => work.shapes.includes(shape));

  return (
    <main id="main" tabIndex={-1}>
      <div className="frame detail-top">
        <Link className="text-link" href="/discover"><Copy text="All face shapes" /></Link>
        <div className="detail-grid shape-detail">
          <div className="shape-portrait"><FaceDrawing shape={shape} /></div>
          <div>
            <p className="eyebrow"><Copy text="Face shape guide" /></p>
            <h1><Copy text={guide.name} /></h1>
            <p className="detail-lead"><Copy text={guide.description} /></p>
            <dl className="detail-list">
              <div><dt><Copy text="How to identify it" /></dt><dd><Copy text={guide.identify} /></dd></div>
              <div><dt><Copy text="Styles to try" /></dt><dd><Copy text={guide.styles} /></dd></div>
              <div><dt><Copy text="Length" /></dt><dd><Copy text={guide.lengths} /></dd></div>
              <div><dt><Copy text="Fringe" /></dt><dd><Copy text={guide.fringe} /></dd></div>
              <div><dt><Copy text="What to consider" /></dt><dd><Copy text={guide.tradeoff} /></dd></div>
            </dl>
            <Link href="/booking" className="button button-dark"><Copy text="Preview booking" /></Link>
          </div>
        </div>
      </div>
      <section className="section-pad lookbook">
        <div className="frame">
          <div className="section-heading"><p className="eyebrow"><Copy text="Lookbook" /></p><h2><Copy text="Styles to" /> <em><Copy text="explore." /></em></h2></div>
          <WorkGrid items={relatedWorks} />
        </div>
      </section>
      <section className="section-pad frame people-layout">
        <div className="section-heading"><p className="eyebrow"><Copy text="Our stylists" /></p><h2><Copy text="Find your" /> <em><Copy text="stylist." /></em></h2></div>
        <StylistGrid items={stylists.filter((stylist) => relatedWorks.some((work) => work.stylist === stylist.id))} />
      </section>
    </main>
  );
}
