const fetch = require('node-fetch')
const TOKEN =
  process.env.NOTION_API_KEY ||
  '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'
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
