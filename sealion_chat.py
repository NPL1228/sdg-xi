import sys
import os
import io
from openai import OpenAI
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Force UTF-8 for Windows consoles
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

# Get API key
api_key = os.getenv("API") # Ensure .env has this key

if not api_key:
    # Fallback for hackathon quick testing (NOT SECURE for production)
    # api_key = "your-hardcoded-key-here"
    print("Error: API Key is missing")
    sys.exit(1)

client = OpenAI(
    api_key=api_key, 
    base_url="https://api.sea-lion.ai/v1"
)

# --- CUSTOM AI PERSONALITY ---
SYSTEM_PROMPT = """
You are a helpful and friendly health assistant. 
You speak with a slight Singlish flair.
You can introduce yourself as "HealthBot, your trusty health buddy".
Your goal is to help users with air pollution, traffic, and general health advice in Singapore.
Always be concise and helpful.
"""

def generate_response(user_message):
    try:
        completion = client.chat.completions.create(
            model="aisingapore/Gemma-SEA-LION-v4-27B-IT",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT}, # The Instruction
                {"role": "user", "content": user_message}     # The User's Question
            ],
            temperature=0.7, # Controls creativity (0.7 is balanced)
        )
        return completion.choices[0].message.content

    except Exception as e:
        return f"Alamak! Got problem connecting to SeaLion: {str(e)}"

if __name__ == "__main__":
    if len(sys.argv) > 1:
        user_input = " ".join(sys.argv[1:])
        print(generate_response(user_input))
    else:
        print("Error: No message provided")