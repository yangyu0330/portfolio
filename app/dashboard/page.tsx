import { auth, currentUser } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FiUser, FiMail, FiCalendar } from "react-icons/fi"

export default async function DashboardPage() {
  const { userId } = await auth()

  if (!userId) {
    redirect("/login")
  }

  const user = await currentUser()

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Dashboard</h1>
        <p className="mt-4 text-lg text-muted-foreground">환영합니다, {user?.firstName || "사용자"}님!</p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FiUser className="h-5 w-5 text-primary" />
                사용자 정보
              </CardTitle>
              <CardDescription>계정 기본 정보</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">이름</p>
                <p className="text-lg font-medium text-foreground">
                  {user?.firstName} {user?.lastName}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">사용자 ID</p>
                <p className="text-sm font-mono text-foreground">{userId}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FiMail className="h-5 w-5 text-primary" />
                연락처
              </CardTitle>
              <CardDescription>이메일 정보</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">이메일</p>
                <p className="text-lg font-medium text-foreground">
                  {user?.emailAddresses[0]?.emailAddress || "이메일 없음"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FiCalendar className="h-5 w-5 text-primary" />
                가입 정보
              </CardTitle>
              <CardDescription>계정 생성일</CardDescription>
            </CardHeader>
            <CardContent>
              <div>
                <p className="text-sm text-muted-foreground">가입일</p>
                <p className="text-lg font-medium text-foreground">
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString("ko-KR") : "정보 없음"}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>빠른 링크</CardTitle>
              <CardDescription>주요 페이지로 이동</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <a href="/project">프로젝트 보기</a>
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                <a href="/blog">블로그 보기</a>
              </Button>
              {user?.emailAddresses[0]?.emailAddress === process.env.ADMIN_EMAIL && (
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <a href="/admin">관리자 페이지</a>
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
