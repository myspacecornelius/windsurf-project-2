import MidiWriter from 'midi-writer-js';

// Convert note name to MIDI format (e.g., "C4" -> "C4")
function formatNoteForMidi(note) {
    // midi-writer-js accepts notes in format like "C4", "D#5", etc.
    return note;
}

// Export progression to MIDI file
export function exportToMidi(progression, options = {}) {
    const {
        filename = 'chord-progression',
        noteDuration = '1', // whole note
        velocity = 80
    } = options;

    // Create a new track
    const track = new MidiWriter.Track();

    // Set tempo (optional)
    track.setTempo(80);

    // Add each chord as a note event
    progression.forEach((chordData) => {
        const notes = chordData.notes.map(formatNoteForMidi);

        const noteEvent = new MidiWriter.NoteEvent({
            pitch: notes,
            duration: noteDuration,
            velocity: velocity
        });

        track.addEvent(noteEvent);
    });

    // Generate the MIDI file
    const write = new MidiWriter.Writer(track);

    // Create download link
    const dataUri = write.dataUri();

    // Trigger download
    const link = document.createElement('a');
    link.href = dataUri;
    link.download = `${filename}.mid`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return dataUri;
}

// Get MIDI data without downloading (for preview or other uses)
export function getMidiData(progression, options = {}) {
    const {
        noteDuration = '1',
        velocity = 80
    } = options;

    const track = new MidiWriter.Track();
    track.setTempo(80);

    progression.forEach((chordData) => {
        const notes = chordData.notes.map(formatNoteForMidi);

        const noteEvent = new MidiWriter.NoteEvent({
            pitch: notes,
            duration: noteDuration,
            velocity: velocity
        });

        track.addEvent(noteEvent);
    });

    const write = new MidiWriter.Writer(track);
    return write.dataUri();
}
