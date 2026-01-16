from agents.ollama_client import generate_text

def generate_pro_argument(topic: str) -> str:
    prompt = f"""
Argue STRONGLY in favor of the topic below.
Be logical, structured, and concise.

Topic:
{topic}
"""
    return generate_text(prompt)
