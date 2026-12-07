import { Copy } from "../components/language";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "../components/editorial";
import { salon } from "../salon";

export const metadata: Metadata = { title: "到訪資訊" };

const mapEmbedUrl = "https://maps.google.com/maps?q=Hong%20Kong&output=embed";
const mapUrl = "https://www.google.com/maps/search/?api=1&query=Hong%20Kong";

export default function Access() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHeading><Copy text="Access" /></PageHeading>
      <div className="frame access-layout">
        <dl className="detail-list">
          <div>
            <dt><Copy text="Sample location" /></dt>
            <dd>
              <Copy text="Hong Kong" />
              <br />
              <a href={mapUrl}><Copy text="Open in Google Maps" /></a>
            </dd>
          </div>
          <div>
            <dt><Copy text="Sample opening hours" /></dt>
            <dd>10:00–19:00</dd>
          </div>
          <div>
            <dt><Copy text="Booking" /></dt>
            <dd><Link href="/booking"><Copy text="Booking demo" /></Link></dd>
          </div>
        </dl>
        <iframe
          className="access-map"
          title={`${salon.name} · Google Maps`}
          src={mapEmbedUrl}
          width={600}
          height={450}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </main>
  );
}
