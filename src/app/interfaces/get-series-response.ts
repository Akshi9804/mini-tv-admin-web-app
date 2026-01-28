import { Series } from "./series";

export interface GetSeriesResponse {
    content: Series[];
    nextCursor: string;
    hasNext: boolean;
    size: number;
}
