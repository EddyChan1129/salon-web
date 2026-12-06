import { Copy } from "../components/language";
import type { Metadata } from "next";
import { PageHeading } from "../components/editorial";
import { PortfolioFilter } from "../components/portfolio-filter";

export const metadata: Metadata = { title: "示範髮型" };

export default function Portfolio() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHeading>
        <Copy text="Sample looks" />
      </PageHeading>
      <PortfolioFilter />
    </main>
  );
}
