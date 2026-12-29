"use client";

import Link from "next/link";
import { Button, type ButtonProps } from "@mui/material";

/**
 * MUI Button rendered as a Next.js <Link>. Lets server components use
 * client-side navigation without passing `component={Link}` across the
 * server/client boundary.
 */
export default function LinkButton(props: ButtonProps & { href: string }) {
  return <Button component={Link} {...props} />;
}
