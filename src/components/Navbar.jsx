import React from 'react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import MobileMenu from './MobileMenu';
import navLinks from './navLinks';

const Navbar = () => {
    return (
        <nav className='relative flex items-center justify-between gap-4' style={{ fontFamily: "var(--font-space-grotesk)" }}>
            <a className='whitespace-nowrap hover:text-blue-700 hover:underline' href='https://www.facebook.com/thisisyourfahi1/'>
                Fahiyan Shah
            </a>

            {/* Desktop links */}
            <ul className='hidden gap-10 md:flex'>
                {navLinks.map((link) => (
                    <li key={link.href} className='hover:text-blue-700 hover:underline'>
                        <Link href={link.href}>{link.label}</Link>
                    </li>
                ))}
            </ul>

            <div className='flex items-center gap-2'>
                <ThemeToggle />
                <MobileMenu />
            </div>
        </nav>
    );
};

export default Navbar;
