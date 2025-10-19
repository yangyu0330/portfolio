import Link from "next/link"
import { FiArrowRight, FiCode, FiDatabase, FiLayout } from "react-icons/fi"
import { Button } from "@/components/ui/button"

export default function Home() {
  const skills = ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-balance text-5xl font-bold tracking-tight text-foreground sm:text-7xl">
            웹서버보안프로그래밍
            <br />
            <span className="text-primary"> 과제</span>
          </h1>
          <p className="mt-8 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            92212910 양유상
            <br />
            개인프로젝트 포트폴리오 웹사이트입니다
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/project">
                프로젝트 보기
                <FiArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/contact">문의메일 보내기</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="border-t border-border bg-muted/30 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-bold tracking-tight text-foreground">주요 기술 스택</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {skills.map((skill) => (
              <div
                key={skill}
                className="rounded-full border border-border bg-card px-6 py-2 text-sm font-medium text-card-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-lg bg-primary/10 p-4">
                <FiCode className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Clean Code</h3>
              <p className="mt-2 text-muted-foreground">읽기 쉽고 유지보수가 용이한 코드를 작성합니다</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-lg bg-primary/10 p-4">
                <FiLayout className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Responsive Design</h3>
              <p className="mt-2 text-muted-foreground">모든 디바이스에서 완벽한 사용자 경험을 제공합니다</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 rounded-lg bg-primary/10 p-4">
                <FiDatabase className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">Full Stack</h3>
              <p className="mt-2 text-muted-foreground">프론트엔드부터 백엔드까지 전체 스택을 다룹니다</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
