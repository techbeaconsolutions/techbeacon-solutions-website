"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Box,
  Button,
  Chip,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import type { BlogPost } from "../../lib/blogs";

type Props = {
  blog: BlogPost;
  related: BlogPost[];
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogPostClient({ blog, related }: Props) {
  return (
    <Box
      component="main"
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 50% 0%, rgba(49,46,129,0.3), transparent 40%), #080814",
        color: "#fff",
        py: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="md">
        <Button
          component={Link}
          href="/blog"
          startIcon={<ArrowBackIcon />}
          sx={{
            px: 0,
            mb: 4,
            color: "#A78BFA",
            fontWeight: 700,
            textTransform: "none",
            "&:hover": { backgroundColor: "transparent", color: "#C4B5FD" },
          }}
        >
          All articles
        </Button>

        <Box component="article">
          <Box component="header" sx={{ mb: 5 }}>
            <Chip
              label={blog.category}
              size="small"
              sx={{
                mb: 2.5,
                color: "#C4B5FD",
                backgroundColor: "rgba(167,139,250,0.12)",
              }}
            />

            <Typography
              component="h1"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2rem", md: "3.2rem" },
                lineHeight: 1.15,
                letterSpacing: "-0.5px",
                mb: 2.5,
              }}
            >
              {blog.title}
            </Typography>

            <Typography
              sx={{
                color: "#94A3B8",
                fontSize: { xs: "1rem", md: "1.15rem" },
                lineHeight: 1.8,
                mb: 3,
              }}
            >
              {blog.description}
            </Typography>

            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
              flexWrap="wrap"
              useFlexGap
              sx={{ color: "#94A3B8", fontSize: "0.85rem" }}
            >
              <span>{blog.author}</span>
              <span aria-hidden>·</span>
              <time dateTime={blog.publishedAt}>
                {formatDate(blog.publishedAt)}
              </time>
              <span aria-hidden>·</span>
              <Stack direction="row" spacing={0.5} alignItems="center">
                <AccessTimeIcon sx={{ color: "#A78BFA", fontSize: 16 }} />
                <span>{blog.readTime}</span>
              </Stack>
            </Stack>
          </Box>

          <Box
            sx={{
              position: "relative",
              width: "100%",
              aspectRatio: "16 / 9",
              overflow: "hidden",
              borderRadius: 3,
              border: "1px solid rgba(148,163,184,0.16)",
              mb: 6,
            }}
          >
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 900px"
              style={{ objectFit: "cover" }}
            />
          </Box>

          {blog.content.map((section, index) => (
            <Box component="section" key={index} sx={{ mb: 5 }}>
              {section.heading && (
                <Typography
                  component="h2"
                  sx={{
                    fontWeight: 700,
                    fontSize: { xs: "1.5rem", md: "1.9rem" },
                    lineHeight: 1.3,
                    mb: 2,
                  }}
                >
                  {section.heading}
                </Typography>
              )}

              {section.paragraphs?.map((paragraph, i) => (
                <Typography
                  key={i}
                  sx={{
                    color: "#CBD5E1",
                    fontSize: "1.05rem",
                    lineHeight: 1.9,
                    mb: 2,
                  }}
                >
                  {paragraph}
                </Typography>
              ))}

              {section.bullets && (
                <Box
                  component="ul"
                  sx={{
                    m: 0,
                    pl: 3,
                    color: "#CBD5E1",
                    fontSize: "1.05rem",
                    lineHeight: 1.9,
                    "& li::marker": { color: "#A78BFA" },
                  }}
                >
                  {section.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </Box>
              )}
            </Box>
          ))}
        </Box>

        {blog.serviceHref && (
          <Typography sx={{ mt: 6, color: "#CBD5E1", lineHeight: 1.8 }}>
            Related service:{" "}
            <Link href={blog.serviceHref} style={{ color: "#C4B5FD", fontWeight: 700 }}>
              {blog.serviceLabel ?? "Learn more"}
            </Link>
          </Typography>
        )}

        {/* CTA */}
        <Box
          sx={{
            mt: 8,
            p: { xs: 3.5, md: 5 },
            borderRadius: 4,
            textAlign: "center",
            border: "1px solid rgba(167,139,250,0.25)",
            background:
              "radial-gradient(circle at 50% 0%, rgba(124,58,237,0.25), transparent 70%), #111126",
          }}
        >
          <Typography
            component="h2"
            sx={{ fontWeight: 800, fontSize: { xs: "1.5rem", md: "2rem" }, mb: 1.5 }}
          >
            Want this for your Pune business?
          </Typography>
          <Typography sx={{ color: "#94A3B8", mb: 3, lineHeight: 1.8 }}>
            Talk to TechBeacon Solutions about a website, SEO or automation
            plan that fits your goals.
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            justifyContent="center"
          >
            <Button
              href={`https://wa.me/919209652754?text=${encodeURIComponent(
                `Hi, I read "${blog.title}" and would like to discuss my business.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              startIcon={<WhatsAppIcon />}
              sx={{
                px: 4,
                py: 1.3,
                borderRadius: "50px",
                fontWeight: 700,
                textTransform: "none",
                background: "linear-gradient(135deg, #0871da, #0cc6e9)",
              }}
            >
              Chat on WhatsApp
            </Button>
            <Button
              component={Link}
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
              Contact us
            </Button>
          </Stack>
        </Box>

        {/* RELATED */}
        {related.length > 0 && (
          <Box component="aside" sx={{ mt: 10 }} aria-label="Related articles">
            <Typography
              component="h2"
              sx={{ fontWeight: 800, fontSize: { xs: "1.5rem", md: "2rem" }, mb: 3 }}
            >
              Keep reading
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                gap: 3,
              }}
            >
              {related.map((post) => (
                <Box
                  key={post.slug}
                  component={Link}
                  href={`/blog/${post.slug}`}
                  sx={{
                    display: "block",
                    overflow: "hidden",
                    borderRadius: 3,
                    textDecoration: "none",
                    color: "inherit",
                    border: "1px solid rgba(148,163,184,0.16)",
                    background:
                      "linear-gradient(145deg, rgba(30,27,75,0.45), rgba(15,23,42,0.65))",
                    transition: "transform 0.25s ease, border-color 0.25s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      borderColor: "rgba(167,139,250,0.6)",
                    },
                  }}
                >
                  <Box sx={{ position: "relative", width: "100%", height: 170 }}>
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 600px) 100vw, 450px"
                      style={{ objectFit: "cover" }}
                    />
                  </Box>
                  <Box sx={{ p: 2.5 }}>
                    <Typography sx={{ color: "#C4B5FD", fontSize: "0.75rem", mb: 1 }}>
                      {post.category} · {post.readTime}
                    </Typography>
                    <Typography
                      component="h3"
                      sx={{ fontWeight: 700, fontSize: "1.05rem", lineHeight: 1.5, mb: 1 }}
                    >
                      {post.title}
                    </Typography>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={0.5}
                      sx={{ color: "#A78BFA", fontWeight: 700, fontSize: "0.9rem" }}
                    >
                      <span>Read more</span>
                      <ArrowForwardIcon sx={{ fontSize: 16 }} />
                    </Stack>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Container>
    </Box>
  );
}
