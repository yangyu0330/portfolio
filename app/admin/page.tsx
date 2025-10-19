import { auth, currentUser } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FiGithub, FiFileText, FiSettings } from "react-icons/fi"

export default async function AdminPage() {
  const { userId } = await auth()
  const user = await currentUser()

  if (!userId) {
    redirect("/login")
  }

  // Check if user is admin
  const userEmail = user?.emailAddresses[0]?.emailAddress
  if (userEmail !== process.env.ADMIN_EMAIL) {
    redirect("/dashboard")
  }

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">관리자 페이지</h1>
        <p className="mt-4 text-lg text-muted-foreground">프로젝트와 블로그 콘텐츠를 관리할 수 있습니다.</p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FiGithub className="h-5 w-5 text-primary" />
                프로젝트 관리
              </CardTitle>
              <CardDescription>GitHub 레포지토리 관리</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">GitHub 레포지토리를 추가, 수정, 삭제할 수 있습니다.</p>
              <Button className="w-full">프로젝트 관리</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FiFileText className="h-5 w-5 text-primary" />
                사이트 설정
              </CardTitle>
              <CardDescription>전역 설정 관리</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">사이트 메타데이터 및 설정을 변경할 수 있습니다.</p>
              <Button className="w-full bg-transparent" variant="outline">
                설정 보기
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>관리자 정보</CardTitle>
            <CardDescription>현재 로그인된 관리자 계정</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div>
                <p className="text-sm text-muted-foreground">이름</p>
                <p className="text-lg font-medium text-foreground">
                  {user?.firstName} {user?.lastName}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">이메일</p>
                <p className="text-lg font-medium text-foreground">{userEmail}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
