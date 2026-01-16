from agents.ollama_client import generate_text

def generate_con_argument(topic: str) -> str:
    prompt = f"""
Argue STRONGLY against the topic below.
Be logical, structured, and concise.

Topic:
{topic}
"""
    return generate_text(prompt)
