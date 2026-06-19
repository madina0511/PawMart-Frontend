import Link from "next/link";
import { Box, Container, Typography, Divider } from "@mui/material";
import PetsIcon from "@mui/icons-material/Pets";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#1A1A2E",
        color: "#fff",
        mt: "auto",
        pt: 6,
        pb: 3,
      }}>
      <Container maxWidth="lg">
        <Box sx={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {/* Logo & Description */}
          <Box sx={{ flex: 2, minWidth: 200 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <PetsIcon sx={{ color: "#1976D2", fontSize: 28 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, color: "#fff" }}>
                PawMart
              </Typography>
            </Box>
            <Typography
              variant="body2"
              sx={{ color: "#9E9E9E", lineHeight: 1.8 }}>
              Your one-stop online pet shop in Korea. <br />
              Quality products for your beloved pets.
            </Typography>
          </Box>

          {/* Shop */}
          <Box sx={{ flex: 1, minWidth: 120 }}>
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, mb: 2, color: "#fff" }}>
              Shop
            </Typography>
            {[
              { label: "Products", href: "/products" },
              { label: "Pets", href: "/pets" },
              { label: "Reviews", href: "/reviews" },
            ].map((link) => (
              <Box key={link.href} sx={{ mb: 1 }}>
                <Link href={link.href} style={{ textDecoration: "none" }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#9E9E9E",
                      "&:hover": { color: "#1976D2" },
                      transition: "color 0.2s",
                    }}>
                    {link.label}
                  </Typography>
                </Link>
              </Box>
            ))}
          </Box>

          {/* Account */}
          <Box sx={{ flex: 1, minWidth: 120 }}>
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, mb: 2, color: "#fff" }}>
              Account
            </Typography>
            {[
              { label: "My Page", href: "/mypage" },
              { label: "My Orders", href: "/orders" },
              { label: "Cart", href: "/cart" },
            ].map((link) => (
              <Box key={link.href} sx={{ mb: 1 }}>
                <Link href={link.href} style={{ textDecoration: "none" }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#9E9E9E",
                      "&:hover": { color: "#1976D2" },
                      transition: "color 0.2s",
                    }}>
                    {link.label}
                  </Typography>
                </Link>
              </Box>
            ))}
          </Box>

          {/* Support */}
          <Box sx={{ flex: 1, minWidth: 120 }}>
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 600, mb: 2, color: "#fff" }}>
              Support
            </Typography>
            {[
              { label: "AI Chat", href: "/ai-chat" },
              { label: "Contact Us", href: "/ai-chat#contact" },
            ].map((link) => (
              // ✅
              <Box key={link.href} sx={{ mb: 1 }}>
                <Link href={link.href} style={{ textDecoration: "none" }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#9E9E9E",
                      "&:hover": { color: "#1976D2" },
                      transition: "color 0.2s",
                    }}>
                    {link.label}
                  </Typography>
                </Link>
              </Box>
            ))}
          </Box>
        </Box>

        <Divider sx={{ borderColor: "#2C2C3E", my: 3 }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}>
          <Typography variant="body2" sx={{ color: "#9E9E9E" }}>
            © {new Date().getFullYear()} PawMart. All rights reserved.
          </Typography>
          <Typography variant="body2" sx={{ color: "#9E9E9E" }}>
            Made with 🐾 in Korea
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
