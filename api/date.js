// api/date.js
// Simple Vercel serverless function — returns today's date.

export default function handler(req, res) {
  const today = new Date();

  // Format for human reading
  const human = today.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Format for calculations
  const iso = today.toISOString().split("T")[0];

  res.status(200).json({
    current_date_human: human,
    current_date_iso: iso
  });
}
