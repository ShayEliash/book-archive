import { Card, Button } from "flowbite-react";
import type { Book } from "../types/book";

type Props = {
    book: Book;
    onEdit: (book: Book) => void;
    onDelete: (book: Book) => void;
    onToggleFavorite: (book: Book) => void;
};

export function BookCard({ book, onEdit, onDelete, onToggleFavorite }: Props) {
    return (
        <Card className="h-full">
            <div className="flex gap-4">
                <img
                    src={book.coverImage}
                    alt={book.title}
                    className="h-32 w-24 rounded object-cover"
                    loading="lazy"
                    onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = "https://picsum.photos/200/300";
                    }}
                />

                <div className="flex min-w-0 flex-1 flex-col">
                    <h3 className="truncate text-lg font-semibold">{book.title}</h3>
                    <p className="truncate text-sm text-gray-600">{book.author}</p>

                    <p className="mt-2 line-clamp-3 text-sm text-gray-700">
                        {book.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-4">
                        <div className="flex gap-2">
                            <Button size="xs" onClick={() => onEdit(book)}>
                                Edit
                            </Button>
                            <Button size="xs" color="failure" onClick={() => onDelete(book)}>
                                🗑️
                            </Button>
                        </div>

                        <button
                            onClick={() => onToggleFavorite(book)}
                            className="text-xl"
                            aria-label="toggle favorite"
                            title="Favorite"
                        >
                            <span className={book.isFavorite ? "text-red-500" : "text-gray-400"}>
                                ♥
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </Card>
    );
}