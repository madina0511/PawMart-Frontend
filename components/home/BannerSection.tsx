// components/home/BannerSection.tsx
import { Box, Container, Typography } from "@mui/material";

const banners = [
  {
    emoji: "🐕",
    title: "Premium Dog Food",
    desc: "Healthy & delicious meals for your dog",
    bg: "linear-gradient(135deg, #E3F2FD, #BBDEFB)",
    color: "#1565C0",
  },
  {
    emoji: "🐈",
    title: "Cat Accessories",
    desc: "Everything your cat loves",
    bg: "linear-gradient(135deg, #F3E5F5, #E1BEE7)",
    color: "#6A1B9A",
  },
  {
    emoji: "🐠",
    title: "Aquarium & Fish",
    desc: "Beautiful fish & aquarium supplies",
    bg: "linear-gradient(135deg, #E0F7FA, #B2EBF2)",
    color: "#00695C",
  },
];

export default function BannerSection() {
  return (
    <Box sx={{ py: 6, backgroundColor: "#F8F9FA" }}>
      <Container maxWidth="lg">
        <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
          {banners.map((banner) => (
            <Box
              key={banner.title}
              sx={{
                flex: "1 1 280px",
                background: banner.bg,
                borderRadius: 4,
                p: 4,
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
                },
              }}>
              <Typography sx={{ fontSize: 48, mb: 1 }}>
                {banner.emoji}
              </Typography>
              <Typography
                variant="h6"
                sx={{ fontWeight: 700, color: banner.color, mb: 0.5 }}>
                {banner.title}
              </Typography>
              <Typography variant="body2" sx={{ color: "#666" }}>
                {banner.desc}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
