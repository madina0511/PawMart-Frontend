import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  Skeleton,
} from "@mui/material";
import { useQuery } from "@apollo/client/react";
import Link from "next/link";
import { GET_PETS } from "@/libs/queries/pet.queries";
import { IPet, IPetsData, PetStatus } from "@/libs/types/pet.types";

const speciesEmoji: Record<string, string> = {
  DOG: "🐕",
  CAT: "🐈",
  BIRD: "🐦",
  FISH: "🐠",
  RABBIT: "🐇",
  OTHER: "🐾",
};

export default function FeaturedPets() {
  const { data, loading } = useQuery<IPetsData>(GET_PETS);
  const pets =
    data?.pets?.filter((p) => p.status === PetStatus.AVAILABLE).slice(0, 4) ??
    [];

  return (
    <Box sx={{ py: 8, backgroundColor: "#F8F9FA" }}>
      <Container maxWidth="lg">
        {/* Title */}
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography
            variant="overline"
            sx={{ color: "#1976D2", fontWeight: 600, letterSpacing: 2 }}>
            Find Your Friend
          </Typography>
          <Typography
            variant="h4"
            sx={{ fontWeight: 800, color: "#1A1A2E", mt: 1 }}>
            Pets For Adoption
          </Typography>
        </Box>

        {/* Cards */}
        <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Box key={i} sx={{ flex: "1 1 220px" }}>
                <Skeleton
                  variant="rectangular"
                  height={220}
                  sx={{ borderRadius: 3 }}
                />
                <Skeleton width="60%" sx={{ mt: 1 }} />
                <Skeleton width="40%" />
              </Box>
            ))
          ) : pets.length > 0 ? (
            pets.map((pet: IPet) => (
              <Card
                key={pet._id}
                component={Link}
                href={`/pets/${pet._id}`}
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
                {pet.images?.[0] ? (
                  <CardMedia
                    component="img"
                    height="220"
                    image={pet.images[0]}
                    alt={pet.name}
                    sx={{ objectFit: "cover" }}
                  />
                ) : (
                  <Box
                    sx={{
                      height: 220,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: "#E3F2FD",
                      fontSize: 80,
                    }}>
                    {speciesEmoji[pet.species] ?? "🐾"}
                  </Box>
                )}
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 1,
                    }}>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 700, color: "#1A1A2E" }}>
                      {pet.name}
                    </Typography>
                    <Chip
                      label={pet.species}
                      size="small"
                      sx={{
                        backgroundColor: "#E3F2FD",
                        color: "#1976D2",
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                  {pet.breed && (
                    <Typography variant="body2" sx={{ color: "#888", mb: 0.5 }}>
                      {pet.breed}
                    </Typography>
                  )}
                  {pet.age && (
                    <Typography variant="body2" sx={{ color: "#888", mb: 1 }}>
                      {pet.age} years old
                    </Typography>
                  )}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 800, color: "#1976D2" }}>
                      ₩{pet.price?.toLocaleString()}
                    </Typography>
                    {pet.vaccinated && (
                      <Chip
                        label="✅ Vaccinated"
                        size="small"
                        sx={{ backgroundColor: "#E8F5E9", color: "#2E7D32" }}
                      />
                    )}
                  </Box>
                </CardContent>
              </Card>
            ))
          ) : (
            <Box sx={{ textAlign: "center", width: "100%", py: 4 }}>
              <Typography sx={{ fontSize: 48 }}>🐾</Typography>
              <Typography sx={{ color: "#888", mt: 1 }}>
                No pets available right now
              </Typography>
            </Box>
          )}
        </Box>

        {/* View All */}
        <Box sx={{ textAlign: "center", mt: 5 }}>
          <Button
            component={Link}
            href="/pets"
            variant="outlined"
            size="large"
            sx={{
              borderRadius: 3,
              px: 5,
              textTransform: "none",
              fontWeight: 600,
              borderWidth: 2,
            }}>
            View All Pets
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
