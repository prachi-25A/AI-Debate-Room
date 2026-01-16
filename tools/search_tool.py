# tools/search_tool.py

"""
Search tool abstraction.

Right now:
- Acts as a placeholder (safe, offline)
Later:
- Can be extended to Google, Bing, Wikipedia, etc.
"""

def search(query: str) -> str:
    """
    Perform a factual lookup for a query.

    Args:
        query (str): search query

    Returns:
        str: summarized factual information
    """

    # 🔒 Offline / placeholder behavior
    # (Prevents hallucinated browsing claims)

    return (
        f"No external search performed. "
        f"Debate relies on general reasoning for topic: '{query}'."
    )
