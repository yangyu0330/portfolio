import Link from "next/link"
import { FiGithub, FiMail } from "react-icons/fi"

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex gap-6">
            <a
              href="https://github.com/yangyu0330"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              <FiGithub className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </a>
            {/* LinkedIn and Twitter removed as requested */}
            <Link href="/contact" className="text-muted-foreground transition-colors hover:text-primary">
              <FiMail className="h-6 w-6" />
              <span className="sr-only">Email</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
