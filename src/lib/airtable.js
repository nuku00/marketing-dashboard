const BASE_URL = 'https://api.airtable.com/v0'
const TOKEN = import.meta.env.VITE_AIRTABLE_TOKEN

export async function fetchAirtable({ baseId, table, view }) {
  const url = new URL(`${BASE_URL}/${baseId}/${table}`)

  if (view) {
    url.searchParams.append('view', view)
  }

  const resp = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${TOKEN}`
    }
  })

  const data = await resp.json()

  return (data.records || []).map(r => ({
    id: r.id,
    ...r.fields
  }))
}