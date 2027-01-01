import type { Metadata } from "next";
import { Box, Container, Stack, Typography } from "@mui/material";
import LinkButton from "./components/common/LinkButton";

export const metadata: Metadata = {
  title: "Page Not Found | TechBeacon Solutions",
  description: "The page you are looking for could not be found.",
  robots: { index: false, follow: true },
};

const links = [
  { label: "Website Development", href: "/website-development" },
  { label: "Custom Software", href: "/software-development" },
  { label: "SEO Services", href: "/seo-services" },
  { label: "Digital Marketing", href: "/digital-marketing" },
  { label: "AI & WhatsApp Automation", href: "/ai-automation" },
  { label: "Blog", href: "/blog" },
];

export default function NotFound() {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        // top padding clears the fixed site header
        pt: { xs: 14, md: 16 },
        pb: { xs: 10, md: 12 },
        background:
          "radial-gradient(circle at 50% 0%, rgba(99,91,219,0.22), transparent 60%), #080B16",
        color: "#E5E9F5",
      }}
    >
      <Container maxWidth="md" sx={{ textAlign: "center" }}>
        <Typography
          sx={{
            fontSize: { xs: "5rem", md: "7.5rem" },
            fontWeight: 800,
            lineHeight: 1,
            background: "linear-gradient(100deg, #9E91FF 10%, #5EB8FF 90%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            WebkitTextFillColor: "transparent",
          }}
          aria-hidden="true"
        >
          404
        </Typography>

        <Typography
          component="h1"
          sx={{
            mt: 2,
            fontSize: { xs: "1.9rem", md: "2.6rem" },
            fontWeight: 800,
            color: "#fff",
          }}
        >
          Page not found
        </Typography>

        <Typography
          sx={{ mt: 2, color: "#AEB8D0", fontSize: "1.05rem", lineHeight: 1.8 }}
        >
          Sorry, we couldn&rsquo;t find the page you were looking for. It may
          have moved or the link may be incorrect. Try one of these instead.
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="center"
          sx={{ mt: 4 }}
        >
          <LinkButton
            href="/"
            variant="contained"
            sx={{
              px: 4,
              py: 1.3,
              borderRadius: "50px",
              fontWeight: 700,
              textTransform: "none",
              color: "#fff",
              background: "linear-gradient(100deg, #635BDB, #347DE0)",
            }}
          >
            Back to Home
          </LinkButton>
          <LinkButton
            href="/contact"
            variant="outlined"
            sx={{
              px: 4,
              py: 1.3,
              borderRadius: "50px",
              fontWeight: 700,
              textTransform: "none",
              color: "#C4B5FD",
              borderColor: "rgba(167,139,250,0.5)",
            }}
          >
            Contact Us
          </LinkButton>
        </Stack>

        <Stack
          direction="row"
          useFlexGap
          flexWrap="wrap"
          justifyContent="center"
          sx={{ mt: 5, gap: 1.5 }}
        >
          {links.map((link) => (
            <LinkButton
              key={link.href}
              href={link.href}
              sx={{
                textTransform: "none",
                color: "#AEB8D0",
                border: "1px solid rgba(174,184,208,0.25)",
                borderRadius: "50px",
                px: 2,
                minHeight: 44,
                "&:hover": { color: "#fff", borderColor: "#9E91FF" },
              }}
            >
              {link.label}
            </LinkButton>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}
