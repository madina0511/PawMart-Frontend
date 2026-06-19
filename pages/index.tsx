import AiChatPromo from "@/components/home/AiChatPromo";
import BannerSection from "@/components/home/BannerSection";
import CtaSection from "@/components/home/CtaSection";
import FeaturedPets from "@/components/home/FeaturedPets";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import HeroSection from "@/components/home/HeroSection";
import { Box } from "@mui/material";

export default function HomePage() {
  return (
    <Box>
      <HeroSection />
      <BannerSection />
      <FeaturedProducts />
      <FeaturedPets />
      <AiChatPromo />
      <CtaSection />
    </Box>
  );
}
