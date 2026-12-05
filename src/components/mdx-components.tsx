import type { MDXComponents } from "mdx/types";
import Link from "next/link";

export const mdxComponents: MDXComponents = {
    h1: ({ children }) => (
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground pt-4">
            {children}
        </h1>
    ),
    h2: ({ children }) => (
        <h2 className="text-xl font-semibold tracking-tight text-foreground pt-4">
            {children}
        </h2>
    ),
    h3: ({ children }) => (
        <h3 className="text-base font-semibold text-foreground pt-2">{children}</h3>
    ),
    p: ({ children }) => (
        <p className="text-[15px] leading-[26px] text-muted-foreground">{children}</p>
    ),
    a: ({ href = "", children }) => {
        const isExternal = href.startsWith("http");
        if (isExternal) {
            return (
                <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground underline underline-offset-4 decoration-dashed hover:opacity-80"
                >
                    {children}
                </a>
            );
        }
        return (
            <Link
                href={href}
                className="text-foreground underline underline-offset-4 decoration-dashed hover:opacity-80"
            >
                {children}
            </Link>
        );
    },
    ul: ({ children }) => (
        <ul className="list-disc pl-5 space-y-2 text-[15px] leading-[26px] text-muted-foreground">
            {children}
        </ul>
    ),
    ol: ({ children }) => (
        <ol className="list-decimal pl-5 space-y-2 text-[15px] leading-[26px] text-muted-foreground">
            {children}
        </ol>
    ),
    blockquote: ({ children }) => (
        <blockquote className="border-l-2 border-border pl-4 italic text-muted-foreground">
            {children}
        </blockquote>
    ),
    pre: ({ children }) => (
        <pre className="overflow-x-auto border border-dashed border-border bg-muted p-4 font-mono text-[13px] leading-relaxed text-foreground [&_code]:bg-transparent [&_code]:p-0">
            {children}
        </pre>
    ),
    code: ({ children }) => (
        <code className="font-mono text-[13px] bg-muted px-1.5 py-0.5 text-foreground">
            {children}
        </code>
    ),
    hr: () => <hr className="border-t border-dashed border-border my-4" />,
};
