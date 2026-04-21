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
