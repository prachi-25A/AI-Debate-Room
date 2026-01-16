from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json

from workflow.debate_graph import run_debate


@csrf_exempt
def debate_view(request):
    if request.method != "POST":
        return JsonResponse({"error": "Invalid request"}, status=400)

    try:
        body = json.loads(request.body)
        topic = body.get("topic", "").strip()

        if not topic:
            return JsonResponse({"error": "Topic required"}, status=400)

        print("🔥 Debate started")

        result = run_debate(topic)

        return JsonResponse(result)

    except Exception as e:
        print("❌ Backend error:", e)
        return JsonResponse({"error": str(e)}, status=500)


