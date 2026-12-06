import { Copy } from "../components/language";
import type { Metadata } from "next";
import { PageHeading, ServiceRows } from "../components/editorial";
import { salon, services } from "../salon";

export const metadata: Metadata = { title: "示範價目" };

export default function Services() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHeading description={
        <><Copy text="Estimates include hair length and stylist adjustments." />{" "}
          <a href={salon.instagramUrl}><Copy text="Ask for a quote on Instagram" /></a>
        </>
      }>
        <Copy text="Sample price list" />
      </PageHeading>
      <section className="frame service-directory" aria-labelledby="page-title">
        <ServiceRows items={services} />
      </section>
    </main>
  );
}
