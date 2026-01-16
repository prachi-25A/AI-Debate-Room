from agents.ollama_client import generate_text

def judge_debate(topic: str, pro: str, con: str):
    prompt = f"""
You are a neutral debate judge.

Topic:
{topic}

PRO Argument:
{pro}

CON Argument:
{con}

Decide the winner based ONLY on logic and argument quality.
Choose either PRO or CON.

Format:
Winner: PRO or CON
Reasoning: clear explanation
"""
    response = generate_text(prompt)

    lines = response.splitlines()
    winner = "PRO" if "PRO" in response.upper() else "CON"

    return winner, response




