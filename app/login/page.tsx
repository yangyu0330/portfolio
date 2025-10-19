import { SignIn } from "@clerk/nextjs"

export default function LoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-200px)] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <h1 className="mb-8 text-center text-3xl font-bold text-foreground">로그인</h1>
        <SignIn
          appearance={{
            elements: {
              rootBox: "mx-auto",
              card: "bg-card shadow-lg",
            },
          }}
          routing="path"
          path="/login"
          signUpUrl="/login"
          afterSignInUrl="/dashboard"
        />
      </div>
    </div>
  )
}
