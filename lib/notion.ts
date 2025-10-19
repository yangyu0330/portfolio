// Lightweight Notion helpers using fetch so we don't rely on SDK internals/version differences.
const NOTION_TOKEN = process.env.NOTION_API_KEY
if (!NOTION_TOKEN) {
  throw new Error(
    'NOTION_API_KEY environment variable is required. Please set it in .env.local'
  )
}
const NOTION_VERSION = '2022-06-28'
const API_BASE = 'https://api.notion.com/v1'

async function notionFetch(
  path: string,
  opts: { method?: string; body?: any } = {}
) {
  const url = `${API_BASE}${path}`
  const res = await fetch(url, {
    method: opts.method || 'GET',
    headers: {
      Authorization: `Bearer ${NOTION_TOKEN}`,
      'Notion-Version': NOTION_VERSION,
      'Content-Type': 'application/json',
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  })
  const text = await res.text()
  let body: any = null
  try {
    body = text ? JSON.parse(text) : null
  } catch (e) {
    body = text
  }
  if (!res.ok) {
    const err: any = new Error(
      body?.message || `Notion API error: ${res.status}`
    )
    err.status = res.status
    err.body = body
    throw err
  }
  return body
}

export async function getPage(
  pageId: string = '261f11c9d2858085a3e2eacb955200f0'
) {
  return notionFetch(`/pages/${pageId}`)
}

export async function getPageBlocks(
  pageId: string = '261f11c9d2858085a3e2eacb955200f0'
) {
  return notionFetch(`/blocks/${pageId}/children`, { method: 'GET' })
}

// Retrieve a human-friendly page title for a page id (returns undefined if not available)
export async function getPageTitle(pageId: string) {
  try {
    const page = await notionFetch(`/pages/${pageId}`, { method: 'GET' })
    // Notion page title can be in page.properties.title.title[0].plain_text or page.properties.Name.title etc.
    // Try common variations safely.
    const props = page?.properties || {}
    const keys = Object.keys(props)
    for (const k of keys) {
      const v = props[k]
      if (
        v &&
        v.type === 'title' &&
        Array.isArray(v.title) &&
        v.title.length > 0
      ) {
        return v.title.map((p: any) => p.plain_text).join('')
      }
      if (
        v &&
        v.type === 'rich_text' &&
        Array.isArray(v.rich_text) &&
        v.rich_text.length > 0
      ) {
        return v.rich_text.map((p: any) => p.plain_text).join('')
      }
    }
    // fallback: if the page has 'properties' missing common patterns, try the 'page' object title fields
    if (page?.object === 'page' && page?.id) {
      // sometimes the API returns a 'cover' or 'icon' but not a direct title; return undefined then.
      return undefined
    }
  } catch (e) {
    // swallow errors and return undefined so callers can fallback to id
    return undefined
  }
}

export default { getPage, getPageBlocks, getPageTitle }
