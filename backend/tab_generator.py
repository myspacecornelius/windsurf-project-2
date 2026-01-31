"""
Tab Generator using OpenAI API
Generates guitar tablature and MusicXML in blues-rock styles
"""

import openai
import json
import asyncio
from typing import Dict, Optional
import xml.etree.ElementTree as ET

class TabGenerator:
    def __init__(self, api_key: str):
        self.client = openai.OpenAI(api_key=api_key) if api_key else None
        
    async def generate(self, style: str, key: str, tempo: int, 
                      difficulty: str, measures: int, include_solo: bool) -> Dict:
        """Generate tablature using OpenAI API"""
        
        # System prompt for generating blues-rock tabs
        system_prompt = f"""You are an expert guitar tablature generator specializing in blues-rock styles.
Generate authentic guitar tablature in the style of {'Jimi Hendrix' if style == 'hendrix' else 'Stevie Ray Vaughan'}.

Style characteristics:
- Hendrix: Use thumb-over-neck chords, double stops, octaves, and psychedelic embellishments
- SRV: Use Texas blues shuffles, powerful bends, aggressive vibrato, and open string licks

Output format requirements:
1. Valid ASCII tablature notation
2. Include timing markers (|---| for measures)
3. Use standard tab symbols: h=hammer-on, p=pull-off, b=bend, r=release, /=slide up, \\=slide down, ~=vibrato
4. Generate {measures} measures in {key} key at {tempo} BPM
5. Difficulty: {difficulty}
6. {'Include a solo section' if include_solo else 'Rhythm only, no solo'}

Return a JSON object with:
- "tablature": The complete tab as a string
- "musicxml": Basic MusicXML representation
- "techniques": List of techniques used
- "chord_progression": The underlying chord progression"""

        user_prompt = f"""Generate a {difficulty} level blues-rock guitar tab in {key} key, {tempo} BPM, 
{measures} measures long, in the style of {'Jimi Hendrix' if style == 'hendrix' else 'Stevie Ray Vaughan'}.
{'Include a solo section with signature licks.' if include_solo else 'Focus on rhythm playing only.'}"""

        if not self.client:
            # Return mock data if no API key
            return self._generate_mock_tab(style, key, tempo, difficulty, measures, include_solo)
        
        try:
            response = await asyncio.to_thread(
                self.client.chat.completions.create,
                model="gpt-4",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0.8,
                max_tokens=2000
            )
            
            result = json.loads(response.choices[0].message.content)
            
            # Ensure we have all required fields
            return {
                "tablature": result.get("tablature", self._generate_default_tab(key, measures)),
                "musicxml": result.get("musicxml", self._generate_basic_musicxml(key, tempo)),
                "metadata": {
                    "style": style,
                    "key": key,
                    "tempo": tempo,
                    "difficulty": difficulty,
                    "measures": measures,
                    "techniques": result.get("techniques", []),
                    "chord_progression": result.get("chord_progression", [])
                }
            }
        except Exception as e:
            print(f"OpenAI API error: {e}")
            return self._generate_mock_tab(style, key, tempo, difficulty, measures, include_solo)
    
    def _generate_mock_tab(self, style: str, key: str, tempo: int, 
                          difficulty: str, measures: int, include_solo: bool) -> Dict:
        """Generate mock tablature for testing without API"""
        
        # Blues licks patterns based on difficulty
        patterns = {
            "beginner": {
                "hendrix": [
                    "e|---0---3---0---|",
                    "B|---0---3---0---|",
                    "G|---0---4---0---|",
                    "D|---2---5---2---|",
                    "A|---2---5---2---|",
                    "E|---0---3---0---|"
                ],
                "srv": [
                    "e|---3---3---3---|",
                    "B|---3---3---3---|",
                    "G|---0---0---0---|",
                    "D|---0---0---0---|",
                    "A|---2---2---2---|",
                    "E|---3---3---3---|"
                ]
            },
            "intermediate": {
                "hendrix": [
                    "e|---8b10--8--5---|---5------------|",
                    "B|--------------8-|---8--5---------|",
                    "G|----------------|--------7b9--5--|",
                    "D|----------------|----------------|",
                    "A|----------------|----------------|",
                    "E|----------------|----------------|"
                ],
                "srv": [
                    "e|---12b14--12--10--8---|",
                    "B|---12b14--12--10--8---|",
                    "G|----------------------|",
                    "D|----------------------|",
                    "A|----------------------|",
                    "E|----------------------|"
                ]
            },
            "advanced": {
                "hendrix": [
                    "e|---15b17r15p12----12-15p12----12-------|",
                    "B|---------------15----------15----15b17-|",
                    "G|----------------------------------------|",
                    "D|----------------------------------------|",
                    "A|----------------------------------------|",
                    "E|----------------------------------------|"
                ],
                "srv": [
                    "e|---15b17~--15p12----12h15p12----------|",
                    "B|-----------------15----------15b17r15--|",
                    "G|---------------------------------------|",
                    "D|---------------------------------------|",
                    "A|---------------------------------------|",
                    "E|---------------------------------------|"
                ]
            }
        }
        
        # Select pattern based on style and difficulty
        pattern = patterns.get(difficulty, patterns["intermediate"]).get(style, patterns["intermediate"]["hendrix"])
        
        # Build complete tab
        tab_lines = []
        for string in pattern:
            line = string
            for _ in range(measures - 1):
                line += string.replace("e|", "").replace("B|", "").replace("G|", "").replace("D|", "").replace("A|", "").replace("E|", "")
            tab_lines.append(line)
        
        tablature = "\n".join(tab_lines)
        
        # Generate basic MusicXML
        musicxml = self._generate_basic_musicxml(key, tempo)
        
        return {
            "tablature": tablature,
            "musicxml": musicxml,
            "metadata": {
                "style": style,
                "key": key,
                "tempo": tempo,
                "difficulty": difficulty,
                "measures": measures,
                "techniques": ["bend", "vibrato", "hammer-on", "pull-off"] if difficulty != "beginner" else ["strumming"],
                "chord_progression": self._get_blues_progression(key)
            }
        }
    
    def _generate_default_tab(self, key: str, measures: int) -> str:
        """Generate a simple default tab"""
        tab = f"""
e|{'-' * (measures * 16)}|
B|{'-' * (measures * 16)}|
G|{'-' * (measures * 16)}|
D|{'-' * (measures * 16)}|
A|{'-' * (measures * 16)}|
E|{'-' * (measures * 16)}|
"""
        return tab.strip()
    
    def _generate_basic_musicxml(self, key: str, tempo: int) -> str:
        """Generate basic MusicXML structure"""
        root = ET.Element("score-partwise", version="3.1")
        
        # Add basic metadata
        work = ET.SubElement(root, "work")
        work_title = ET.SubElement(work, "work-title")
        work_title.text = f"Blues in {key}"
        
        # Add part list
        part_list = ET.SubElement(root, "part-list")
        score_part = ET.SubElement(part_list, "score-part", id="P1")
        part_name = ET.SubElement(score_part, "part-name")
        part_name.text = "Guitar"
        
        # Add part with basic measure
        part = ET.SubElement(root, "part", id="P1")
        measure = ET.SubElement(part, "measure", number="1")
        
        # Add attributes
        attributes = ET.SubElement(measure, "attributes")
        divisions = ET.SubElement(attributes, "divisions")
        divisions.text = "4"
        
        key_elem = ET.SubElement(attributes, "key")
        fifths = ET.SubElement(key_elem, "fifths")
        fifths.text = str(self._key_to_fifths(key))
        
        time = ET.SubElement(attributes, "time")
        beats = ET.SubElement(time, "beats")
        beats.text = "4"
        beat_type = ET.SubElement(time, "beat-type")
        beat_type.text = "4"
        
        # Add tempo
        direction = ET.SubElement(measure, "direction", placement="above")
        direction_type = ET.SubElement(direction, "direction-type")
        metronome = ET.SubElement(direction_type, "metronome")
        beat_unit = ET.SubElement(metronome, "beat-unit")
        beat_unit.text = "quarter"
        per_minute = ET.SubElement(metronome, "per-minute")
        per_minute.text = str(tempo)
        
        return ET.tostring(root, encoding="unicode")
    
    def _key_to_fifths(self, key: str) -> int:
        """Convert key to circle of fifths number"""
        fifths_map = {
            "C": 0, "G": 1, "D": 2, "A": 3, "E": 4, "B": 5,
            "F#": 6, "C#": 7, "F": -1, "Bb": -2, "Eb": -3,
            "Ab": -4, "Db": -5, "Gb": -6
        }
        return fifths_map.get(key, 0)
    
    def _get_blues_progression(self, key: str) -> list:
        """Get standard 12-bar blues progression in given key"""
        # Simple I-IV-V progression
        progressions = {
            "E": ["E7", "E7", "E7", "E7", "A7", "A7", "E7", "E7", "B7", "A7", "E7", "B7"],
            "A": ["A7", "A7", "A7", "A7", "D7", "D7", "A7", "A7", "E7", "D7", "A7", "E7"],
            "G": ["G7", "G7", "G7", "G7", "C7", "C7", "G7", "G7", "D7", "C7", "G7", "D7"],
        }
        return progressions.get(key, progressions["E"])
