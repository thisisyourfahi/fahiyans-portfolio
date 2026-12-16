import React from 'react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    return (
        <div className='flex items-center justify-between' style={{ fontFamily: "var(--font-space-grotesk)" }}>
            <a className='hover:text-blue-700 hover:underline' href='https://www.facebook.com/thisisyourfahi1/'>
                Fahiyan Shah
            </a>
            <ul className='flex gap-10'>
                <li className='hover:text-blue-700 hover:underline'>
                    <Link href='/#education'>
                        Education
                    </Link>
                </li>
                <li className='hover:text-blue-700 hover:underline'>
                    <Link href='/#skills'>
                        Skills
                    </Link>
                </li>
                <li className='hover:text-blue-700 hover:underline'>
                    <Link href='/projects'>
                        Projects
                    </Link>
                </li>
                <li className='hover:text-blue-700 hover:underline'>
                    <Link href='/#extracurricular'>
                        Extracurricular activities
                    </Link>
                </li>
            </ul>
            <ThemeToggle />
        </div>
    );
};

export default Navbar;