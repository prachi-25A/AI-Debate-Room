class DebateMemory:
    def __init__(self):
        self.history = []

    def save_round(self, topic, pro_argument, con_argument, verdict, reasoning):
        self.history.append({
            "topic": topic,
            "pro_argument": pro_argument,
            "con_argument": con_argument,
            "verdict": verdict,
            "reasoning": reasoning
        })

    def get_history(self):
        return self.history


# Global memory instance (simple & effective for now)
debate_memory = DebateMemory()
