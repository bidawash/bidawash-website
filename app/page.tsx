import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import VisitUs from "./components/VisitUs";
import SiteFooter from "./components/SiteFooter";
import { BRANCH, HOURS, SOCIALS } from "./lib/business";

/** Helps Google show the branch, hours, and map link in local results. */
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoWash",
  name: "BidaWash",
  description:
    "Touchless automated car wash in Greenhills, San Juan City. A full wash in about 10 minutes.",
  address: {
    "@type": "PostalAddress",
    streetAddress: BRANCH.name,
    addressLocality: "San Juan City",
    addressRegion: "Metro Manila",
    addressCountry: "PH",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: `${String(HOURS.opensHour).padStart(2, "0")}:00`,
    closes: `${String(HOURS.closesHour).padStart(2, "0")}:00`,
  },
  hasMap: BRANCH.mapsUrl,
  sameAs: [SOCIALS.instagram, SOCIALS.facebook, SOCIALS.tiktok],
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-ink font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <Pricing />
        <VisitUs />
      </main>
      <SiteFooter variant="dark" />
    </div>
  );
}
