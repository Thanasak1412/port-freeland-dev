import { HeroSection } from "@/components/home/HeroSection"
import { TechStackSection } from "@/components/home/TechStackSection"
import { ServicesSection } from "@/components/home/ServicesSection"
import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection"
import { AboutPreviewSection } from "@/components/home/AboutPreviewSection"
import { ContactCTASection } from "@/components/home/ContactCTASection"

export default function Home() {
  return (
    <>
      <HeroSection />
      <TechStackSection />
      <ServicesSection />
      <FeaturedProjectsSection />
      <AboutPreviewSection />
      <ContactCTASection />
    </>
  )
}
