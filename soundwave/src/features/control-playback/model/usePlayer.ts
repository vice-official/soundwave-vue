import type { Track } from '@/entities/track/model/types'
import { usePlayerStore } from "@/entities/player/model/player.store.ts"

export const toggleTrack = (track: Track) => {
    const playerStore = usePlayerStore();
    const currentTrack = playerStore.currentTrack;
    const selectTrack = playerStore.selectTrack;

    if (currentTrack === null) {
        return selectTrack(track);
    } else if (track.id === currentTrack.id) {
        return playerStore.togglePlay()
    } else if (track.id !== currentTrack.id) {
        return selectTrack(track);
    }
}