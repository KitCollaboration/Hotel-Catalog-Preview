import { Variants } from "framer-motion";
import HeroSection from "../components/hero-section";
import AboutSection from "../components/about-section";
import RoomSection from "../components/room-section";
import FacilitiesSection from "../components/facilityies-section";
import CtaSection from "../components/cta-section";
import FooterSection from "../components/footer-section";
import ContactModalWrapper from "../components/contact-modal-wrapper";

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

export default function HotelLandingPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Hero Section */}

      <HeroSection fadeUp={fadeUp} />

      {/* About Section */}
      <AboutSection />

      {/* Rooms */}
      <RoomSection fadeUp={fadeUp} />
      {/* Facilities */}
      <FacilitiesSection />
      {/* CTA */}
      <CtaSection />

      {/* Footer */}
      <FooterSection />

      <ContactModalWrapper />
    </div>
  );
}
