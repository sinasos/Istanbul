export default function handler(req, res) {
  const data = {
    time: new Date().toISOString(),
    ip: req.headers['x-forwarded-for'] || req.socket.remoteAddress,
    lat: req.query.lat || null,
    lon: req.query.lon || null,
    error: req.query.error || null
  };
  
  console.log(data); // موقعیت و IP در لاگ‌های Vercel

  res.status(200).send('OK');
}