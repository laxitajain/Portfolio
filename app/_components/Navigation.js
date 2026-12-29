import Link from "next/link";
import { navLinks } from "@/app/_lib/constants";
import NavMobile from "./NavMobile";

export default function Navigation() {
  return (
    <nav className="z-10 text-xl">
      <ul className="flex md:gap-2 lg:gap-16 items-center">
        {navLinks.map((link) => (
          <li className="hidden md:block" key={link.to}>
            <Link 
              href={link.to}
              className="inline-flex h-10 px-4 py-2 whitespace-nowrap hover:text-accent-20 transition-colors cursor-pointer items-center"
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li className="md:hidden">
          <NavMobile></NavMobile>
        </li>
      </ul>
    </nav>
  );
}
