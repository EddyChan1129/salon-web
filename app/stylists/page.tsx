import { Copy } from "../components/language";
import type { Metadata } from "next";
import { PageHeading, StylistGrid } from "../components/editorial";

export const metadata: Metadata = { title: "髮型師" };

export default function Stylists() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHeading label="Our stylists" description="Explore each stylist’s approach, specialties and selected looks.">
        <Copy text="Meet your" /> <em><Copy text="stylists." /></em>
      </PageHeading>
      <section className="frame stylist-directory" aria-labelledby="page-title"><StylistGrid /></section>
    </main>
  );
}
