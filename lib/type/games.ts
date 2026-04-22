export type game = {
    id: number;
    developer: string;
    title: string;
    description: string;
    thumbnail_url: string;
    upload_at: string;
    categories: category[];
}

export type category = {
    id: number;
    name: string;
}

export type difficulty = {
    id: number;
    name: string;
}

export type gameUpload = {
    title: string;
    description: string;
    category_id: number[];
    difficulty_id: number | null;
    thumbnail: File | null;
    file: File | null;
}
