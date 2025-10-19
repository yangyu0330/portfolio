import { FiCode } from 'react-icons/fi'
import { getPageBlocks } from '@/lib/notion'

const NOTION_PAGE_URL = 'https://www.notion.so/261f11c9d2858085a3e2eacb955200f0'

export default async function SkillsPage() {
  const blocksRes = await getPageBlocks()
  const blocks = blocksRes?.results || []

  // Extract paragraph texts and child pages
  const paragraphs: string[] = []
  const childPages: { id: string; title?: string }[] = []

  for (const b of blocks) {
    if (!b || !b.type) continue
    if (b.type === 'paragraph') {
      const txt = (b.paragraph?.rich_text || [])
        .map((t: any) => t.plain_text)
        .join('')
      if (txt) paragraphs.push(txt)
    } else if (b.type === 'child_page') {
      childPages.push({ id: b.id, title: b.child_page?.title })
    }
  }

  // If child page titles are missing, try fetching human-friendly titles from Notion API
  if (childPages.length > 0) {
    const { getPageTitle } = await import('@/lib/notion')
    const titlePromises = childPages.map((cp) => getPageTitle(cp.id))
    const settled = await Promise.allSettled(titlePromises)
    for (let i = 0; i < settled.length; i++) {
      const res = settled[i]
      if (res.status === 'fulfilled' && (res as PromiseFulfilledResult<any>).value) {
        childPages[i].title = (res as PromiseFulfilledResult<any>).value
      }
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-2xl text-center mb-16">
        <div className="mb-8 flex justify-center">
          <div className="rounded-full bg-primary/10 p-4">
            <FiCode className="h-8 w-8 text-primary" />
          </div>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
          Skills
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          제가 보유한 기술 스택과 역량을 확인하세요.
        </p>
      </div>

      <div className="mx-auto max-w-6xl">
        <div className="rounded-lg border border-border bg-card overflow-hidden shadow-lg p-6">
          {paragraphs.length === 0 && childPages.length === 0 ? (
            <p className="text-center text-muted-foreground">
              Notion에서 항목을 불러올 수 없거나 데이터가 비어 있습니다.
            </p>
          ) : (
            <div>
              {paragraphs.length > 0 && (
                <div className="space-y-3">
                  {paragraphs.map((p) => (
                    <p key={p} className="text-foreground">
                      {p}
                    </p>
                  ))}
                </div>
              )}
              {childPages.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">
                    하위 페이지
                  </h3>
                  <ul className="space-y-2">
                    {childPages.map((cp) => (
                      <li key={cp.id}>
                        <a
                          href={`https://www.notion.so/${cp.id.replace(/-/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:underline"
                        >
                          {cp.title || cp.id}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {/* 전체 페이지로 이동하는 링크 (항상 표시) */}
              <div className="mt-6 text-center">
                <a
                  href={NOTION_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-sm font-medium text-primary hover:underline"
                >
                  Notion에서 전체 페이지 보기 →
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
