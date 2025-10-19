"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { FiGithub, FiMail } from "react-icons/fi"

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/project" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="text-xl font-bold text-foreground">Portfolio</span>
          </Link>
        </div>
        <div className="flex gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
        <div className="flex flex-1 justify-end gap-x-4">
          <a
            href="https://github.com/yangyu0330"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-primary"
          >
            <FiGithub className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </a>
          <Link href="/contact" className="text-muted-foreground transition-colors hover:text-primary">
            <FiMail className="h-5 w-5" />
            <span className="sr-only">Contact</span>
          </Link>
        </div>
      </nav>
    </header>
  )
}
