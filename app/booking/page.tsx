import { Copy } from "../components/language";
import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFromLink } from "../components/booking-form";
import { PageHeading } from "../components/editorial";

export const metadata: Metadata = { title: "預約示範" };

export default function Booking() {
  return (
    <main id="main" tabIndex={-1} className="booking-page">
      <PageHeading description="Times and prices are for demonstration.">
        <Copy text="Booking demo" />
      </PageHeading>
      <Suspense fallback={<p className="frame fine-print"><Copy text="Loading appointment options…" /></p>}><BookingFromLink /></Suspense>
    </main>
  );
}
