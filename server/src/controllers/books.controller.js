import * as Book from '../models/books.model.js';

const missing = (res) => res.status(404).json({ error: 'Book not found' });

export function list(req, res) {
  const { search, limit } = req.query;
  if (search !== undefined && typeof search !== 'string') {
    return res.status(400).json({ error: 'search must be a single value' });
  }
  if (limit !== undefined && !(Number.isInteger(Number(limit)) && Number(limit) > 0)) {
    return res.status(400).json({ error: 'limit must be a positive integer' });
  }
  res.json(Book.findAll({ search, limit: limit && Number(limit) }));
}

export function getOne(req, res) {
  const book = Book.findById(req.bookId);
  if (!book) return missing(res);
  res.json(book);
}

export function create(req, res) {
  res.status(201).json(Book.insert(req.book));
}

export function update(req, res) {
  const book = Book.replace(req.bookId, req.book);
  if (!book) return missing(res);
  res.json(book);
}

export function remove(req, res) {
  if (!Book.destroy(req.bookId)) return missing(res);
  res.status(204).end();
}
