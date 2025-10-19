import { getRepos } from "@/lib/github"
import { ProjectItem } from "@/components/ProjectItem"
import { FiGithub } from "react-icons/fi"

export const revalidate = 60 // ISR: 60초마다 재검증

export default async function ProjectsPage() {
  const repos = await getRepos()

  return (
    <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="rounded-full bg-primary/10 p-4">
            <FiGithub className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">Projects</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          GitHub에서 진행한 프로젝트들을 확인하세요. 각 프로젝트를 클릭하면 자세한 정보를 볼 수 있습니다.
        </p>
      </div>

      <div className="mx-auto mt-16 max-w-5xl">
        {repos.length === 0 ? (
          <div className="text-center">
            <p className="text-muted-foreground">프로젝트를 불러올 수 없습니다.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-1">
            {repos.map((repo) => (
              <ProjectItem key={repo.id} repo={repo} />
            ))}
          </div>
        )}
      </div>

      <div className="mx-auto mt-16 max-w-2xl text-center">
        <a
          href="https://github.com/yangyu0330"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-lg"
        >
          <FiGithub className="h-5 w-5" />
          GitHub에서 더 보기
        </a>
      </div>
    </div>
  )
}
