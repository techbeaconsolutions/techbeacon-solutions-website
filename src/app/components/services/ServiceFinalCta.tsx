"use client";

import Link from "next/link";
import { Box, Button, Chip, Container, Grid, Stack, Typography } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { gradient, whatsappLink } from "./serviceTheme";

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel: string;
  whatsappMessage: string;
  primaryHref?: string;
};

/** Shared closing CTA (contact + WhatsApp) used by every service page. */
export default function ServiceFinalCta({
  eyebrow,
  title,
  description,
  primaryLabel,
  whatsappMessage,
  primaryHref = "/contact",
}: Props) {
  return (
    <Box id="contact" component="section" sx={{ py: { xs: 7, md: 11 } }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            p: { xs: 3, sm: 5, md: 7 },
            borderRadius: { xs: "22px", md: "30px" },
            border: "1px solid rgba(153,132,255,.34)",
            background:
              "radial-gradient(ellipse at 90% 0%,rgba(106,83,255,.29),transparent 42%),linear-gradient(120deg,#101F38,#0A1222)",
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Chip
                label={eyebrow}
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
                  lineHeight: 1.12,
                  letterSpacing: "-0.045em",
                  color: "#F5F7FF",
                  fontSize: { xs: "2.1rem", sm: "2.8rem", md: "3.4rem" },
                }}
              >
                {title}
              </Typography>
              <Typography sx={{ mt: 2, color: "#B2C0D6", lineHeight: 1.8 }}>
                {description}
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{ mt: 3.5 }}
              >
                <Button
                  component={Link}
                  href={primaryHref}
                  variant="contained"
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{
                    px: 2.6,
                    py: 1.45,
                    borderRadius: "11px",
                    color: "#fff",
                    fontWeight: 750,
                    textTransform: "none",
                    background: gradient,
                  }}
                >
                  {primaryLabel}
                </Button>
                <Button
                  component={Link}
                  href={whatsappLink(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<WhatsAppIcon />}
                  variant="outlined"
                  sx={{
                    px: 2.4,
                    py: 1.4,
                    borderRadius: "11px",
                    color: "#E5ECFA",
                    borderColor: "rgba(111,218,177,.6)",
                    textTransform: "none",
                    "& .MuiButton-startIcon": { color: "#52D69A" },
                  }}
                >
                  Chat on WhatsApp
                </Button>
              </Stack>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box
                sx={{
                  display: "grid",
                  placeItems: "center",
                  width: { xs: 95, md: 150 },
                  height: { xs: 95, md: 150 },
                  borderRadius: "35px",
                  border: "1px solid rgba(172,153,255,.4)",
                  bgcolor: "rgba(126,105,255,.12)",
                  mx: { xs: 0, md: "auto" },
                }}
              >
                <RocketLaunchRoundedIcon
                  sx={{ fontSize: { xs: 45, md: 65 }, color: "#B7A5FF" }}
                />
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
