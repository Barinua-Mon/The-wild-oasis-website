
// SideNavigation.js
"use client"

import Link from 'next/link';
import {
  CalendarDaysIcon,
  HomeIcon,
  UserIcon,
} from '@heroicons/react/24/solid';
import SignOutButton from '@/app/_components/SignOutButton';
import { usePathname } from 'next/navigation';

const navLinks = [
  {
    name: 'Home',
    href: '/account',
    icon: <HomeIcon className='h-5 w-5 text-primary-600' />,
  },
  {
    name: 'Reservations',
    href: '/account/reservations',
    icon: <CalendarDaysIcon className='h-5 w-5 text-primary-600' />,
  },
  {
    name: 'Guest profile',
    href: '/account/profile',
    icon: <UserIcon className='h-5 w-5 text-primary-600' />,
  },
];

function SideNavigation() {
  const pathname = usePathname();

  return (
    <nav className='border-b lg:border-b-0 lg:border-r border-primary-900'>
      <ul className='flex flex-row lg:flex-col gap-1 sm:gap-2 overflow-x-auto lg:overflow-x-visible h-auto lg:h-full text-sm sm:text-base lg:text-lg px-4 sm:px-6 lg:px-0 py-2 lg:py-0'>
        {navLinks.map((link) => (
          <li key={link.name} className="flex-shrink-0 lg:flex-shrink">
            <Link
              className={`py-2 sm:py-3 px-3 sm:px-4 lg:px-5 hover:bg-primary-900 hover:text-primary-100 transition-colors flex items-center gap-2 sm:gap-3 lg:gap-4 font-semibold text-primary-200 rounded lg:rounded-none whitespace-nowrap
                 ${pathname === link.href ? "bg-primary-900" : ""}`}
              href={link.href}
            >
              {link.icon}
              <span className="hidden sm:inline">{link.name}</span>
            </Link>
          </li>
        ))}

        <li className='flex-shrink-0 lg:flex-shrink lg:mt-auto'>
          <SignOutButton />
        </li>
      </ul>
    </nav>
  );
}

export default SideNavigation;