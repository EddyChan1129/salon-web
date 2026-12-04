import { Copy } from "../components/language";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading, Photo } from "../components/editorial";

export const metadata: Metadata = { title: "到訪及聯絡" };

export default function Access() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHeading label="Access & contact"><Copy text="Visit" /> <em><Copy text="the atelier." /></em></PageHeading>
      <div className="frame access-layout">
        <Photo src="/images/atelier.webp" alt="The proposed atelier interior with two styling stations" className="access-photo" />
        <div>
          <h2><Copy text="Plan your visit" /></h2>
          <dl className="detail-list">
            <div><dt><Copy text="Address & map" /></dt><dd><Copy text="To be confirmed" /></dd></div>
            <div><dt><Copy text="Opening hours" /></dt><dd><Copy text="To be confirmed" /></dd></div>
            <div><dt><Copy text="Phone, WhatsApp & Instagram" /></dt><dd><Copy text="To be confirmed" /></dd></div>
          </dl>
          <Link className="button button-dark" href="/booking"><Copy text="Preview an appointment" /></Link>
        </div>
      </div>
    </main>
  );
}
