from fastapi import FastAPI

from app.schemas import PredictionRequest, PredictionResponse
from app.rules_engine import predict_risk

app = FastAPI(title="AutoREG-TEA AI Service", version="0.1.0")


@app.get("/health")
def health() -> dict[str, str]:
    return {"service": "autoreg-tea-ai-service", "status": "ok"}


@app.post("/predict", response_model=PredictionResponse)
def predict(payload: PredictionRequest) -> PredictionResponse:
    return predict_risk(payload)
