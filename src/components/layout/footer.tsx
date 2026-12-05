import Link from "next/link";

import { MY_DATA } from "@/config/data";
import { Container } from "@/components/container";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer>
            <Container className="border-l border-r border-dashed">
                <div className="px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
                    <p>Keep coding, keep learning, keep building.</p>

                    <p className="text-center sm:text-right">
                        © {currentYear} Built by{" "}
                        <Link
                            href={MY_DATA.socials.x.link}
                            target="_blank"
                            rel="noreferrer"
                            className="text-foreground underline underline-offset-4 decoration-dashed hover:opacity-80"
                        >
                            {MY_DATA.name}
                        </Link>{" "}
                        • Source on{" "}
                        <Link
                            href="https://github.com/yogendrarana/yogendrarana.com.np"
                            target="_blank"
                            rel="noreferrer"
                            className="text-foreground underline underline-offset-4 decoration-dashed hover:opacity-80"
                        >
                            GitHub
                        </Link>
                    </p>
                </div>
            </Container>
        </footer>
    );
}
