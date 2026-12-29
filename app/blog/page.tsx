import { getBlogPosts } from "@/data/blog";
import Link from "next/link";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { NewsletterForm } from "@/components/newsletter-form";
import Image from "next/image";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Blog - Arsana Labs | SaaS Development & Software Consulting",
  description:
    "Expert articles, guides, and industry insights from our team on software development, life, and more.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();
  // Get the most recent post as featured
  const featuredPost = posts[0];
  const otherPosts = posts.slice(1);

  return (
    <div className="flex flex-col">
      {/* Header Section */}
      <section className="bg-muted/40 py-12 md:py-24">
        <div className="container max-w-7xl px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <Badge variant="outline" className="px-3 py-1">
                Blogs
              </Badge>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter">
                Our Insights into blog
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground text-base sm:text-lg md:text-xl">
                Expert articles, guides, and industry insights from our team
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Post Section */}
      {featuredPost && (
        <section className="py-8 md:py-12">
          <div className="container max-w-7xl px-4 md:px-6">
            <Card className="overflow-hidden">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative aspect-video md:aspect-auto md:h-full">
                  {featuredPost.metadata.thumbnail && (
                    <Image
                      src={featuredPost.metadata.thumbnail}
                      alt={featuredPost.metadata.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  )}
                </div>
                <div className="flex flex-col justify-center p-6 md:p-8">
                  <Badge
                    variant="outline"
                    className="mb-2 w-fit text-xs md:text-sm"
                  >
                    Featured
                  </Badge>
                  <h2 className="mb-2 text-xl sm:text-2xl md:text-3xl font-bold">
                    {featuredPost.metadata.title}
                  </h2>
                  <p className="mb-4 text-muted-foreground text-base sm:text-lg md:text-xl">
                    {featuredPost.metadata.summary}
                  </p>
                  <div className="mb-6 flex flex-wrap items-center gap-4 text-xs sm:text-sm md:text-base text-muted-foreground">
                    <div className="flex items-center">
                      <Avatar className="h-8 w-8 mr-2">
                        <AvatarFallback className="text-xs bg-primary/10 text-primary">
                          {DATA.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span>{DATA.name}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <time dateTime={featuredPost.metadata.publishedAt}>
                        {format(
                          new Date(featuredPost.metadata.publishedAt),
                          "MMM d, yyyy"
                        )}
                      </time>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>
                        {featuredPost.metadata.readingTime || "5 min read"}
                      </span>
                    </div>
                  </div>
                  <Button asChild size="lg">
                    <Link href={`/blog/${featuredPost.slug}`}>
                      Read Article <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="py-8 md:py-12">
        <div className="container max-w-7xl px-4 md:px-6">
          <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
            {otherPosts.map((post) => (
              <Card
                key={post.slug}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative aspect-video">
                    {post.metadata.thumbnail && (
                      <Image
                        src={post.metadata.thumbnail}
                        alt={post.metadata.title}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-2 mb-4">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs bg-primary/10 text-primary">
                          {DATA.initials}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs sm:text-sm font-medium">
                        {DATA.name}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold mb-2 line-clamp-2">
                      {post.metadata.title}
                    </h3>
                    <p className="text-muted-foreground text-sm sm:text-base line-clamp-2 mb-4">
                      {post.metadata.summary}
                    </p>
                    <div className="flex items-center text-xs sm:text-sm text-muted-foreground space-x-4">
                      <time dateTime={post.metadata.publishedAt}>
                        {format(
                          new Date(post.metadata.publishedAt),
                          "MMM d, yyyy"
                        )}
                      </time>
                      <span>·</span>
                      <span>{post.metadata.readingTime || "5 min read"}</span>
                    </div>
                  </div>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-muted/40 py-12 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Subscribe to Our Newsletter
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-lg">
                Get the latest insights and updates delivered directly to your
                inbox
              </p>
            </div>
            <div className="mx-auto w-full max-w-md space-y-2">
              <NewsletterForm />
              <p className="text-xs text-muted-foreground">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
