const $ = (id) => document.getElementById(id);
let editingId = null;

async function api(url, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    headers: body && { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  const data = res.status === 204 ? null : await res.json();
  $('message').textContent = res.ok ? '' : `${res.status}: ${data.error}`;
  return res.ok ? { data } : null;
}

function button(label, onClick) {
  const el = document.createElement('button');
  el.textContent = label;
  el.onclick = onClick;
  return el;
}

async function load() {
  const result = await api(`/api/books?search=${encodeURIComponent($('search').value)}`);
  if (!result) return;
  $('list').replaceChildren(...result.data.map((book) => {
    const li = document.createElement('li');
    li.className = book.available ? '' : 'lent';
    const text = document.createElement('span');
    text.textContent = `${book.title}, ${book.author} (${book.available ? 'available' : 'lent out'})`;
    li.append(text, button('Edit', () => {
      editingId = book.id;
      $('title').value = book.title;
      $('author').value = book.author;
      $('available').checked = book.available;
      $('save').textContent = 'Save changes';
    }), button('Delete', async () => {
      const done = await api(`/api/books/${book.id}`, 'DELETE');
      if (done) load(); // on 404 the message stays visible
    }));
    return li;
  }));
}

$('form').onsubmit = async (event) => {
  event.preventDefault();
  const body = { title: $('title').value, author: $('author').value, available: $('available').checked };
  const url = editingId ? `/api/books/${editingId}` : '/api/books';
  if (await api(url, editingId ? 'PUT' : 'POST', body)) {
    $('form').reset();
    load();
  }
};
$('form').onreset = () => { editingId = null; $('save').textContent = 'Add book'; };
$('search').oninput = load;
load();
