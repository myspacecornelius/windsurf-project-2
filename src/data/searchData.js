// Search data for autocomplete suggestions
// This will be expanded as more content is added

export const searchData = {
    songs: [
        { name: 'Wonderwall', artist: 'Oasis', type: 'song', path: '/tabs' },
        { name: 'Hotel California', artist: 'Eagles', type: 'song', path: '/tabs' },
        { name: 'Stairway to Heaven', artist: 'Led Zeppelin', type: 'song', path: '/tabs' },
        { name: 'Sweet Child O\' Mine', artist: 'Guns N\' Roses', type: 'song', path: '/tabs' },
        { name: 'Nothing Else Matters', artist: 'Metallica', type: 'song', path: '/tabs' },
        { name: 'Blackbird', artist: 'The Beatles', type: 'song', path: '/tabs' },
        { name: 'Wish You Were Here', artist: 'Pink Floyd', type: 'song', path: '/tabs' },
        { name: 'Hallelujah', artist: 'Jeff Buckley', type: 'song', path: '/tabs' },
        { name: 'Tears in Heaven', artist: 'Eric Clapton', type: 'song', path: '/tabs' },
        { name: 'Smoke on the Water', artist: 'Deep Purple', type: 'song', path: '/tabs' },
    ],
    chords: [
        { name: 'C Major', type: 'chord', path: '/chords/fretboard' },
        { name: 'G Major', type: 'chord', path: '/chords/fretboard' },
        { name: 'D Major', type: 'chord', path: '/chords/fretboard' },
        { name: 'A Minor', type: 'chord', path: '/chords/fretboard' },
        { name: 'E Minor', type: 'chord', path: '/chords/fretboard' },
        { name: 'F Major', type: 'chord', path: '/chords/fretboard' },
        { name: 'B Minor', type: 'chord', path: '/chords/fretboard' },
        { name: 'Cmaj7', type: 'chord', path: '/chords/fretboard' },
        { name: 'Am7', type: 'chord', path: '/chords/fretboard' },
        { name: 'Dm7', type: 'chord', path: '/chords/fretboard' },
    ],
    scales: [
        { name: 'Major Scale', type: 'scale', path: '/chords/fretboard' },
        { name: 'Minor Pentatonic', type: 'scale', path: '/chords/fretboard' },
        { name: 'Major Pentatonic', type: 'scale', path: '/chords/fretboard' },
        { name: 'Blues Scale', type: 'scale', path: '/chords/fretboard' },
        { name: 'Natural Minor', type: 'scale', path: '/chords/fretboard' },
        { name: 'Harmonic Minor', type: 'scale', path: '/chords/fretboard' },
        { name: 'Dorian Mode', type: 'scale', path: '/chords/fretboard' },
        { name: 'Mixolydian Mode', type: 'scale', path: '/chords/fretboard' },
    ],
    lessons: [
        { name: 'Beginner Guitar Basics', type: 'lesson', path: '/lessons' },
        { name: 'Open Chord Shapes', type: 'lesson', path: '/lessons' },
        { name: 'Barre Chord Mastery', type: 'lesson', path: '/lessons' },
        { name: 'Fingerpicking Fundamentals', type: 'lesson', path: '/lessons' },
        { name: 'Music Theory 101', type: 'lesson', path: '/lessons' },
        { name: 'Blues Guitar Techniques', type: 'lesson', path: '/lessons' },
        { name: 'Rock Rhythm Guitar', type: 'lesson', path: '/lessons' },
        { name: 'Jazz Chord Voicings', type: 'lesson', path: '/lessons' },
    ],
    tools: [
        { name: 'Metronome', type: 'tool', path: '/practice-tools/metronome' },
        { name: 'Chord Progression Generator', type: 'tool', path: '/' },
        { name: 'Fretboard Explorer', type: 'tool', path: '/chords/fretboard' },
        { name: 'AI Coach', type: 'tool', path: '/ai-coach' },
    ],
};

// Search function
export function searchAll(query) {
    if (!query || query.length < 2) return [];

    const lowerQuery = query.toLowerCase();
    const results = [];

    // Search songs
    searchData.songs.forEach(item => {
        if (item.name.toLowerCase().includes(lowerQuery) ||
            item.artist?.toLowerCase().includes(lowerQuery)) {
            results.push({ ...item, category: 'Songs' });
        }
    });

    // Search chords
    searchData.chords.forEach(item => {
        if (item.name.toLowerCase().includes(lowerQuery)) {
            results.push({ ...item, category: 'Chords' });
        }
    });

    // Search scales
    searchData.scales.forEach(item => {
        if (item.name.toLowerCase().includes(lowerQuery)) {
            results.push({ ...item, category: 'Scales' });
        }
    });

    // Search lessons
    searchData.lessons.forEach(item => {
        if (item.name.toLowerCase().includes(lowerQuery)) {
            results.push({ ...item, category: 'Lessons' });
        }
    });

    // Search tools
    searchData.tools.forEach(item => {
        if (item.name.toLowerCase().includes(lowerQuery)) {
            results.push({ ...item, category: 'Tools' });
        }
    });

    // Limit results
    return results.slice(0, 10);
}

// Get category icon color
export function getCategoryColor(category) {
    const colors = {
        Songs: 'text-orange-400',
        Chords: 'text-purple-400',
        Scales: 'text-green-400',
        Lessons: 'text-blue-400',
        Tools: 'text-amber-400',
    };
    return colors[category] || 'text-slate-400';
}
