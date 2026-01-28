import { Video } from "./video";

export interface Series {
    id: string;
    creatorId: string;
    title: string;
    description: string;
    genres: string[];
    language: string;
    thumbnail: string;
    status: string;
    createdAt: number;
    updatedAt: number;
    videos: Video[];
}
