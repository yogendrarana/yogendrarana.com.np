import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { allPosts } from "content-collections";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SectionHeader } from "@/components/layout/section-header";
import { Container } from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { MobileDock } from "@/components/mobile-dock";

export const metadata: Metadata = {
    title: "Blog",
    description: "Notes on backend engineering, web development, and side projects.",
};

function formatPostDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
    });
}

export default function BlogPage() {
    const posts = allPosts
        .filter((post) => post.published)
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <section className="border-b border-dashed">
                <Container className="border-l border-r border-dashed">
                    <div className="px-6 py-12 flex flex-col items-start gap-2.5">
                        <span className="text-xs text-muted-foreground">Writing</span>
                        <h1 className="text-4xl font-bold tracking-tight text-foreground">Blog</h1>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Notes on backend engineering, web development, and side projects.
                        </p>
                    </div>
                </Container>
            </section>

            <section className="flex-1 flex flex-col border-b border-dashed">
                <SectionHeader title="All Posts" />
                <Container className="flex-1 px-0 border-l border-r border-dashed">
                    {posts.length === 0 ? (
                        <div className="p-6 text-sm text-muted-foreground">No posts yet.</div>
                    ) : (
                        <div className="divide-y divide-border divide-dashed">
                            {posts.map((post) => (
                                <Link
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className="group block p-6 space-y-2.5 hover:bg-muted/30 transition-colors"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                                        <span className="inline-flex items-center gap-1 font-medium text-base text-foreground group-hover:underline underline-offset-4 decoration-dotted">
                                            <span>{post.title}</span>
                                            <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                        </span>
                                        <span className="font-mono text-xs text-muted-foreground shrink-0">
                                            {formatPostDate(post.publishedAt)} · {post.readingTime}
                                        </span>
                                    </div>

                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {post.summary}
                                    </p>

                                    {post.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-2 pt-0.5">
                                            {post.tags.map((tag) => (
                                                <Badge
                                                    key={tag}
                                                    variant="outline"
                                                    className="rounded-none border-border text-muted-foreground text-xs py-0.5 px-2"
                                                >
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                </Link>
                            ))}
                        </div>
                    )}
                </Container>
            </section>

            <Footer />
            <MobileDock />
        </div>
    );
}
