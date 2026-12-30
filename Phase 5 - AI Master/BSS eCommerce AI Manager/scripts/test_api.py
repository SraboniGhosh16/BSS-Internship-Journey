import os
from dotenv import load_dotenv
from google import genai

# Load environment variables from .env
load_dotenv()

# Get API key
api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise ValueError("GEMINI_API_KEY not found in .env")

# Initialize Gemini client
client = genai.Client(api_key=api_key)    # genai.Client is a client class provided by Google's SDK
# A client is an object that gives our Python application access to the API's functionality

# Send a simple test prompt
response = client.models.generate_content(
    model="gemini-3.5-flash-lite",
    contents="Reply with exactly: Gemini API connection successful!"
)

print(response.text)


# Get input from the user
user_input = input("You: ")

# Send the input to Gemini
response = client.models.generate_content(
    model="gemini-3.5-flash-lite",
    contents=f"""Answer the following question in a maximum of two sentences.
    Be clear and concise.
    User question: {user_input}"""
)

# Display Gemini's response
print("Gemini:", response.text)