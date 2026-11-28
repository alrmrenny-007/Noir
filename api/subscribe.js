// Saves a newsletter email address.
const { sql } = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const email = String((req.body || {}).email || '').trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 200) return res.status(400).json({ error: 'Please enter a valid email' });
  try {
    await sql`CREATE TABLE IF NOT EXISTS subscribers (email TEXT PRIMARY KEY, created_at TIMESTAMPTZ DEFAULT now())`;
    await sql`INSERT INTO subscribers (email) VALUES (${email}) ON CONFLICT DO NOTHING`;
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Could not subscribe. Please try again.' });
  }
};
