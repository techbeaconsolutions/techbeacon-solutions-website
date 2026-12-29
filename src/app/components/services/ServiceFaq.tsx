"use client";

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Chip,
  Container,
  Typography,
} from "@mui/material";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";

export type FaqItem = { question: string; answer: string };

type Props = {
  eyebrow: string;
  title: string;
  description: string;
  items: FaqItem[];
};

/** Shared FAQ section used by every service page. */
export default function ServiceFaq({
  eyebrow,
  title,
  description,
  items,
}: Props) {
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 7, md: 11 },
        borderTop: "1px solid rgba(123,148,196,.09)",
      }}
    >
      <Container maxWidth="md">
        <Box sx={{ textAlign: "center", maxWidth: 760, mx: "auto", mb: 5 }}>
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
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: "-0.045em",
              color: "#F5F7FF",
            }}
          >
            {title}
          </Typography>
          <Typography
            sx={{
              mt: 2,
              color: "#AAB7CC",
              lineHeight: 1.8,
              fontSize: { xs: 15, md: 17 },
            }}
          >
            {description}
          </Typography>
        </Box>

        {items.map(({ question, answer }) => (
          <Accordion
            key={question}
            disableGutters
            elevation={0}
            sx={{
              mb: 1,
              color: "#F5F7FF",
              bgcolor: "rgba(10,21,38,.78)",
              border: "1px solid rgba(112,140,198,.2)",
              borderRadius: "12px !important",
              "&:before": { display: "none" },
              "&.Mui-expanded": { borderColor: "rgba(151,125,255,.42)" },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreRoundedIcon sx={{ color: "#A995FF" }} />}
              sx={{ px: 2.5, py: 0.6 }}
            >
              <Typography sx={{ fontWeight: 650, fontSize: 15 }}>
                {question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 2.5, pt: 0, pb: 2.5 }}>
              <Typography
                sx={{ color: "#AAB7CC", fontSize: 14, lineHeight: 1.85 }}
              >
                {answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
}
