import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import PageHero from "../components/PageHero";
import { ProseSection } from "../components/Prose";
import { pageMetadata } from "@/src/lib/site";

// Policy text supplied by the owner (Travis), Nov 9, 2026.
// noindex like /terms/ and /privacy-policy/, and kept out of the sitemap.
export const metadata: Metadata = {
  ...pageMetadata({
    title: "Mobile Service & Dispatch Policy | Roadgun Mobile Repair",
    description:
      "Roadgun Mobile Repair dispatch fee, payment, cancellation and no-show policy for mobile service appointments in Jacksonville, NC.",
    path: "/dispatch-policy",
  }),
  robots: { index: false, follow: true },
};

export default function DispatchPolicy() {
  return (
    <PageShell>
      <PageHero
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Dispatch Policy", href: "/dispatch-policy/" },
        ]}
        title="Mobile Service & Dispatch Policy"
        lead="Roadgun Mobile Repair provides convenient mobile automotive repair and diagnostic services at your location. To ensure reliable scheduling and protect travel time, the following policy applies to all mobile service appointments."
      />
      <div className="bg-dark-900 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 rounded-xl border border-orange-500/30 bg-orange-500/5 p-6 text-steel-300">
            <p className="font-semibold text-white">The short version</p>
            <p className="mt-2">
              A dispatch fee is paid through Square when you book. Once the
              technician is on the way, that fee is nonrefundable. Any
              diagnostic labor, repairs, or parts are quoted separately and only
              done with your approval.
            </p>
          </div>

          <ProseSection heading="1. Dispatch & Scheduling Fee">
            <p>
              A dispatch fee is required at the time of booking to secure your
              appointment. This fee covers scheduling, travel preparation, and
              dispatch of our mobile service vehicle.
            </p>
          </ProseSection>

          <ProseSection heading="2. Payment Before Dispatch">
            <p>
              Dispatch fees must be paid before the technician leaves for the
              scheduled appointment. Payment can be made securely through
              Square.
            </p>
          </ProseSection>

          <ProseSection heading="3. Cancellations & No-Shows">
            <p>
              Once the technician has been dispatched, the dispatch fee is
              nonrefundable. This includes customer cancellations, unavailable
              customers, inaccessible vehicles, and missed appointments.
            </p>
          </ProseSection>

          <ProseSection heading="4. Additional Diagnostic & Repair Charges">
            <p>
              The dispatch fee does not include additional diagnostic labor,
              repairs, or replacement parts unless specifically stated. Any
              additional work will be discussed and approved by the customer
              before proceeding.
            </p>
          </ProseSection>

          <ProseSection heading="5. Customer Availability">
            <p>
              Customers are responsible for ensuring the vehicle and a
              responsible contact person are available at the scheduled
              appointment time.
            </p>
          </ProseSection>

          <p className="mt-12 text-steel-400">
            Thank you for choosing Roadgun Mobile Repair. We appreciate your
            business and look forward to providing dependable mobile automotive
            service. Questions about this policy? Call{" "}
            <a href="tel:+19103589027" className="text-orange-400 hover:underline">
              (910) 358-9027
            </a>{" "}
            or email{" "}
            <a href="mailto:roadgun.repair@gmail.com" className="text-orange-400 hover:underline">
              roadgun.repair@gmail.com
            </a>
            .
          </p>
          <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-orange-500">
            Professional Service. Conveniently Delivered.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
