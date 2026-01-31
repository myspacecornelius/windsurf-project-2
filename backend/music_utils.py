"""
Music utility functions for transposition and difficulty adjustment
"""

import re
from typing import List, Tuple

class MusicUtils:
    
    # Chromatic scale for transposition
    CHROMATIC_SCALE = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
    
    # String tunings (standard tuning)
    STANDARD_TUNING = {
        'e': 64,  # E4
        'B': 59,  # B3
        'G': 55,  # G3
        'D': 50,  # D3
        'A': 45,  # A2
        'E': 40   # E2
    }

def transpose_tab(tab_content: str, from_key: str, to_key: str) -> str:
    """Transpose tablature from one key to another"""
    
    # Calculate semitone difference
    from_idx = MusicUtils.CHROMATIC_SCALE.index(from_key)
    to_idx = MusicUtils.CHROMATIC_SCALE.index(to_key)
    semitone_diff = to_idx - from_idx
    
    if semitone_diff == 0:
        return tab_content
    
    lines = tab_content.split('\n')
    transposed_lines = []
    
    for line in lines:
        if '|' in line and any(string in line[:2] for string in ['e', 'B', 'G', 'D', 'A', 'E']):
            # This is a tab line
            transposed_line = _transpose_tab_line(line, semitone_diff)
            transposed_lines.append(transposed_line)
        else:
            # Keep non-tab lines as is
            transposed_lines.append(line)
    
    return '\n'.join(transposed_lines)

def _transpose_tab_line(line: str, semitones: int) -> str:
    """Transpose a single tab line"""
    
    def transpose_fret(match):
        fret = int(match.group(1))
        techniques = match.group(2) if match.group(2) else ''
        new_fret = max(0, min(24, fret + semitones))  # Keep within 0-24 fret range
        return str(new_fret) + techniques
    
    # Pattern to match fret numbers with optional techniques
    pattern = r'(\d+)([bhpr~\/\\]?)'
    transposed = re.sub(pattern, transpose_fret, line)
    
    return transposed

def adjust_difficulty(tab_content: str, target_difficulty: str) -> str:
    """Adjust the difficulty of tablature"""
    
    lines = tab_content.split('\n')
    adjusted_lines = []
    
    for line in lines:
        if '|' in line and any(string in line[:2] for string in ['e', 'B', 'G', 'D', 'A', 'E']):
            # This is a tab line
            if target_difficulty == "beginner":
                adjusted_line = _simplify_tab_line(line)
            elif target_difficulty == "advanced":
                adjusted_line = _complexify_tab_line(line)
            else:
                adjusted_line = line
            adjusted_lines.append(adjusted_line)
        else:
            adjusted_lines.append(line)
    
    return '\n'.join(adjusted_lines)

def _simplify_tab_line(line: str) -> str:
    """Simplify a tab line for beginners"""
    
    # Remove complex techniques
    simplified = line
    
    # Remove bends
    simplified = re.sub(r'(\d+)b\d+', r'\1', simplified)
    
    # Remove hammer-ons and pull-offs
    simplified = re.sub(r'(\d+)[hp](\d+)', r'\1-\2', simplified)
    
    # Remove vibrato
    simplified = re.sub(r'~', '', simplified)
    
    # Reduce high frets to lower positions
    def lower_fret(match):
        fret = int(match.group(0))
        if fret > 12:
            return str(fret - 12)
        elif fret > 7:
            return str(fret - 5)
        return str(fret)
    
    simplified = re.sub(r'\d+', lower_fret, simplified)
    
    return simplified

def _complexify_tab_line(line: str) -> str:
    """Add complexity to a tab line for advanced players"""
    
    import random
    
    complexified = line
    
    # Add techniques to some notes
    def add_technique(match):
        fret = match.group(0)
        if random.random() < 0.3:
            techniques = ['b', 'h', 'p', '~']
            tech = random.choice(techniques)
            
            if tech == 'b':
                # Add bend
                bend_amount = random.choice([1, 2, 3])
                return f"{fret}b{int(fret) + bend_amount}"
            elif tech in ['h', 'p']:
                # Add hammer-on or pull-off
                next_fret = int(fret) + random.choice([-2, -1, 1, 2])
                if 0 <= next_fret <= 24:
                    return f"{fret}{tech}{next_fret}"
            else:
                return fret + tech
        return fret
    
    # Apply to fret numbers
    complexified = re.sub(r'\d+', add_technique, complexified)
    
    return complexified

def get_chord_from_tab(tab_section: str) -> List[Tuple[str, int]]:
    """Extract chord information from a tab section"""
    
    chords = []
    lines = tab_section.strip().split('\n')
    
    string_notes = {}
    for line in lines:
        if '|' in line:
            string = line[0]
            if string in MusicUtils.STANDARD_TUNING:
                # Extract fret numbers
                content = line.split('|')[1] if '|' in line else ''
                frets = re.findall(r'\d+', content)
                if frets:
                    string_notes[string] = int(frets[0])
    
    # Convert to note names
    for string, fret in string_notes.items():
        midi_note = MusicUtils.STANDARD_TUNING[string] + fret
        note_name = _midi_to_note(midi_note)
        chords.append((note_name, fret))
    
    return chords

def _midi_to_note(midi_number: int) -> str:
    """Convert MIDI note number to note name"""
    note_names = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
    octave = (midi_number // 12) - 1
    note = note_names[midi_number % 12]
    return f"{note}{octave}"

def generate_backing_track_info(key: str, tempo: int, style: str) -> dict:
    """Generate information for a backing track"""
    
    # Define chord progressions for different styles
    progressions = {
        "hendrix": {
            "E": ["E7#9", "G", "A", "E7#9"],  # Hendrix chord with extensions
            "G": ["G7", "Bb", "C", "G7"],
            "A": ["A7", "C", "D", "A7"]
        },
        "srv": {
            "E": ["E7", "A7", "E7", "B7", "A7", "E7"],  # 12-bar blues
            "G": ["G7", "C7", "G7", "D7", "C7", "G7"],
            "A": ["A7", "D7", "A7", "E7", "D7", "A7"]
        }
    }
    
    # Get progression for the key and style
    style_progressions = progressions.get(style, progressions["srv"])
    progression = style_progressions.get(key, style_progressions["E"])
    
    # Define rhythm patterns
    rhythm_patterns = {
        "shuffle": "1-and-2-and-3-and-4-and",
        "straight": "1-2-3-4",
        "swing": "1-a-2-a-3-a-4-a"
    }
    
    rhythm = "shuffle" if style == "srv" else "straight"
    
    return {
        "key": key,
        "tempo": tempo,
        "progression": progression,
        "rhythm": rhythm_patterns[rhythm],
        "time_signature": "4/4",
        "measures": len(progression),
        "style_notes": {
            "hendrix": "Use Fender Stratocaster tone, slight overdrive, chorus effect",
            "srv": "Use thick Texas tone, tube overdrive, slight reverb"
        }.get(style, "Clean blues tone")
    }
