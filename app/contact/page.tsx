'use client'

import type React from 'react'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { FiGithub, FiMail } from 'react-icons/fi'
import { useToast } from '@/hooks/use-toast'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        toast({
          title: '메시지 전송 완료',
          description:
            '문의가 성공적으로 접수되었습니다. 빠른 시일 내에 답변드리겠습니다.',
        })
        setFormData({ name: '', email: '', message: '' })
      } else {
        toast({
          title: '전송 실패',
          description: data.error || '메시지 전송에 실패했습니다.',
          variant: 'destructive',
        })
      }
    } catch (error) {
      console.error('[v0] Contact form error:', error)
      toast({
        title: '오류 발생',
        description: '서버 오류가 발생했습니다. 나중에 다시 시도해주세요.',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="px-6 py-16 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Contact
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          프로젝트 문의나 협업 제안이 있으시면 언제든 연락주세요.
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">이름</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="홍길동"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="email">이메일</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="message">메시지</Label>
                <Textarea
                  id="message"
                  placeholder="문의 내용을 입력해주세요..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  rows={6}
                  className="mt-2"
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? '전송 중...' : '메시지 보내기'}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-foreground">연락처</h2>
            <div className="mt-6 space-y-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <FiMail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <a
                    href="mailto:andyworld33@gmail.com"
                    className="text-muted-foreground hover:text-primary"
                  >
                    andyworld33@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <FiGithub className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">GitHub</p>
                  <a
                    href="https://github.com/yangyu0330"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary"
                  >
                    github.com/yangyu0330
                  </a>
                </div>
              </div>

              {/* LinkedIn and Twitter removed as requested */}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
