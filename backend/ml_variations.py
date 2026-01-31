"""
ML-based Lick Variation Generator
Uses Markov Chains to generate variations
"""

import markovify
import re
from typing import List, Optional
import random

class LickVariationGenerator:
    def __init__(self):
        # Initialize with common blues-rock patterns
        self.blues_patterns = self._load_blues_patterns()
        self.markov_model = self._build_markov_model()
        
    def markov_variation(self, original_tab: str, creativity: float = 0.7) -> str:
        """Generate variation using Markov Chain"""
        
        # Parse the tab into note sequences
        notes = self._parse_tab_to_notes(original_tab)
        
        if not notes:
            return original_tab
        
        # Build a Markov model from the input and known patterns
        combined_patterns = notes + self.blues_patterns
        text_model = markovify.Text(" ".join(combined_patterns), state_size=2)
        
        # Generate variations
        variations = []
        for _ in range(5):
            try:
                variation = text_model.make_sentence(max_overlap_ratio=1.0 - creativity)
                if variation:
                    variations.append(variation)
            except:
                continue
        
        if not variations:
            # Fallback: modify original with random variations
            return self._apply_random_variations(original_tab, creativity)
        
        # Convert back to tab format
        best_variation = max(variations, key=lambda x: self._score_variation(x, notes))
        return self._notes_to_tab(best_variation.split())
    
    def transformer_variation(self, original_tab: str, creativity: float = 0.7) -> str:
        """Generate variation using a simple pattern transformer"""
        
        # Parse tab
        notes = self._parse_tab_to_notes(original_tab)
        
        if not notes:
            return original_tab
        
        # Apply transformations based on creativity level
        transformed = []
        for i, note in enumerate(notes):
            if random.random() < creativity:
                # Apply transformation
                transform_type = random.choice(['transpose', 'ornament', 'rhythm', 'substitute'])
                transformed_note = self._apply_transformation(note, transform_type, notes, i)
                transformed.append(transformed_note)
            else:
                transformed.append(note)
        
        return self._notes_to_tab(transformed)
    
    def _parse_tab_to_notes(self, tab: str) -> List[str]:
        """Parse tablature into a sequence of notes/techniques"""
        notes = []
        lines = tab.strip().split('\n')
        
        # Extract notes from each string
        for line in lines:
            if '|' in line:
                # Remove string label and parse notes
                content = line.split('|', 1)[1] if '|' in line else line
                # Find all numbers and techniques
                pattern = r'(\d+[bhpr~]?|\-)'
                matches = re.findall(pattern, content)
                notes.extend([m for m in matches if m != '-'])
        
        return notes
    
    def _notes_to_tab(self, notes: List[str]) -> str:
        """Convert note sequence back to tab format"""
        # Distribute notes across strings for realistic tab
        strings = ['e', 'B', 'G', 'D', 'A', 'E']
        tab_lines = {s: [] for s in strings}
        
        for note in notes:
            # Determine best string for the note
            if note.replace('b', '').replace('h', '').replace('p', '').replace('r', '').replace('~', '').isdigit():
                fret = int(note.replace('b', '').replace('h', '').replace('p', '').replace('r', '').replace('~', ''))
                
                # Place on appropriate string based on fret position
                if fret <= 4:
                    string = random.choice(['E', 'A', 'D'])
                elif fret <= 9:
                    string = random.choice(['D', 'G', 'B'])
                else:
                    string = random.choice(['B', 'e'])
                
                tab_lines[string].append(note)
                
                # Add dashes to other strings
                for s in strings:
                    if s != string:
                        tab_lines[s].append('-' * len(note))
        
        # Build tab string
        result = []
        for string in strings:
            line = f"{string}|"
            if tab_lines[string]:
                line += "-".join(tab_lines[string])
            else:
                line += "-" * 16
            line += "|"
            result.append(line)
        
        return "\n".join(result)
    
    def _apply_transformation(self, note: str, transform_type: str, 
                            context: List[str], position: int) -> str:
        """Apply a specific transformation to a note"""
        
        if transform_type == 'transpose':
            # Transpose up or down
            if note.replace('b', '').replace('h', '').replace('p', '').replace('r', '').replace('~', '').isdigit():
                fret = int(note.replace('b', '').replace('h', '').replace('p', '').replace('r', '').replace('~', ''))
                shift = random.choice([-2, -1, 1, 2, 3, 5])  # Common intervals
                new_fret = max(0, min(22, fret + shift))
                return str(new_fret) + note[len(str(fret)):]
            
        elif transform_type == 'ornament':
            # Add techniques
            if note.isdigit():
                ornaments = ['b', 'h', 'p', '~']
                return note + random.choice(ornaments)
            
        elif transform_type == 'rhythm':
            # Add rhythmic variation (represented by repeated notes)
            if random.random() < 0.3:
                return note + "-" + note
            
        elif transform_type == 'substitute':
            # Substitute with blues scale note
            blues_scale = ['0', '3', '5', '6', '7', '10', '12', '15', '17', '18', '19']
            return random.choice(blues_scale)
        
        return note
    
    def _apply_random_variations(self, tab: str, creativity: float) -> str:
        """Apply random variations to a tab"""
        lines = tab.split('\n')
        varied_lines = []
        
        for line in lines:
            if '|' in line:
                parts = line.split('|')
                if len(parts) >= 2:
                    content = parts[1]
                    
                    # Apply random modifications
                    if random.random() < creativity:
                        # Add bends
                        content = re.sub(r'(\d+)', lambda m: m.group(1) + 'b' if random.random() < 0.3 else m.group(1), content)
                        # Add vibrato
                        content = re.sub(r'(\d+)', lambda m: m.group(1) + '~' if random.random() < 0.2 else m.group(1), content)
                    
                    varied_lines.append(f"{parts[0]}|{content}|" if len(parts) > 2 else f"{parts[0]}|{content}")
                else:
                    varied_lines.append(line)
            else:
                varied_lines.append(line)
        
        return '\n'.join(varied_lines)
    
    def _score_variation(self, variation: str, original: List[str]) -> float:
        """Score how good a variation is"""
        # Simple scoring based on similarity and musical rules
        score = 0.0
        
        # Check for blues scale notes
        blues_notes = {'0', '3', '5', '6', '7', '10', '12', '15', '17', '18', '19'}
        for note in variation.split():
            if note.replace('b', '').replace('h', '').replace('p', '').replace('r', '').replace('~', '') in blues_notes:
                score += 1.0
        
        # Penalize too much repetition
        if len(set(variation.split())) / max(len(variation.split()), 1) > 0.5:
            score += 2.0
        
        # Reward techniques
        techniques = variation.count('b') + variation.count('h') + variation.count('p') + variation.count('~')
        score += techniques * 0.5
        
        return score
    
    def _build_markov_model(self) -> markovify.Text:
        """Build a Markov model from blues patterns"""
        patterns_text = " ".join(self.blues_patterns)
        return markovify.Text(patterns_text, state_size=2)
    
    def _load_blues_patterns(self) -> List[str]:
        """Load common blues-rock patterns"""
        return [
            # Pentatonic runs
            "0 3 5 7 10 12",
            "12 10 7 5 3 0",
            "5 7b 5 3 0",
            "12b 10 12 10 7",
            
            # Blues scale licks
            "0 3 5 6 7 10",
            "12 10 7 6 5 3",
            "5b 3 0 3 5",
            "7 5 3 0 3b",
            
            # Hendrix-style
            "0 2h3 0 2h3 0",
            "7 9b 7 5 7",
            "12 14b 12 10 12",
            
            # SRV-style
            "0 3b 0 3 5 3 0",
            "10 12b 10 7 10",
            "15b 12 15 12 10",
            
            # Common bends and releases
            "5b7r5 3 0",
            "10b12r10 7 5",
            "15b17r15 12 10",
            
            # Hammer-ons and pull-offs
            "0h3p0 3h5p3",
            "5h7p5 7h10p7",
            "12h15p12 10h12p10"
        ]
