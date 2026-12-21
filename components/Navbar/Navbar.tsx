import { HomeIcon } from "@primer/octicons-react";
import Link from "next/link";
import { ActiveLink } from "../active-link/ActiveLink";

const NavItems = [
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Pricing", path: "/pricing" },
];

export const Navbar = async () => {
    return (
        <nav className="flex flex-row items-center justify-between bg-zinc-50 px-4 py-4 font-sans dark:bg-zinc-800 rounded gap-2">
            <Link href="/" className="flex flex-row items-center gap-2">
                <HomeIcon />
                <span>Home</span>
            </Link>

            <div className="flex gap-2">
                {NavItems.map((item) => (
                    <ActiveLink
                        key={item.path}
                        path={item.path}
                        text={item.name}
                    />
                ))}
            </div>
        </nav>
    );
}