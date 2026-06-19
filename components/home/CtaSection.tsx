import { Box, Container, Typography, Button, Stack } from "@mui/material";
import Link from "next/link";
import PetsIcon from "@mui/icons-material/Pets";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

export default function CtaSection() {
  return (
    <Box
      sx={{
        py: 10,
        backgroundColor: "#1A1A2E",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
      {/* Background decorations */}
      <Box
        sx={{
          position: "absolute",
          top: 20,
          left: 40,
          fontSize: 60,
          opacity: 0.05,
        }}>
        🐕
      </Box>
      <Box
        sx={{
          position: "absolute",
          bottom: 20,
          right: 40,
          fontSize: 60,
          opacity: 0.05,
        }}>
        🐈
      </Box>

      <Container maxWidth="md">
        <Typography sx={{ fontSize: 56, mb: 2 }}>🐾</Typography>
        <Typography variant="h3" sx={{ fontWeight: 800, color: "#fff", mb: 2 }}>
          Ready to Spoil Your Pet?
        </Typography>
        <Typography
          variant="h6"
          sx={{ color: "#9E9E9E", fontWeight: 400, mb: 5, lineHeight: 1.7 }}>
          Join thousands of happy pet owners in Korea. <br />
          Find everything your furry friend needs at PawMart.
        </Typography>
        <Stack
          direction="row"
          sx={{ gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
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
            }}>
            Shop Products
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
              borderColor: "#fff",
              color: "#fff",
              borderWidth: 2,
              "&:hover": {
                borderColor: "#1976D2",
                color: "#1976D2",
                borderWidth: 2,
              },
            }}>
            Find a Pet
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
