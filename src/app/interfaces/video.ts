export interface Video {
    id: string;
    seriesId: string;
    title: string;
    description: string;
    sequenceNumber: number;
    cdnUrl: string;
    thumbnail: string;
    status: string;
    deletionRequestedAt: number | null;
    createdAt: number;
    updatedAt: number;
}
