from agents.pro_agent import generate_pro_argument
from agents.con_agent import generate_con_argument
from agents.judge_agent import judge_debate


def run_debate(topic: str) -> dict:
    # PRO
    pro_argument = generate_pro_argument(topic)
    print("✅ PRO ready")

    # CON
    con_argument = generate_con_argument(topic)
    print("✅ CON ready")

    # JUDGE
    verdict, reasoning = judge_debate(topic, pro_argument, con_argument)
    print("⚖️ JUDGE ready")

    return {
        "topic": topic,
        "pro_argument": pro_argument,
        "con_argument": con_argument,
        "judge_verdict": verdict,
        "judge_reasoning": reasoning
    }
