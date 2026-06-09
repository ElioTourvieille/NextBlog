"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "À propos" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="border-b border-gray-800 sticky top-0 bg-black/80 backdrop-blur-md z-50">
      <nav className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-white tracking-tight">
          Next<span className="text-blue-500">Blog</span>
        </Link>
        <ul className="flex gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-sm font-medium text-gray-300 hover:text-white transition-colors 
                  ${link.href === pathname ? "text-white font-medium" : "text-gray-400 hover:text-white"}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
