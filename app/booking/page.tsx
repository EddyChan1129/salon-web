import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFromLink } from "../components/booking-form";
import { PageHeading } from "../components/editorial";

export const metadata: Metadata = { title: "Preview a Booking" };

export default function Booking() {
  return (
    <main id="main" tabIndex={-1} className="booking-page">
      <PageHeading description="Try the flow with sample times and prices.">
        Preview a booking
      </PageHeading>
      <Suspense fallback={<p className="frame fine-print">Loading appointment options…</p>}><BookingFromLink /></Suspense>
    </main>
  );
}
