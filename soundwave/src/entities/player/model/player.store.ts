import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

import type { Track } from '../../track/model/types';

export const usePlayerStore = defineStore('player', () => {
    const queue = ref<Track[]>([]);
    const currentTrack = ref<Track | null>(null);
    const isPlaying = ref(false);
    const currentTime = ref(0);

    const currentTrackIndex = computed(() => {
        if (!currentTrack.value) {
            return -1;
        }

        return queue.value.findIndex(
            (track) => track.id === currentTrack.value?.id,
        );
    });

    function playQueue(tracks: Track[], selectedTrack: Track = tracks[0]) {
        queue.value = tracks;
        currentTrack.value = selectedTrack ?? null;
        currentTime.value = 0;
        isPlaying.value = Boolean(selectedTrack);
    }

    function selectTrack(track: Track) {
        currentTrack.value = track;
        currentTime.value = 0;
        isPlaying.value = true;
    }

    function togglePlay() {
        if (!currentTrack.value) {
            return;
        }

        isPlaying.value = !isPlaying.value;
    }

    function nextTrack() {
        if (!queue.value.length) {
            return;
        }

        const nextIndex =
            (currentTrackIndex.value + 1) % queue.value.length;

        selectTrack(queue.value[nextIndex]);
    }

    function previousTrack() {
        if (!queue.value.length || currentTrackIndex.value === -1) {
            return;
        }

        if (currentTime.value > 3) {
            currentTime.value = 0;
            return;
        }

        const previousIndex =
            (currentTrackIndex.value - 1 + queue.value.length) %
            queue.value.length;

        selectTrack(queue.value[previousIndex]);
    }

    return {
        queue,
        currentTrack,
        isPlaying,
        currentTime,
        currentTrackIndex,

        playQueue,
        selectTrack,
        togglePlay,
        nextTrack,
        previousTrack,
    };
});