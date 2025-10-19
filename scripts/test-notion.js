const { Client } = require('@notionhq/client')

// 🚨 하드코딩된 토큰 ('ntn_...') 부분을 제거합니다.
const notion = new Client({ auth: process.env.NOTION_API_KEY })

async function run() {
  // 환경 변수 확인 로직 추가 (선택적이지만 권장)
  if (!process.env.NOTION_API_KEY) {
    console.error('🚫 ERROR: NOTION_API_KEY 환경 변수가 설정되지 않았습니다.')
    process.exit(1)
  }

  try {
    // ... (나머지 코드 유지)
    const res = await notion.databases.query({
      database_id: '261f11c9d2858085a3e2eacb955200f0',
    })
    console.log('count', res.results.length)
    console.log(
      res.results
        .slice(0, 2)
        .map((r) => ({
          id: r.id,
          title:
            r.properties.Name?.title?.[0]?.plain_text ||
            r.properties.name?.title?.[0]?.plain_text ||
            null,
        }))
    )
  } catch (e) {
    console.error('ERROR', e.message)
    if (e.body) console.error('BODY:', e.body)
    process.exit(1)
  }
}

run()
