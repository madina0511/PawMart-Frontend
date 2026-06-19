import { Box } from "@mui/material";
import Header from "./Header";
import Footer from "./Footer";
import FloatingAiButton from "./FloatingAiButton";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <Box component="main" sx={{ flex: 1 }}>
        {children}
      </Box>
      <Footer />
      <FloatingAiButton />
    </Box>
  );
}
