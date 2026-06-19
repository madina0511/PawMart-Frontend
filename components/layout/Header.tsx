import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  Container,
  Avatar,
  Menu,
  MenuItem,
  Divider,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PetsIcon from "@mui/icons-material/Pets";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

import FavoriteIcon from "@mui/icons-material/Favorite";
import { useReactiveVar } from "@apollo/client/react";
import { userVar, cartCountVar, clearAuth } from "@/apollo/store";

const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Pets", href: "/pets" },
  { label: "Reviews", href: "/reviews" },
];

export default function Header() {
  const router = useRouter();
  const user = useReactiveVar(userVar);
  const cartCount = useReactiveVar(cartCountVar);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };

  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    clearAuth();
    handleMenuClose();
    router.push("/");
  };

  return (
    <AppBar
      position="sticky"
      elevation={1}
      sx={{ backgroundColor: "#fff", color: "#1A1A2E" }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: "none", color: "inherit" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <PetsIcon sx={{ color: "#1976D2", fontSize: 32 }} />
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "#1976D2",
                  letterSpacing: "-0.5px",
                }}>
                PawMart
              </Typography>
            </Box>
          </Link>

          {/* Nav Links */}
          <Box sx={{ display: "flex", gap: 1 }}>
            {navLinks.map((link) => (
              <Button
                key={link.href}
                component={Link}
                href={link.href}
                sx={{
                  color: router.pathname.startsWith(link.href)
                    ? "#1976D2"
                    : "#1A1A2E",
                  fontWeight: router.pathname.startsWith(link.href) ? 600 : 400,
                  textTransform: "none",
                  fontSize: "15px",
                  "&:hover": {
                    color: "#1976D2",
                    backgroundColor: "transparent",
                  },
                }}>
                {link.label}
              </Button>
            ))}
          </Box>

          {/* Right Side */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {/* AI Chat */}
            <IconButton
              component={Link}
              href="/mypage/wishlist"
              sx={{ color: "#E53935" }}>
              <Badge badgeContent={0} color="error">
                <FavoriteIcon />
              </Badge>
            </IconButton>

            {/* Cart */}
            <IconButton component={Link} href="/cart" sx={{ color: "#1A1A2E" }}>
              <Badge badgeContent={cartCount} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>

            {/* User */}
            {user ? (
              <>
                <IconButton onClick={handleMenuOpen}>
                  <Avatar
                    src={user.avatar}
                    sx={{ width: 34, height: 34, bgcolor: "#1976D2" }}>
                    {user.name?.[0]?.toUpperCase()}
                  </Avatar>
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  transformOrigin={{ horizontal: "right", vertical: "top" }}
                  anchorOrigin={{ horizontal: "right", vertical: "bottom" }}>
                  <MenuItem disabled>
                    <Typography variant="body2" color="text.secondary">
                      {user.email}
                    </Typography>
                  </MenuItem>
                  <Divider />
                  <MenuItem
                    onClick={() => {
                      handleMenuClose();
                      router.push("/mypage");
                    }}>
                    My Page
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      handleMenuClose();
                      router.push("/orders");
                    }}>
                    My Orders
                  </MenuItem>
                  {user.role === "admin" && (
                    <MenuItem
                      onClick={() => {
                        handleMenuClose();
                        router.push("/admin");
                      }}>
                      Admin Panel
                    </MenuItem>
                  )}
                  <Divider />
                  <MenuItem onClick={handleLogout} sx={{ color: "error.main" }}>
                    Logout
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <Button
                component={Link}
                href="/auth/login"
                variant="contained"
                size="small"
                sx={{ textTransform: "none", borderRadius: 2, px: 2 }}>
                Login
              </Button>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
