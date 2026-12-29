"use client";

import Link from "next/link";
import { Box, Button, Chip, Container, Grid, Typography } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { SERVICES } from "./serviceData";

/** Internal links from a service page to the other services and /services. */
export default function ServiceRelated({ current }: { current: string }) {
  const others = SERVICES.filter((service) => service.href !== current);

  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 11 },
        bgcolor: "rgba(9,19,34,.56)",
        borderTop: "1px solid rgba(123,148,196,.09)",
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: "center", maxWidth: 760, mx: "auto", mb: 5 }}>
          <Chip
            label="MORE DIGITAL SOLUTIONS"
            size="small"
            sx={{
              mb: 2,
              color: "#B7A8FF",
              bgcolor: "rgba(132,102,255,0.10)",
              border: "1px solid rgba(151,126,255,0.3)",
              fontWeight: 800,
              letterSpacing: "0.08em",
              fontSize: 11,
              borderRadius: "8px",
            }}
          />
          <Typography
            component="h2"
            sx={{
              fontWeight: 800,
              letterSpacing: "-0.045em",
              lineHeight: 1.12,
              color: "#F5F7FF",
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
            }}
          >
            Explore our other services in Pune
          </Typography>
          <Typography
            sx={{
              mt: 2,
              color: "#AAB7CC",
              lineHeight: 1.8,
              fontSize: { xs: 15, md: 17 },
            }}
          >
            Most growing businesses combine more than one service. See how
            TechBeacon Solutions can support the rest of your digital plan.
          </Typography>
        </Box>

        <Grid container spacing={2.5}>
          {others.map((service) => (
            <Grid item xs={12} sm={6} md={3} key={service.href}>
              <Box
                sx={{
                  p: 3,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "17px",
                  border: "1px solid rgba(103,134,195,.23)",
                  bgcolor: "rgba(10,21,38,.82)",
                  transition: "all .25s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    borderColor: "rgba(151,125,255,.7)",
                  },
                }}
              >
                <Typography
                  component="h3"
                  sx={{ fontSize: 19, fontWeight: 750, color: "#F5F7FF" }}
                >
                  {service.title}
                </Typography>
                <Typography
                  sx={{
                    mt: 1.5,
                    color: "#9EADC4",
                    lineHeight: 1.8,
                    fontSize: 14,
                    flexGrow: 1,
                  }}
                >
                  {service.summary}
                </Typography>
                <Button
                  component={Link}
                  href={service.href}
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{
                    mt: 2,
                    alignSelf: "flex-start",
                    px: 0,
                    color: "#B7A8FF",
                    textTransform: "none",
                    fontWeight: 700,
                  }}
                >
                  Explore Service
                </Button>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Button
            component={Link}
            href="/services"
            sx={{ color: "#B7A8FF", textTransform: "none", fontWeight: 700 }}
            endIcon={<ArrowForwardRoundedIcon />}
          >
            View all services
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
