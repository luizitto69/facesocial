export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "GET") {
    return res.status(405).json({ error: "Método não permitido" });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;

  if (!url || !key) {
    return res.status(500).json({
      error: "Configuração do Supabase não encontrada"
    });
  }

  return res.status(200).json({
    supabaseUrl: url,
    supabaseKey: key
  });
}
