"use client"

import Link from "next/link"
import { FiStar, FiGitBranch, FiExternalLink, FiCalendar } from "react-icons/fi"
import type { GitHubRepo } from "@/lib/github"

interface ProjectItemProps {
  repo: GitHubRepo
}

export function ProjectItem({ repo }: ProjectItemProps) {
  const updatedDate = new Date(repo.updated_at).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <Link
      href={`/project/${repo.name}`}
      className="group block rounded-lg border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div>
            <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
              {repo.name}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
              {repo.description || "No description provided"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            {repo.language && (
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-primary" />
                <span>{repo.language}</span>
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <FiStar className="h-4 w-4" />
              <span>{repo.stargazers_count}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <FiGitBranch className="h-4 w-4" />
              <span>{repo.forks_count}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <FiCalendar className="h-4 w-4" />
              <span>{updatedDate}</span>
            </div>
          </div>

          {repo.topics && repo.topics.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {repo.topics.slice(0, 5).map((topic) => (
                <span key={topic} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {topic}
                </span>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            window.open(repo.html_url, "_blank", "noopener,noreferrer")
          }}
          className="text-muted-foreground transition-colors hover:text-primary"
          aria-label="View on GitHub"
        >
          <FiExternalLink className="h-5 w-5" />
          <span className="sr-only">View on GitHub</span>
        </button>
      </div>
    </Link>
  )
}
