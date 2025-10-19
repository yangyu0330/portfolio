import { notFound } from "next/navigation"
import { getRepo, getRepoLanguages } from "@/lib/github"
import { FiStar, FiGitBranch, FiExternalLink, FiCalendar, FiAlertCircle, FiHome } from "react-icons/fi"
import Link from "next/link"

export const revalidate = 60 // ISR: 60초마다 재검증

interface ProjectDetailPageProps {
  params: {
    id: string
  }
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const repo = await getRepo(params.id)

  if (!repo) {
    notFound()
  }

  const languages = await getRepoLanguages(params.id)
  const totalBytes = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0)

  const createdDate = new Date(repo.created_at).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  const updatedDate = new Date(repo.updated_at).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32 lg:px-8">
      <Link
        href="/project"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary mb-8"
      >
        ← 프로젝트 목록으로
      </Link>

      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{repo.name}</h1>
          {repo.description && <p className="mt-4 text-xl text-muted-foreground">{repo.description}</p>}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <FiStar className="h-4 w-4" />
              <span className="text-sm">Stars</span>
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">{repo.stargazers_count}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <FiGitBranch className="h-4 w-4" />
              <span className="text-sm">Forks</span>
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">{repo.forks_count}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <FiAlertCircle className="h-4 w-4" />
              <span className="text-sm">Issues</span>
            </div>
            <p className="mt-2 text-2xl font-semibold text-foreground">{repo.open_issues_count}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <FiCalendar className="h-4 w-4" />
              <span className="text-sm">Updated</span>
            </div>
            <p className="mt-2 text-sm font-semibold text-foreground">{updatedDate}</p>
          </div>
        </div>

        {/* Languages */}
        {Object.keys(languages).length > 0 && (
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Languages</h2>
            <div className="space-y-3">
              {Object.entries(languages)
                .sort(([, a], [, b]) => b - a)
                .map(([language, bytes]) => {
                  const percentage = ((bytes / totalBytes) * 100).toFixed(1)
                  return (
                    <div key={language}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-foreground">{language}</span>
                        <span className="text-muted-foreground">{percentage}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                        <div className="h-full bg-primary transition-all" style={{ width: `${percentage}%` }} />
                      </div>
                    </div>
                  )
                })}
            </div>
          </div>
        )}

        {/* Topics */}
        {repo.topics && repo.topics.length > 0 && (
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Topics</h2>
            <div className="flex flex-wrap gap-2">
              {repo.topics.map((topic) => (
                <span key={topic} className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Additional Info */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Repository Info</h2>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-muted-foreground">Created</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">{createdDate}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Last Updated</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">{updatedDate}</dd>
            </div>
            {repo.license && (
              <div>
                <dt className="text-sm text-muted-foreground">License</dt>
                <dd className="mt-1 text-sm font-medium text-foreground">{repo.license.name}</dd>
              </div>
            )}
            {repo.homepage && (
              <div>
                <dt className="text-sm text-muted-foreground">Homepage</dt>
                <dd className="mt-1">
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    Visit Website
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-4">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-lg"
          >
            <FiExternalLink className="h-4 w-4" />
            View on GitHub
          </a>
          {repo.homepage && (
            <a
              href={repo.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-sm transition-all hover:bg-muted"
            >
              <FiHome className="h-4 w-4" />
              Visit Homepage
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
