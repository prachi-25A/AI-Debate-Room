from agents.ollama_client import generate_text

def run_debate(topic: str) -> dict:
    # ---- PRO ----
    pro_prompt = f"""
Argue in favor of the topic below.
Give 3 clear points. Keep it concise.

Topic:
{topic}
"""
    pro_argument = generate_text(pro_prompt)

    # ---- CON ----
    con_prompt = f"""
Argue against the topic below.
Give 3 clear points. Keep it concise.

Topic:
{topic}
"""
    con_argument = generate_text(con_prompt)

    # ---- JUDGE ----
    judge_prompt = f"""
You are a neutral debate judge.

Rules:
- Choose either PRO or CON
- Judge only on argument quality
- Be unbiased
- End with a complete sentence

Topic:
{topic}

PRO Summary:
{pro_argument[:600]}

CON Summary:
{con_argument[:600]}

Format:
Winner: PRO or CON
Reasoning: short explanation
"""
    judge_output = generate_text(judge_prompt)

    # ---- PARSE WINNER ----
    winner = "PRO" if "PRO" in judge_output.upper() else "CON"

    return {
        "topic": topic,
        "pro_argument": pro_argument,
        "con_argument": con_argument,
        "judge_verdict": winner,
        "judge_reasoning": judge_output
    }
