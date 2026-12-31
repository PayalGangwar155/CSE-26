const $ = (id) => document.getElementById(id);
let books = [];
let editingId = null;

async function api(url, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}

async function load() {
  books = await api('/books');
  render();
}

function el(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function render() {
  const term = $('search').value.toLowerCase();
  const shown = books.filter((b) => `${b.title} ${b.author}`.toLowerCase().includes(term));
  $('count').textContent = `${books.length} books, ${books.filter((b) => b.available).length} available`;
  $('list').replaceChildren(...shown.map((book) => {
    const li = el('li', '', book.available ? '' : 'out');
    const info = el('div', '');
    info.append(el('strong', book.title), el('span', `${book.author}, ${book.year}. ${book.available ? 'Available' : 'Issued'}`));
    const actions = el('div', '');
    const edit = el('button', 'Edit', 'ghost');
    const del = el('button', 'Delete', 'danger');
    edit.onclick = () => startEdit(book);
    del.onclick = () => remove(book);
    actions.append(edit, del);
    li.append(info, actions);
    return li;
  }));
  if (!shown.length) $('list').append(el('li', 'No books found. Add one using the form.'));
}

function startEdit(book) {
  editingId = book.id;
  $('title').value = book.title;
  $('author').value = book.author;
  $('year').value = book.year;
  $('available').checked = book.available;
  $('formTitle').textContent = 'Update book';
  $('save').textContent = 'Update book';
  $('cancel').hidden = false;
  $('title').focus();
}

function reset() {
  editingId = null;
  $('form').reset();
  $('formTitle').textContent = 'Add a book';
  $('save').textContent = 'Add book';
  $('cancel').hidden = true;
}

async function remove(book) {
  if (!confirm(`Delete "${book.title}"?`)) return;
  try {
    await api(`/books/${book.id}`, 'DELETE');
    if (editingId === book.id) reset();
    $('message').textContent = 'Book deleted';
    await load();
  } catch (err) {
    $('message').textContent = err.message;
  }
}

$('form').onsubmit = async (event) => {
  event.preventDefault();
  const body = {
    title: $('title').value,
    author: $('author').value,
    year: Number($('year').value),
    available: $('available').checked
  };
  try {
    await api(editingId ? `/books/${editingId}` : '/books', editingId ? 'PUT' : 'POST', body);
    $('message').textContent = editingId ? 'Book updated' : 'Book added';
    reset();
    await load();
  } catch (err) {
    $('message').textContent = err.message;
  }
};

$('cancel').onclick = reset;
$('search').oninput = render;
load().catch((err) => ($('message').textContent = err.message));
