import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

MODEL = "llama-3.3-70b-versatile"  # active + stable

def ask_ai(
    question: str,
    disease: str | None = None,
    severity: str | None = None,
    report: str | None = None,
):
    system_prompt = "You are a medical assistant. Answer clearly and responsibly."

    context = ""
    if disease and severity:
        context += f"\nDisease: {disease}\nSeverity: {severity}\n"
    if report:
        context += f"\nPrevious diagnosis summary:\n{report}\n"

    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": context + "\nUser question:\n" + question},
    ]

    response = client.chat.completions.create(
        model=MODEL,
        messages=messages,
        temperature=0.4,
        max_tokens=600,
    )

    return response.choices[0].message.content
