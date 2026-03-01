import { useEffect, useMemo, useState } from "react";
import { Spinner, Button } from "flowbite-react";
import type { Book, BookCreate } from "./types/book";
import { getBooks, createBook, updateBook, deleteBook } from "./api/booksApi";
import { HeaderBar } from "./components/HeaderBar";
import { BookCard } from "./components/BookCard";
import { BookFormModal } from "./components/BookFormModal";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [selected, setSelected] = useState<Book | null>(null);

  const filteredBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return books;
    return books.filter((b) => b.title.toLowerCase().includes(q));
  }, [books, search]);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await getBooks();
      setBooks(data);
    } catch (e: any) {
      setError(e?.message ?? "Failed to load books.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openCreate() {
    setModalMode("create");
    setSelected(null);
    setModalOpen(true);
  }

  function openEdit(book: Book) {
    setModalMode("edit");
    setSelected(book);
    setModalOpen(true);
  }

  async function handleSubmit(payload: BookCreate) {
    if (modalMode === "create") {
      const created = await createBook(payload);
      setBooks((prev) => [created, ...prev]);
      return;
    }

    if (!selected) return;
    const updated = await updateBook(selected.id, payload);
    setBooks((prev) => prev.map((b) => (b.id === selected.id ? updated : b)));
  }

  async function handleDelete(book: Book) {
    const ok = confirm(`Delete "${book.title}"?`);
    if (!ok) return;

    // optimistic UI
    const prev = books;
    setBooks((cur) => cur.filter((b) => b.id !== book.id));

    try {
      await deleteBook(book.id);
    } catch (e: any) {
      setBooks(prev);
      alert(e?.message ?? "Delete failed.");
    }
  }

  async function handleToggleFavorite(book: Book) {
    const nextVal = !book.isFavorite;

    // optimistic UI
    setBooks((cur) =>
      cur.map((b) => (b.id === book.id ? { ...b, isFavorite: nextVal } : b))
    );

    try {
      await updateBook(book.id, { isFavorite: nextVal });
    } catch (e: any) {
      // rollback
      setBooks((cur) =>
        cur.map((b) => (b.id === book.id ? { ...b, isFavorite: book.isFavorite } : b))
      );
      alert(e?.message ?? "Failed to update favorite.");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl p-4 sm:p-8">
        <HeaderBar
          search={search}
          onSearchChange={setSearch}
          onAddClick={openCreate}
        />

        <div className="mt-6">
          {loading && (
            <div className="flex items-center gap-3 text-gray-700">
              <Spinner />
              <span>Loading books...</span>
            </div>
          )}

          {error && (
            <div className="rounded border border-red-200 bg-red-50 p-4 text-red-700">
              <div className="font-semibold">Something went wrong</div>
              <div className="text-sm">{error}</div>
              <Button className="mt-3" onClick={load}>
                Retry
              </Button>
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="mb-3 text-sm text-gray-600">
                Showing <b>{filteredBooks.length}</b> of <b>{books.length}</b> books
              </div>

              {filteredBooks.length === 0 ? (
                <div className="rounded bg-white p-6 text-gray-700 shadow-sm">
                  No books found. Try a different search or add a new one.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredBooks.map((book) => (
                    <BookCard
                      key={book.id}
                      book={book}
                      onEdit={openEdit}
                      onDelete={handleDelete}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <BookFormModal
          open={modalOpen}
          mode={modalMode}
          initial={selected}
          onClose={() => setModalOpen(false)}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
}