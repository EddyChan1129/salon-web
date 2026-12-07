import { Copy } from "../components/language";
import type { Metadata } from "next";
import { PageHeading, ServiceRows } from "../components/editorial";
import { services } from "../salon";

export const metadata: Metadata = { title: "服務價目" };

export default function Services() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHeading description="Estimates include hair length and stylist adjustments.">
        <Copy text="Sample price list" />
      </PageHeading>
      <section className="frame service-directory" aria-labelledby="page-title">
        <ServiceRows items={services} />
      </section>
    </main>
  );
}
