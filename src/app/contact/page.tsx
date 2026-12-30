import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Patra Tour & Travel at Baruna, Rajkanika, Kendrapara, Odisha – 754227. WhatsApp: 6370962431, Phone: 7894159675, Email: patratourtravels@gmail.com.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        badge="Contact"
        title="Contact Patra Tour & Travel"
        description="Reach our booking desk on WhatsApp at 6370962431, email us, or find us on Google Maps in Baruna, Rajkanika, Kendrapara."
        breadcrumb="Contact"
      />
      <ContactSection />
    </>
  );
}
