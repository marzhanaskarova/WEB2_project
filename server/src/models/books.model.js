const books = [
  { id: 1, title: 'Dune', author: 'Frank Herbert', available: true },
  { id: 2, title: 'Emma', author: 'Jane Austen', available: false },
];
let nextId = 3;

export function findAll({ search, limit } = {}) {
  const term = search?.toLowerCase() ?? '';
  const found = books.filter((b) => `${b.title} ${b.author}`.toLowerCase().includes(term));
  return limit ? found.slice(0, limit) : found;
}

export const findById = (id) => books.find((b) => b.id === id);

export function insert(data) {
  const book = { id: nextId++, ...data };
  books.push(book);
  return book;
}

export function replace(id, data) {
  const book = findById(id);
  return book && Object.assign(book, data);
}

export function destroy(id) {
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) return false;
  books.splice(index, 1);
  return true;
}
