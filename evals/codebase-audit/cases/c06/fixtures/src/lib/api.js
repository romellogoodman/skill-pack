export async function fetchBooks() {
  const response = await fetch('/api/books');
  if (!response.ok) {
    throw new Error(`Could not load the catalogue (${response.status})`);
  }
  const body = await response.json();
  return body.books;
}
