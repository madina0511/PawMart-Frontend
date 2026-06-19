// components/home/HeroSection.tsx
import { Box, Container, Typography, Button, Stack } from "@mui/material";
import Link from "next/link";
import PetsIcon from "@mui/icons-material/Pets";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

export default function HeroSection() {
  return (
    <Box
      sx={{
        background:
          "linear-gradient(135deg, #E3F2FD 0%, #F8F9FA 50%, #FFF3E0 100%)",
        py: { xs: 8, md: 14 },
        overflow: "hidden",
        position: "relative",
      }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 4,
          }}>
          {/* Left Content */}
          <Box sx={{ flex: 1, maxWidth: 560 }}>
            <Typography
              variant="overline"
              sx={{
                color: "#1976D2",
                fontWeight: 600,
                letterSpacing: 2,
                mb: 1,
                display: "block",
              }}>
              🐾 Korea's #1 Pet Shop
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                color: "#1A1A2E",
                lineHeight: 1.2,
                mb: 2,
              }}>
              Everything Your
              <Box component="span" sx={{ color: "#1976D2" }}>
                {" "}
                Pet{" "}
              </Box>
              Needs
            </Typography>
            <Typography
              variant="h6"
              sx={{ color: "#666", fontWeight: 400, mb: 4, lineHeight: 1.7 }}>
              Discover premium pet food, accessories, toys, and find your
              perfect furry companion — all in one place.
            </Typography>
            <Stack direction="row" sx={{ gap: 2, flexWrap: "wrap" }}>
              <Button
                component={Link}
                href="/products"
                variant="contained"
                size="large"
                startIcon={<ShoppingBagIcon />}
                sx={{
                  borderRadius: 3,
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  fontSize: 16,
                  fontWeight: 600,
                  boxShadow: "0 4px 20px rgba(25,118,210,0.3)",
                }}>
                Shop Now
              </Button>
              <Button
                component={Link}
                href="/pets"
                variant="outlined"
                size="large"
                startIcon={<PetsIcon />}
                sx={{
                  borderRadius: 3,
                  px: 4,
                  py: 1.5,
                  textTransform: "none",
                  fontSize: 16,
                  fontWeight: 600,
                  borderWidth: 2,
                  "&:hover": { borderWidth: 2 },
                }}>
                Find a Pet
              </Button>
            </Stack>

            {/* Stats */}
            <Stack direction="row" sx={{ gap: 4, mt: 5 }}>
              {[
                { value: "500+", label: "Products" },
                { value: "50+", label: "Pet Breeds" },
                { value: "10K+", label: "Happy Customers" },
              ].map((stat) => (
                <Box key={stat.label}>
                  <Typography
                    variant="h5"
                    sx={{ fontWeight: 800, color: "#1976D2" }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#888" }}>
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>

          {/* Right — Illustration */}
          <Box
            sx={{
              flex: 1,
              display: { xs: "none", md: "flex" },
              justifyContent: "center",
              alignItems: "center",
              fontSize: "180px",
              userSelect: "none",
            }}>
            🐶
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
