import Link from "next/link";
import { MY_DATA } from "@/config/data";

export const Logo = () => {
    return (
        <Link href="/" className="font-medium text-foreground">
            {MY_DATA.name}
        </Link>
    );
};
