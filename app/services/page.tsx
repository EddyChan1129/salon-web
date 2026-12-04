import { Copy } from "../components/language";
import type { Metadata } from "next";
import { PageHeading, ServiceRows } from "../components/editorial";
import { services } from "../salon";

export const metadata: Metadata = { title: "服務價目" };

export default function Services() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHeading label="Service menu" description="Select a service to preview an appointment and see how your hair length and choice of stylist affect the estimate.">
        <Copy text="Care for" /> <em><Copy text="your hair." /></em>
      </PageHeading>
      <section className="frame service-directory" aria-labelledby="page-title">
        <ServiceRows items={services} />
        <p className="fine-print"><Copy text="Starting prices in HKD. Your estimate includes any hair-length or stylist adjustments." /></p>
      </section>
    </main>
  );
}
