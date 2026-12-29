
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogs } from "@/app/lib/blogs";
import BlogPostClient from "./BlogPostClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogs.find((post) => post.slug === slug);

  if (!blog) {
    return { title: "Article Not Found | TechBeacon Solutions" };
  }

  return {
    title: [
      `${blog.title} | TechBeacon Solutions`,
      `${blog.title} | TechBeacon`,
      blog.title,
    ].find((t) => t.length <= 60) ?? blog.title,
    description: blog.description,
    alternates: {
      canonical: `/blog/${blog.slug}`,
    },
    openGraph: {
      title: blog.title,
      description: blog.description,
      url: `https://techbeaconsolutions.com/blog/${blog.slug}`,
      siteName: "TechBeacon Solutions",
      locale: "en_IN",
      type: "article",
      publishedTime: blog.publishedAt,
      authors: [blog.author],
      images: [{ url: blog.image, width: 1200, height: 675, alt: blog.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.description,
      images: [blog.image],
    },
  };
}

export function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const blog = blogs.find((post) => post.slug === slug);

  if (!blog) {
    notFound();
  }

  const related = [
    ...blogs.filter((p) => p.slug !== blog.slug && p.category === blog.category),
    ...blogs.filter((p) => p.slug !== blog.slug && p.category !== blog.category),
  ].slice(0, 2);

  const url = `https://techbeaconsolutions.com/blog/${blog.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.description,
    image: `https://techbeaconsolutions.com${blog.image}`,
    datePublished: blog.publishedAt,
    dateModified: blog.publishedAt,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: blog.author },
    publisher: { "@id": "https://techbeaconsolutions.com/#organization" },
    inLanguage: "en-IN",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://techbeaconsolutions.com/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://techbeaconsolutions.com/blog" },
      { "@type": "ListItem", position: 3, name: blog.title, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <BlogPostClient blog={blog} related={related} />
    </>
  );
}
