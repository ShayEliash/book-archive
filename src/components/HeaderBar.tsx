import { TextInput, Button } from "flowbite-react";

type Props = {
    search: string;
    onSearchChange: (v: string) => void;
    onAddClick: () => void;
};

export function HeaderBar({ search, onSearchChange, onAddClick }: Props) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h1 className="text-2xl font-bold">My Book Archive</h1>
            </div>

            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
                <TextInput
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by book title..."
                    className="sm:w-72"
                />
                <Button onClick={onAddClick} className="sm:whitespace-nowrap">
                    Add Book
                </Button>
            </div>
        </div>
    );
}