import type { Track } from "../../track/model/types.ts"

export interface Playlist {
    id: number;
    title: string;
    description: string;
    cover: string;
    tracks: Track[];
}