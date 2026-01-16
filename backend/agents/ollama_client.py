import subprocess

def generate_text(prompt: str) -> str:
    result = subprocess.run(
        ["ollama", "run", "phi3:mini"],
        input=prompt,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="ignore",
        timeout=500
    )
    return result.stdout.strip()
