export type Book = {
    id: string;
    title: string;
    author: string;
    description: string;
    coverImage: string;
    isFavorite: boolean;
};

export type BookCreate = Omit<Book, "id">;
export type BookUpdate = Partial<Omit<Book, "id">>;