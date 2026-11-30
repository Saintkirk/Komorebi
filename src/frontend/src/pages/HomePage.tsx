import { CollectionGrid } from "@/components/CollectionGrid";
import { FaqSection } from "@/components/FaqSection";
import { FinalCta } from "@/components/FinalCta";
import { GiftBoxes } from "@/components/GiftBoxes";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { ReservationForm } from "@/components/ReservationForm";
import { ValueProps } from "@/components/ValueProps";

export default function HomePage() {
  return (
    <div data-ocid="home.page">
      <Hero />
      <ValueProps />
      <CollectionGrid />
      <GiftBoxes />
      <HowItWorks />
      <ReservationForm />
      <FaqSection />
      <FinalCta />
    </div>
  );
}
