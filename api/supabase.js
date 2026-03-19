export default async function handler(req, res) {
    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/${req.query.table}`, {
      method: req.method,
      headers: {
        "apikey": process.env.SUPABASE_KEY,
        "Authorization": `Bearer ${process.env.SUPABASE_KEY}`,
        "Content-Type": "application/json"
      },
      body: req.method === "GET" ? null : JSON.stringify(req.body)
    });
  
    const data = await response.json();
    res.status(response.status).json(data);
  }