import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { MDXContent } from "@content-collections/mdx/react";
import { allPosts } from "content-collections";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/container";
import { CornerCrosshairs } from "@/components/grid-system";
import { Badge } from "@/components/ui/badge";
import { MobileDock } from "@/components/mobile-dock";
import { mdxComponents } from "@/components/mdx-components";

interface BlogPostPageProps {
    params: Promise<{ slug: string }>;
}

function formatPostDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
    });
}

export async function generateStaticParams() {
    return allPosts
        .filter((post) => post.published)
        .map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = allPosts.find((p) => p.slug === slug && p.published);
    if (!post) {
        return { title: "Post Not Found" };
    }
    return {
        title: post.title,
        description: post.summary,
    };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;

    const publishedPosts = allPosts
        .filter((p) => p.published)
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

    const postIndex = publishedPosts.findIndex((p) => p.slug === slug);
    if (postIndex === -1) {
        notFound();
    }

    const post = publishedPosts[postIndex];
    const previousPost = publishedPosts[postIndex + 1] ?? null;
    const nextPost = publishedPosts[postIndex - 1] ?? null;

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <div className="sticky top-[61px] z-40 bg-background border-b border-dashed">
                <Container className="border-l border-r border-dashed">
                    <div className="px-6 py-3.5 flex items-center justify-between gap-4">
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                            <span>Back to Blog</span>
                        </Link>
                        <span className="font-mono text-xs text-muted-foreground">
                            /blog/{post.slug}
                        </span>
                    </div>
                </Container>
            </div>

            <article className="flex-1 flex flex-col">
                <header className="border-b border-dashed">
                    <Container className="border-l border-r border-dashed relative">
                        <CornerCrosshairs top={false} bottom />
                        <div className="px-6 py-10 flex flex-col gap-3.5">
                            <span className="font-mono text-xs text-muted-foreground">
                                {formatPostDate(post.publishedAt)} · {post.readingTime}
                            </span>

                            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                                {post.title}
                            </h1>

                            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                                {post.summary}
                            </p>

                            {post.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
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
                        </div>
                    </Container>
                </header>

                <div className="flex-1 flex flex-col border-b border-dashed">
                    <Container className="flex-1 border-l border-r border-dashed">
                        <div className="px-6 py-9 space-y-5">
                            <MDXContent code={post.mdx} components={mdxComponents} />
                        </div>
                    </Container>
                </div>
            </article>

            {(previousPost || nextPost) && (
                <nav className="border-b border-dashed">
                    <Container className="px-0 border-l border-r border-dashed">
                        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border divide-dashed">
                            {previousPost ? (
                                <Link
                                    href={`/blog/${previousPost.slug}`}
                                    className="px-6 py-5 flex flex-col gap-1 hover:bg-muted/30 transition-colors"
                                >
                                    <span className="font-mono text-[11px] text-muted-foreground">
                                        ← PREVIOUS
                                    </span>
                                    <span className="text-sm font-medium text-foreground">
                                        {previousPost.title}
                                    </span>
                                </Link>
                            ) : (
                                <div className="hidden sm:block" />
                            )}

                            {nextPost ? (
                                <Link
                                    href={`/blog/${nextPost.slug}`}
                                    className="px-6 py-5 flex flex-col sm:items-end gap-1 hover:bg-muted/30 transition-colors"
                                >
                                    <span className="font-mono text-[11px] text-muted-foreground">
                                        NEXT →
                                    </span>
                                    <span className="text-sm font-medium text-foreground">
                                        {nextPost.title}
                                    </span>
                                </Link>
                            ) : (
                                <div className="hidden sm:block" />
                            )}
                        </div>
                    </Container>
                </nav>
            )}

            <Footer />
            <MobileDock />
        </div>
    );
}
