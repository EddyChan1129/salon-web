import { Copy } from "../components/language";
import type { Metadata } from "next";
import { PageHeading, StylistGrid } from "../components/editorial";

export const metadata: Metadata = { title: "示範髮型師" };

export default function Stylists() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHeading>
        <Copy text="Sample stylists" />
      </PageHeading>
      <section className="frame stylist-directory" aria-labelledby="page-title"><StylistGrid /></section>
    </main>
  );
}
