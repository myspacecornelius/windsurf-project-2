// ============================================
// PROGRESSION STORAGE HELPERS
// Save/load progressions to localStorage
// ============================================

const STORAGE_KEY = 'fretcoach_progressions';

/**
 * Generate a unique ID for a progression
 */
export function generateId() {
    return `prog_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Get all saved progressions from localStorage
 * @returns {Array} Array of progression objects
 */
export function getAllProgressions() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error loading progressions:', error);
        return [];
    }
}

/**
 * Get a single progression by ID
 * @param {string} id - Progression ID
 * @returns {Object|null} Progression object or null
 */
export function getProgressionById(id) {
    const progressions = getAllProgressions();
    return progressions.find(p => p.id === id) || null;
}

/**
 * Save a new progression
 * @param {Object} progression - Progression data
 * @returns {Object} Saved progression with ID and timestamp
 */
export function saveProgression(progression) {
    const progressions = getAllProgressions();

    const newProgression = {
        id: generateId(),
        name: progression.name || `Progression ${progressions.length + 1}`,
        key: progression.key,
        mode: progression.mode,
        chords: progression.chords,
        bpm: progression.bpm || 120,
        timestamp: Date.now(),
        tags: progression.tags || [],
        favorite: false,
    };

    progressions.unshift(newProgression);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progressions));

    return newProgression;
}

/**
 * Update an existing progression
 * @param {string} id - Progression ID
 * @param {Object} updates - Fields to update
 * @returns {Object|null} Updated progression or null if not found
 */
export function updateProgression(id, updates) {
    const progressions = getAllProgressions();
    const index = progressions.findIndex(p => p.id === id);

    if (index === -1) return null;

    progressions[index] = {
        ...progressions[index],
        ...updates,
        updatedAt: Date.now(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(progressions));
    return progressions[index];
}

/**
 * Delete a progression by ID
 * @param {string} id - Progression ID
 * @returns {boolean} True if deleted, false if not found
 */
export function deleteProgression(id) {
    const progressions = getAllProgressions();
    const filtered = progressions.filter(p => p.id !== id);

    if (filtered.length === progressions.length) return false;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
}

/**
 * Toggle favorite status of a progression
 * @param {string} id - Progression ID
 * @returns {Object|null} Updated progression or null
 */
export function toggleFavorite(id) {
    const progressions = getAllProgressions();
    const index = progressions.findIndex(p => p.id === id);

    if (index === -1) return null;

    progressions[index].favorite = !progressions[index].favorite;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progressions));

    return progressions[index];
}

/**
 * Rename a progression
 * @param {string} id - Progression ID
 * @param {string} newName - New name
 * @returns {Object|null} Updated progression or null
 */
export function renameProgression(id, newName) {
    return updateProgression(id, { name: newName });
}

/**
 * Get favorite progressions
 * @returns {Array} Array of favorite progressions
 */
export function getFavorites() {
    return getAllProgressions().filter(p => p.favorite);
}

/**
 * Get recent progressions (last N)
 * @param {number} limit - Number of progressions to return
 * @returns {Array} Array of recent progressions
 */
export function getRecentProgressions(limit = 5) {
    return getAllProgressions()
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, limit);
}

/**
 * Search progressions by name or tags
 * @param {string} query - Search query
 * @returns {Array} Matching progressions
 */
export function searchProgressions(query) {
    const q = query.toLowerCase();
    return getAllProgressions().filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.tags.some(tag => tag.toLowerCase().includes(q)) ||
        p.key.toLowerCase().includes(q)
    );
}

/**
 * Export progression as JSON string
 * @param {string} id - Progression ID
 * @returns {string|null} JSON string or null
 */
export function exportProgression(id) {
    const progression = getProgressionById(id);
    if (!progression) return null;
    return JSON.stringify(progression, null, 2);
}

/**
 * Import progression from JSON string
 * @param {string} jsonString - JSON string
 * @returns {Object|null} Imported progression or null on error
 */
export function importProgression(jsonString) {
    try {
        const data = JSON.parse(jsonString);
        // Validate required fields
        if (!data.key || !data.mode || !data.chords) {
            throw new Error('Invalid progression format');
        }
        return saveProgression(data);
    } catch (error) {
        console.error('Error importing progression:', error);
        return null;
    }
}
