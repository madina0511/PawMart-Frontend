import { Box, Container, Typography, Button } from "@mui/material";
import Link from "next/link";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import PetsIcon from "@mui/icons-material/Pets";

export default function AiChatPromo() {
  return (
    <Box
      sx={{
        py: 10,
        background: "linear-gradient(135deg, #1976D2 0%, #1565C0 100%)",
        position: "relative",
        overflow: "hidden",
      }}>
      {/* Background decoration */}
      <Box
        sx={{
          position: "absolute",
          top: -50,
          right: -50,
          fontSize: 200,
          opacity: 0.05,
          userSelect: "none",
        }}>
        🐾
      </Box>

      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 4,
            flexWrap: "wrap",
          }}>
          {/* Left */}
          <Box sx={{ flex: 1, minWidth: 280 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <SmartToyIcon sx={{ color: "#90CAF9", fontSize: 32 }} />
              <Typography
                variant="overline"
                sx={{ color: "#90CAF9", fontWeight: 600, letterSpacing: 2 }}>
                AI Assistant
              </Typography>
            </Box>
            <Typography
              variant="h3"
              sx={{ fontWeight: 800, color: "#fff", lineHeight: 1.2, mb: 2 }}>
              Meet Your Pet
              <Box component="span" sx={{ color: "#FFB800" }}>
                {" "}
                Expert{" "}
              </Box>
              AI
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "#BBDEFB",
                fontWeight: 400,
                lineHeight: 1.7,
                mb: 4,
              }}>
              Ask anything about pet care, get product recommendations, find
              your perfect pet companion — all powered by AI.
            </Typography>
            <Button
              component={Link}
              href="/ai-chat"
              variant="contained"
              size="large"
              startIcon={<SmartToyIcon />}
              sx={{
                backgroundColor: "#FFB800",
                color: "#1A1A2E",
                borderRadius: 3,
                px: 4,
                py: 1.5,
                textTransform: "none",
                fontSize: 16,
                fontWeight: 700,
                "&:hover": { backgroundColor: "#FFA000" },
                boxShadow: "0 4px 20px rgba(255,184,0,0.4)",
              }}>
              Chat with AI
            </Button>
          </Box>

          {/* Right */}
          <Box
            sx={{
              flex: 1,
              minWidth: 280,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}>
            {[
              {
                icon: "🐶",
                text: "Which dog breed is best for small apartments?",
              },
              { icon: "🍖", text: "Recommend food for my 3-year-old cat" },
              { icon: "💊", text: "My pet seems sick, what should I do?" },
            ].map((item) => (
              <Box
                key={item.text}
                sx={{
                  backgroundColor: "rgba(255,255,255,0.1)",
                  borderRadius: 3,
                  p: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}>
                <Typography sx={{ fontSize: 28 }}>{item.icon}</Typography>
                <Typography
                  variant="body1"
                  sx={{ color: "#fff", fontStyle: "italic" }}>
                  "{item.text}"
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
