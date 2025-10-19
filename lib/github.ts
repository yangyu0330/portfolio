export interface GitHubRepo {
  id: number
  name: string
  full_name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  topics: string[]
  created_at: string
  updated_at: string
  pushed_at: string
  size: number
  open_issues_count: number
  license: {
    name: string
    spdx_id: string
  } | null
}

const GITHUB_API_BASE = "https://api.github.com"
const GITHUB_USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "yangyu0330"
const GITHUB_TOKEN = process.env.GITHUB_TOKEN

const headers: HeadersInit = {
  Accept: "application/vnd.github.v3+json",
  ...(GITHUB_TOKEN && { Authorization: `Bearer ${GITHUB_TOKEN}` }),
}

export async function getRepos(): Promise<GitHubRepo[]> {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`, {
      headers,
      next: { revalidate: 60 }, // ISR: 60초마다 재검증
    })

    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status}`)
    }

    const repos: GitHubRepo[] = await response.json()

    // 포크된 레포지토리 제외하고 최신순으로 정렬
    return repos
      .filter((repo) => !repo.fork)
      .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
  } catch (error) {
    console.error("Failed to fetch GitHub repos:", error)
    return []
  }
}

export async function getRepo(repoName: string): Promise<GitHubRepo | null> {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/repos/${GITHUB_USERNAME}/${repoName}`, {
      headers,
      next: { revalidate: 60 },
    })

    if (!response.ok) {
      return null
    }

    return await response.json()
  } catch (error) {
    console.error(`Failed to fetch repo ${repoName}:`, error)
    return null
  }
}

export async function getRepoLanguages(repoName: string): Promise<Record<string, number>> {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/repos/${GITHUB_USERNAME}/${repoName}/languages`, {
      headers,
      next: { revalidate: 3600 }, // 1시간마다 재검증
    })

    if (!response.ok) {
      return {}
    }

    return await response.json()
  } catch (error) {
    console.error(`Failed to fetch languages for ${repoName}:`, error)
    return {}
  }
}
