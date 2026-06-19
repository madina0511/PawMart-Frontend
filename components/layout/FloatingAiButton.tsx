import { useState } from "react";
import { Box, Fab, Tooltip, Badge } from "@mui/material";
import { useRouter } from "next/router";
import SmartToyIcon from "@mui/icons-material/SmartToy";

export default function FloatingAiButton() {
  const router = useRouter();
  const [pulse, setPulse] = useState(true);

  // ai-chat sahifasida ko'rsatmaymiz
  if (router.pathname === "/ai-chat") return null;

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: 32,
        right: 32,
        zIndex: 9999,
      }}>
      {/* Pulse animation */}
      {pulse && (
        <Box
          sx={{
            position: "absolute",
            inset: -4,
            borderRadius: "50%",
            backgroundColor: "#1976D2",
            opacity: 0.3,
            animation: "pulse 1.5s ease-in-out infinite",
            "@keyframes pulse": {
              "0%": { transform: "scale(1)", opacity: 0.3 },
              "50%": { transform: "scale(1.3)", opacity: 0.1 },
              "100%": { transform: "scale(1)", opacity: 0.3 },
            },
          }}
        />
      )}

      <Tooltip title="Chat with AI 🐾" placement="left">
        <Fab
          onClick={() => {
            setPulse(false);
            router.push("/ai-chat");
          }}
          sx={{
            width: 64,
            height: 64,
            backgroundColor: "#1976D2",
            "&:hover": {
              backgroundColor: "#1565C0",
              transform: "scale(1.1)",
            },
            transition: "transform 0.2s",
            boxShadow: "0 4px 20px rgba(25,118,210,0.4)",
          }}>
          <Box sx={{ fontSize: 32 }}>🐶</Box>
        </Fab>
      </Tooltip>
    </Box>
  );
}
