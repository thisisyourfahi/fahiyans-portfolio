"use client";

import Link from "next/link";
import { useState } from "react";
import navLinks from "./navLinks";

const MobileMenu = () => {
    const [open, setOpen] = useState(false);

    return (
        <div className="md:hidden">
            <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="cursor-pointer rounded-full border border-gray-400 p-2 transition-colors hover:border-blue-700 hover:text-blue-700"
            >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                </svg>
            </button>

            {open && (
                <ul
                    id="mobile-menu"
                    className="absolute inset-x-0 top-full z-20 mt-2 flex flex-col rounded-xl border border-gray-300 bg-background p-2 shadow-lg dark:border-gray-700"
                >
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="block rounded-lg px-4 py-3 hover:text-blue-700 hover:underline"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default MobileMenu;
