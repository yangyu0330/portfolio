const { Client } = require('@notionhq/client')

const notion = new Client({ auth: process.env.NOTION_API_KEY || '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' })

async function run() {
  try {
    const res = await notion.databases.query({ database_id: '261f11c9d2858085a3e2eacb955200f0' })
    console.log('count', res.results.length)
    console.log(res.results.slice(0,2).map(r => ({ id: r.id, title: (r.properties.Name?.title?.[0]?.plain_text || r.properties.name?.title?.[0]?.plain_text || null) })))
  } catch (e) {
    console.error('ERROR', e.message)
    if (e.body) console.error('BODY:', e.body)
    process.exit(1)
  }
}

run()
