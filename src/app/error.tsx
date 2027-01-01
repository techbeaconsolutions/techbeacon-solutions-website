"use client";

import Link from "next/link";
import { Box, Button, Container, Stack, Typography } from "@mui/material";

/** Friendly fallback if something unexpected fails while a page renders. */
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        pt: { xs: 14, md: 16 },
        pb: { xs: 10, md: 12 },
        background:
          "radial-gradient(circle at 50% 0%, rgba(99,91,219,0.22), transparent 60%), #080B16",
        color: "#E5E9F5",
      }}
    >
      <Container maxWidth="sm" sx={{ textAlign: "center" }}>
        <Typography
          component="h1"
          sx={{ fontSize: { xs: "1.9rem", md: "2.6rem" }, fontWeight: 800, color: "#fff" }}
        >
          Something went wrong
        </Typography>
        <Typography
          sx={{ mt: 2, color: "#AEB8D0", fontSize: "1.05rem", lineHeight: 1.8 }}
        >
          Sorry, this page couldn&rsquo;t load properly. Please try again, or
          go back to the home page.
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          justifyContent="center"
          sx={{ mt: 4 }}
        >
          <Button
            onClick={() => reset()}
            variant="contained"
            sx={{
              px: 4,
              py: 1.3,
              borderRadius: "50px",
              fontWeight: 700,
              textTransform: "none",
              background: "linear-gradient(100deg, #635BDB, #347DE0)",
            }}
          >
            Try again
          </Button>
          <Button
            component={Link}
            href="/"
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
            Back to Home
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
