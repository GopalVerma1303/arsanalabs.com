import { getBlogPosts, getPost } from "@/data/blog";
import { DATA } from "@/data/resume";
import { formatDate } from "@/lib/utils";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ChevronLeft, Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: {
    slug: string;
  };
}): Promise<Metadata | undefined> {
  const post = await getPost(params.slug);
  const {
    title,
    publishedAt: publishedTime,
    summary: description,
  } = post.metadata;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${DATA.url}/blog/${post.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function Blog({
  params,
}: {
  params: {
    slug: string;
  };
}) {
  const post = await getPost(params.slug);
  if (!post) {
    notFound();
  }

  // Extract categories/tags if they exist
  const categories = post.metadata.categories || [];

  // Extract reading time or set a default
  const readingTime = post.metadata.readingTime || "5 min read";

  return (
    <div className="bg-background min-h-screen">
      <div className="container max-w-5xl mx-auto px-4 py-8 lg:py-12">
        {/* Back to blog link */}
        <Link
          href="/blog"
          className="inline-flex items-center mb-8 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Back to all posts
        </Link>

        <div className="flex flex-col space-y-10">
          {/* Header section */}
          <header className="space-y-6">
            {/* Categories/tags if available */}
            {categories.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {categories.map((category: string, i: number) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary font-medium"
                  >
                    {category}
                  </span>
                ))}
              </div>
            )}

            {/* Title */}
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.3] md:leading-[1.4]">
              {post.metadata.title}
            </h1>

            {/* Subtitle/summary */}
            {post.metadata.summary && (
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
                {post.metadata.summary}
              </p>
            )}

            {/* Author and post metadata */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-2 border-t">
              <div className="flex items-center space-x-4">
                <Avatar className="h-12 w-12 border-2 border-primary/10">
                  <AvatarFallback className="text-lg bg-primary/10 text-primary">
                    {DATA.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{DATA.name}</p>
                  <Suspense
                    fallback={
                      <p className="h-5 text-sm text-muted-foreground">
                        Loading date...
                      </p>
                    }
                  >
                    <div className="flex items-center text-xs sm:text-sm md:text-base text-muted-foreground">
                      <Calendar className="mr-1 h-3 w-3" />
                      <p>{formatDate(post.metadata.publishedAt)}</p>
                    </div>
                  </Suspense>
                </div>
              </div>

              <div className="flex items-center gap-4 ml-auto">
                <div className="flex items-center text-xs sm:text-sm md:text-base text-muted-foreground">
                  <Clock className="mr-1 h-3 w-3" />
                  <span>{readingTime}</span>
                </div>
              </div>
            </div>

            {/* Featured Image (if available) */}
            {post.metadata.thumbnail && (
              <div className="w-full aspect-video overflow-hidden relative rounded-lg mt-6">
                <Image
                  src={post.metadata.thumbnail}
                  alt={post.metadata.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="100vw"
                />
              </div>
            )}
          </header>

          {/* Article content */}
          <div className="max-w-3xl mx-auto pb-8">
            <article
              className="prose prose-lg dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: post.source }}
            />
          </div>

          {/* Explore More Section */}
          <div className="pt-16 pb-8 border-t">
            <div className="flex flex-col items-center space-y-4 text-center">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
                Want to read more?
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground max-w-[600px]">
                Explore more articles and insights from our blog collection.
              </p>
              <Button asChild>
                <Link href="/blog" className="group">
                  Explore More Blogs
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${DATA.url}${post.metadata.image}`
              : `${DATA.url}/og?title=${post.metadata.title}`,
            url: `${DATA.url}/blog/${post.slug}`,
            author: {
              "@type": "Person",
              name: DATA.name,
            },
          }),
        }}
      />
    </div>
  );
}
