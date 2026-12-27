const isText = (v) => typeof v === 'string' && v.trim() !== '';

export default function validateBook(req, res, next) {
  const { title, author, available } = req.body ?? {};
  if (!isText(title)) return res.status(400).json({ error: 'title is required (text)' });
  if (!isText(author)) return res.status(400).json({ error: 'author is required (text)' });
  if (typeof available !== 'boolean') {
    return res.status(400).json({ error: 'available is required (true or false)' });
  }
  req.book = { title: title.trim(), author: author.trim(), available };
  next();
}
