"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
    const pathname = usePathname();

    const navItems = [
        { href: "/", label: "Home" },
        { href: "/projects", label: "Projects" },
        { href: "/contacto", label: "Contact" },
    ];

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <nav className="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
                <h1 className="text-2xl font-bold text-blue-600">My Portfolio</h1>
                <ul className="flex gap-6">
                    {navItems.map((item) => (
                        <li key={item.href}>
                            <Link
                                href={item.href}
                                className={`transition-colors duration-200 ${pathname === item.href
                                        ? "text-blue-600 font-semibold"
                                        : "text-gray-600 hover:text-blue-500"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}