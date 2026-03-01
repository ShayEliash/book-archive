import { axiosClient } from "./axiosClient";
import type { Book, BookCreate, BookUpdate } from "../types/book";

const RESOURCE = "/books";

export async function getBooks(): Promise<Book[]> {
    const res = await axiosClient.get<Book[]>(RESOURCE);
    return res.data;
}

export async function createBook(payload: BookCreate): Promise<Book> {
    const res = await axiosClient.post<Book>(RESOURCE, payload);
    return res.data;
}

export async function updateBook(id: string, payload: BookUpdate): Promise<Book> {
    const res = await axiosClient.put<Book>(`${RESOURCE}/${id}`, payload);
    return res.data;
}

export async function deleteBook(id: string): Promise<void> {
    await axiosClient.delete(`${RESOURCE}/${id}`);
}