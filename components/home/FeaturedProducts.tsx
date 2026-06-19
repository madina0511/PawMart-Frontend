import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  Skeleton,
} from "@mui/material";
import { useQuery } from "@apollo/client/react";
import Link from "next/link";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import StarIcon from "@mui/icons-material/Star";
import { GET_PRODUCTS } from "@/libs/queries/product.queries";
import { IProduct, IProductsData } from "@/libs/types/product.types";

export default function FeaturedProducts() {
  const { data, loading } = useQuery<IProductsData>(GET_PRODUCTS);
  const products = data?.products?.slice(0, 4) ?? [];

  return (
    <Box sx={{ py: 8, backgroundColor: "#fff" }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography
            variant="overline"
            sx={{ color: "#1976D2", fontWeight: 600, letterSpacing: 2 }}>
            Top Picks
          </Typography>
          <Typography
            variant="h4"
            sx={{ fontWeight: 800, color: "#1A1A2E", mt: 1 }}>
            Featured Products
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Box key={i} sx={{ flex: "1 1 220px" }}>
                <Skeleton
                  variant="rectangular"
                  height={200}
                  sx={{ borderRadius: 3 }}
                />
                <Skeleton width="60%" sx={{ mt: 1 }} />
                <Skeleton width="40%" />
              </Box>
            ))
          ) : products.length > 0 ? (
            products.map((product: IProduct) => (
              <Card
                key={product._id}
                component={Link}
                href={`/products/${product._id}`}
                sx={{
                  flex: "1 1 220px",
                  borderRadius: 3,
                  boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                  textDecoration: "none",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                  },
                }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={product.images?.[0] ?? "/placeholder.png"}
                  alt={product.name}
                  sx={{ objectFit: "cover" }}
                />
                <CardContent>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#888",
                      mb: 0.5,
                      textTransform: "capitalize",
                    }}>
                    {product.category}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: "#1A1A2E", mb: 1 }}>
                    {product.name}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 0.5,
                      mb: 1,
                    }}>
                    <StarIcon sx={{ color: "#FFB800", fontSize: 16 }} />
                    <Typography variant="body2" sx={{ color: "#666" }}>
                      {product.rating?.toFixed(1)} ({product.reviewCount})
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 800, color: "#1976D2" }}>
                      ₩{product.price?.toLocaleString()}
                    </Typography>
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<ShoppingCartIcon />}
                      onClick={(e) => e.preventDefault()}
                      sx={{ borderRadius: 2, textTransform: "none" }}>
                      Add
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            ))
          ) : (
            <Box sx={{ textAlign: "center", width: "100%", py: 4 }}>
              <Typography sx={{ color: "#888" }}>No products found</Typography>
            </Box>
          )}
        </Box>

        <Box sx={{ textAlign: "center", mt: 5 }}>
          <Button
            component={Link}
            href="/products"
            variant="outlined"
            size="large"
            sx={{
              borderRadius: 3,
              px: 5,
              textTransform: "none",
              fontWeight: 600,
              borderWidth: 2,
            }}>
            View All Products
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
