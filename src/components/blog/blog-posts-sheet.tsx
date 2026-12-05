"use client";

import type React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { allPosts } from "content-collections";

import { cn } from "@/lib/utils";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetPanel,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";

export interface BlogPostSummary {
    slug: string;
    title: string;
    publishedAt: string;
    readingTime: string;
}

interface BlogPostsSheetProps {
    trigger: React.ReactElement;
    currentSlug?: string;
    posts?: BlogPostSummary[];
}

function formatPostDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
    });
}

export function BlogPostsSheet({ trigger, currentSlug, posts }: BlogPostsSheetProps) {
    const items: BlogPostSummary[] =
        posts ??
        allPosts
            .filter((p) => p.published)
            .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
            .map((p) => ({
                slug: p.slug,
                title: p.title,
                publishedAt: p.publishedAt,
                readingTime: p.readingTime,
            }));

    return (
        <Sheet>
            <SheetTrigger render={trigger} />

            <SheetContent side="right" variant="default">
                <SheetHeader className="border-b border-dashed">
                    <SheetTitle>All Posts</SheetTitle>
                    <SheetDescription>
                        {items.length} {items.length === 1 ? "article" : "articles"} published
                    </SheetDescription>
                </SheetHeader>

                <SheetPanel className="p-0">
                    <div className="divide-y divide-border divide-dashed">
                        {items.map((item) => {
                            const isCurrent = currentSlug === item.slug;

                            return (
                                <SheetClose
                                    key={item.slug}
                                    nativeButton={false}
                                    render={
                                        <Link
                                            href={`/blog/${item.slug}`}
                                            className={cn(
                                                "group flex flex-col gap-1 px-6 py-4 transition-colors hover:bg-muted/40",
                                                isCurrent && "bg-muted/30"
                                            )}
                                        />
                                    }
                                >
                                    <span
                                        className={cn(
                                            "inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:underline underline-offset-4 decoration-dotted",
                                            isCurrent && "underline"
                                        )}
                                    >
                                        <span>{item.title}</span>
                                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                    </span>
                                    <p className="font-mono text-xs text-muted-foreground">
                                        {formatPostDate(item.publishedAt)} · {item.readingTime}
                                    </p>
                                </SheetClose>
                            );
                        })}
                    </div>
                </SheetPanel>
            </SheetContent>
        </Sheet>
    );
}
