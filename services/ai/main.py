from fastapi import FastAPI
from pydantic import BaseModel, Field
from typing import List
app = FastAPI(title="MarketSphere AI & Recommendations", version="1.0.0")
class RecommendationRequest(BaseModel):
    category: str = "all"
    limit: int = Field(default=5, ge=1, le=20)
    viewed_product_ids: List[str] = []
@app.get("/health")
def health():
    return {"status": "ok", "service": "marketsphere-ai"}
@app.post("/recommendations")
def recommendations(payload: RecommendationRequest):
    # Deterministic demo fallback; replace with authorized event-based ranking in a configured deployment.
    catalog = [
      {"id":"seed-StudioW","name":"Studio Wireless Headphones","category":"Electronics","reason":"Popular electronics pick"},
      {"id":"seed-Minimal","name":"Minimal Ceramic Table Lamp","category":"Home","reason":"Popular home pick"},
      {"id":"seed-Everyd","name":"Everyday Canvas Backpack","category":"Fashion","reason":"Popular fashion pick"}
    ]
    items = [p for p in catalog if payload.category == "all" or p["category"].lower() == payload.category.lower()]
    return {"data": items[:payload.limit], "mode":"deterministic-demo", "notice":"Recommendations are demo suggestions, not verified personalization."}
