import HeroSection from "@/components/home/hero-section";
import PropertySearch from "@/components/home/property-search";
import FeaturedProjects from "@/components/home/featured-projects";
import FeaturedProperties from "@/components/home/featured-properties";
import PropertyCategories from "@/components/home/property-categories";
import VerifiedProfessionals from "@/components/home/verified-professionals";
import WhyChooseRNI from "@/components/home/why-choose-rni";
import PlatformStats from "@/components/home/platform-stats";
import HowItWorks from "@/components/home/how-it-works";
import LatestBlogs from "@/components/home/latest-blogs";
import Testimonials from "@/components/home/testimonials";
import VerifiedPartnerCTA from "@/components/home/verified-partner-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PropertySearch />
      <FeaturedProjects />
      <FeaturedProperties />
      <PropertyCategories />
      <VerifiedProfessionals />
      <WhyChooseRNI />
      <PlatformStats />
      <HowItWorks />
      <LatestBlogs />
      <Testimonials />
      <VerifiedPartnerCTA />
    </>
  );
}