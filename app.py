from flask import Flask, render_template, request
from dotenv import load_dotenv
import requests
import os

load_dotenv()

app = Flask(__name__)

API_KEY = os.getenv("OPENROUTER_API_KEY")

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/get')
def get_bot_response():

    userText = request.args.get('msg')

    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "HTTP-Referer": "http://localhost:5000",
        "X-Title": "AI Assistant",
        "Content-Type": "application/json"
    }

    data = {
        "model": "openai/gpt-3.5-turbo",
        "messages": [
            {
                "role": "user",
                "content": userText
            }
        ]
    }

    try:

        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers=headers,
            json=data
        )

        result = response.json()

        if 'choices' in result:

            return result['choices'][0]['message']['content']

        else:

            return f"API Error: {result}"

    except Exception as e:

        return f"Error: {str(e)}"

if __name__ == '__main__':
    app.run(debug=True)