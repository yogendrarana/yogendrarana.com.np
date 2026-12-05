import Link from "next/link";
import { MapPin } from "lucide-react";

import { MY_DATA } from "@/config/data";
import { Container } from "@/components/container";

export function Hero() {
    return (
        <section id="home" className="border-b border-dashed">
            <Container className="border-l border-r border-dashed">
                <div className="px-6 py-12 sm:py-14 flex flex-col items-start text-left gap-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span>{MY_DATA.role}</span>
                        <span>·</span>
                        <Link
                            href={MY_DATA.locationLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                        >
                            <MapPin className="h-3 w-3" />
                            <span>{MY_DATA.location}</span>
                        </Link>
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                        {MY_DATA.name}
                    </h1>

                    <p className="max-w-lg text-sm text-muted-foreground leading-relaxed">
                        Backend-focused full-stack developer building web apps and side projects.
                    </p>
                </div>
            </Container>
        </section>
    );
}

export { Hero as About };
