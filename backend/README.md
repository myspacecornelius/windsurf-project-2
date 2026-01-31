# Blues-Rock Tab Generator Backend

## Python Version Compatibility

This backend requires Python 3.8 - 3.12. Python 3.14 is not yet supported by all dependencies.

## Installation

### Option 1: Use Python 3.12 or earlier
```bash
# Check your Python version
python3 --version

# If you have Python 3.14, install Python 3.12 using Homebrew
brew install python@3.12

# Create virtual environment with Python 3.12
python3.12 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install -r requirements_minimal.txt
```

### Option 2: Minimal Installation (works with newer Python)
```bash
# Use the minimal requirements file
pip install -r requirements_minimal.txt
```

## Environment Setup

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Add your OpenAI API key to `.env`:
```
OPENAI_API_KEY=your_api_key_here
```

## Running the Server

```bash
# Activate virtual environment
source venv/bin/activate

# Start the FastAPI server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Or use the startup script:
```bash
chmod +x start.sh
./start.sh
```

## API Endpoints

- `POST /generate_tab` - Generate guitar tabs
- `POST /generate_variation` - Create AI variations
- `POST /transpose` - Transpose tabs between keys
- `GET /styles` - Get available playing styles
- `GET /keys` - Get available musical keys

## Features

The backend will work without an OpenAI API key by using mock data for testing.

### Core Features
- **Tab Generation**: Creates guitar tablature in Hendrix/SRV styles
- **Markov Variations**: Uses Markov chains for lick variations
- **Key Transposition**: Dynamically transpose tabs
- **Difficulty Scaling**: Adjust complexity levels

### Note on ML Features
The transformer-based variations require PyTorch which may not be compatible with Python 3.14. The Markov chain variations will still work.
