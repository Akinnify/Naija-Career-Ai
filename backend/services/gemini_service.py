
import os

from dotenv import load_dotenv
from google import genai


# Load environment variables from the backend .env file.
load_dotenv()

# Get Gemini configuration.
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")

# Check that the API key exists.
if not GEMINI_API_KEY:
    raise ValueError(
        "GEMINI_API_KEY is missing. Check your backend .env file."
    )

# Create the Gemini client.
client = genai.Client(api_key=GEMINI_API_KEY)


def generate_ai_response(prompt: str) -> str:
    """
    Send a prompt to Gemini and return its response.
    """

    response = client.models.generate_content(
        model=GEMINI_MODEL,
        contents=prompt,
    )

    if not response.text:
        raise ValueError("Gemini returned an empty response.")

    return response.text.strip()
