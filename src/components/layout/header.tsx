"use client";

import Link from "next/link";
import { List } from "lucide-react";
import { allPosts } from "content-collections";

import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Button, buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/container";
import { BlogPostsSheet } from "@/components/blog/blog-posts-sheet";

export function Header() {
    const hasPosts = allPosts.some((post) => post.published);

    return (
        <header className="bg-background sticky top-0 z-50 border-b border-dashed">
            <Container className="px-4 sm:border-l sm:border-r border-dashed">
                <div className="py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <Logo />
                        </div>

                        <div className="flex items-center gap-1">
                            <div className="hidden sm:flex items-center">
                                <Link
                                    href="/blog"
                                    className={cn(
                                        buttonVariants({ variant: "outline", size: "sm" })
                                    )}
                                >
                                    Blog
                                </Link>
                                {hasPosts && (
                                    <BlogPostsSheet
                                        trigger={
                                            <Button
                                                variant="outline"
                                                size="icon-sm"
                                                aria-label="Browse blog posts"
                                                className="-ml-px"
                                            >
                                                <List className="size-3.5" />
                                            </Button>
                                        }
                                    />
                                )}
                            </div>

                            <ThemeSwitcher />
                        </div>
                    </div>
                </div>
            </Container>
        </header>
    );
}
