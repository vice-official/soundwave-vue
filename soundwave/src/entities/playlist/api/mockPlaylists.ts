
import type { Playlist } from '../model/types'
import { mockTracks } from '@/entities/track/api/mock-tracks'

export const mockPlaylists: Playlist[] = [
    {
        id: 1,
        title: 'Today’s Top Hits',
        description: 'Главные хиты этой недели',
        cover: '/images/playlists/playlist1.jpg',
        tracks: [mockTracks[0], mockTracks[1], mockTracks[2]],
    },
    {
        id: 2,
        title: 'Chill Hits',
        description: 'Музыка для спокойного вечера',
        cover: '/images/playlists/playlist2.jpg',
        tracks: [mockTracks[2], mockTracks[4], mockTracks[0]],
    },
    {
        id: 3,
        title: 'Rock Classics',
        description: 'Легендарные рок-хиты',
        cover: '/images/playlists/playlist3.jpg',
        tracks: [mockTracks[3], mockTracks[4], mockTracks[1]],
    },
    {
        id: 4,
        title: 'Electronic Rising',
        description: 'Лучшее из электронной музыки',
        cover: '/images/playlists/playlist4.jpg',
        tracks: [mockTracks[3], mockTracks[4], mockTracks[0]],
    },
    {
        id: 5,
        title: 'Late Night Drive',
        description: 'Идеальный саундтрек для ночных поездок',
        cover: '/images/playlists/playlist5.jpg',
        tracks: [mockTracks[0], mockTracks[2], mockTracks[4]],
    },
    {
        id: 6,
        title: 'Workout Energy',
        description: 'Музыка для максимальной энергии',
        cover: '/images/playlists/playlist6.jpg',
        tracks: [mockTracks[1], mockTracks[3], mockTracks[0]],
    },
]
