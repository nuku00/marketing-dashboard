const BASE_URL = "https://api.airtable.com/v0";

export default async function handler(req, res) {
  const { baseId, table, view } = req.query;

  const token = process.env.AIRTABLE_TOKEN;

  if (!token) {
    return res.status(500).json({ error: "Missing Airtable token" });
  }

  const url = new URL(`${BASE_URL}/${baseId}/${table}`);

  if (view) {
    url.searchParams.append("view", view);
  }

  const response = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  return res.status(response.ok ? 200 : response.status).json(
    (data.records || []).map((r) => ({
      id: r.id,
      ...r.fields,
    }))
  );
}
