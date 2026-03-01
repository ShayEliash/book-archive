import { useEffect, useMemo, useState } from "react";
import { Modal, ModalBody, ModalFooter, ModalHeader, Label, TextInput, Textarea, Button } from "flowbite-react";
import type { Book, BookCreate } from "../types/book";

type Props = {
    open: boolean;
    mode: "create" | "edit";
    initial?: Book | null;
    onClose: () => void;
    onSubmit: (payload: BookCreate) => Promise<void>;
};

type FormState = {
    title: string;
    author: string;
    description: string;
    coverImage: string;
    isFavorite: boolean;
};

export function BookFormModal({ open, mode, initial, onClose, onSubmit }: Props) {
    const defaultState: FormState = useMemo(
        () => ({
            title: "",
            author: "",
            description: "",
            coverImage: "",
            isFavorite: false,
        }),
        []
    );

    const [form, setForm] = useState<FormState>(defaultState);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!open) return;

        if (mode === "edit" && initial) {
            setForm({
                title: initial.title ?? "",
                author: initial.author ?? "",
                description: initial.description ?? "",
                coverImage: initial.coverImage ?? "",
                isFavorite: Boolean(initial.isFavorite),
            });
        } else {
            setForm(defaultState);
        }
        setError(null);
    }, [open, mode, initial, defaultState]);

    function update<K extends keyof FormState>(key: K, value: FormState[K]) {
        setForm((prev) => ({ ...prev, [key]: value }));
    }

    function validate(): string | null {
        if (!form.title.trim()) return "Title is required.";
        if (!form.author.trim()) return "Author is required.";
        if (!form.coverImage.trim()) return "Cover Image URL is required.";
        // basic URL sanity
        if (!/^https?:\/\//i.test(form.coverImage.trim())) return "Cover Image must be a valid http(s) URL.";
        return null;
    }

    async function handleSubmit() {
        const msg = validate();
        if (msg) {
            setError(msg);
            return;
        }

        setSaving(true);
        setError(null);

        try {
            await onSubmit({
                title: form.title.trim(),
                author: form.author.trim(),
                description: form.description.trim(),
                coverImage: form.coverImage.trim(),
                isFavorite: Boolean(form.isFavorite),
            });
            onClose();
        } catch (e: any) {
            setError(e?.message ?? "Failed to save. Please try again.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <Modal show={open} onClose={onClose}>
            <ModalHeader>
                {mode === "create" ? "Add a new book" : "Edit book"}
            </ModalHeader>

            <ModalBody>
                <div className="space-y-4">
                    {error && (
                        <div className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    <div>
                        <Label htmlFor="title" value="Title (required)" />
                        <TextInput
                            id="title"
                            value={form.title}
                            onChange={(e) => update("title", e.target.value)}
                            placeholder="e.g., The Hobbit"
                        />
                    </div>

                    <div>
                        <Label htmlFor="author" value="Author (required)" />
                        <TextInput
                            id="author"
                            value={form.author}
                            onChange={(e) => update("author", e.target.value)}
                            placeholder="e.g., J.R.R. Tolkien"
                        />
                    </div>

                    <div>
                        <Label htmlFor="cover" value="Cover Image URL (required)" />
                        <TextInput
                            id="cover"
                            value={form.coverImage}
                            onChange={(e) => update("coverImage", e.target.value)}
                            placeholder="https://..."
                        />
                        <p className="mt-1 text-xs text-gray-500">
                            Tip: try https://picsum.photos/200/300 for a random cover.
                        </p>
                    </div>

                    <div>
                        <Label htmlFor="desc" value="Short description" />
                        <Textarea
                            id="desc"
                            value={form.description}
                            onChange={(e) => update("description", e.target.value)}
                            rows={4}
                            placeholder="A short summary..."
                        />
                    </div>

                    <label className="flex items-center gap-2 text-sm">
                        <input
                            type="checkbox"
                            checked={form.isFavorite}
                            onChange={(e) => update("isFavorite", e.target.checked)}
                        />
                        Mark as favorite
                    </label>
                </div>
            </ModalBody>

            <ModalFooter>
                <Button onClick={handleSubmit} disabled={saving}>
                    {saving ? "Saving..." : "Save"}
                </Button>
                <Button color="gray" onClick={onClose} disabled={saving}>
                    Cancel
                </Button>
            </ModalFooter>
        </Modal>
    );
}