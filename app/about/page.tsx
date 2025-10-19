import { Button } from "@/components/ui/button"
import { FiDownload } from "react-icons/fi"

export default function AboutPage() {
  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">About Me</h1>

        <div className="mt-10 space-y-8 text-lg leading-relaxed text-muted-foreground">
          <p>
            안녕하세요! 정보보호학과 22학번 양유상입니다. 과제할때 고생 많이 했습니다
          </p>

          <p>
            Next.js, React, TypeScript를 주로 사용하여 현재 개인 포트폴리오 웹사이트를 개발했습니다
          </p>

          <div className="border-l-4 border-primary pl-6">
            <p className="text-foreground">
              "좋은 학점은 A+을 받는것 입니다. 항상 노력하겠습니다."
            </p>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">학력 및 경력</h2>
          <div className="mt-6 space-y-6">
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground">정보보호학 전공</h3>
                  <p className="mt-1 text-muted-foreground">중부대학교</p>
                </div>
                <span className="text-sm text-muted-foreground">2022 - 2024</span>
              </div>
              <p className="mt-4 text-muted-foreground">
                다양한 학점을 받으며 다양한 성적을 만들었습니다.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground">편의점 알바</h3>
                  <p className="mt-1 text-muted-foreground">최저시급</p>
                </div>
                <span className="text-sm text-muted-foreground">2021 - 2023</span>
              </div>
              <p className="mt-4 text-muted-foreground">
                야간 근무는 항상 힘들고 할게 없습니다
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <Button size="lg">
            <FiDownload className="mr-2 h-4 w-4" />
            이력서 다운로드
          </Button>
        </div>
      </div>
    </div>
  )
}
