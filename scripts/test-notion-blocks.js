const fetch = require('node-fetch')

// 🚨 하드코딩된 토큰을 제거하고 환경 변수가 없는 경우 에러를 발생시킵니다.
const TOKEN = process.env.NOTION_API_KEY

// 환경 변수 검증 추가:
if (!TOKEN) {
  console.error(
    '🚫 NOTION_API_KEY 환경 변수가 설정되지 않았습니다. .env.local 파일을 확인하세요.'
  )
  process.exit(1)
}

;(async () => {
  try {
    const res = await fetch(
      'https://api.notion.com/v1/blocks/261f11c9d2858085a3e2eacb955200f0/children',
      {
        headers: {
          Authorization: 'Bearer ' + TOKEN,
          'Notion-Version': '2022-06-28',
        },
      }
    )
    console.log('STATUS', res.status)
    const body = await res.json()
    console.log('RESULTS', body.results?.length)
    console.log(
      body.results?.slice(0, 5).map((b) => ({ id: b.id, type: b.type }))
    )
  } catch (e) {
    console.error('ERR', e.message)
  }
})()
