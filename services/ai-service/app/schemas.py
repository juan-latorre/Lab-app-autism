from enum import Enum
from typing import Optional

from pydantic import BaseModel, Field


class TrafficLight(str, Enum):
    regulated = "regulated"
    risk = "risk"
    imminent_crisis = "imminent_crisis"


class SensorSample(BaseModel):
    capturedAt: str
    heartRate: Optional[float] = Field(default=None, ge=0)
    hrvRmssd: Optional[float] = None
    activityLevel: Optional[float] = None
    vocalIntensity: Optional[float] = None


class PredictionRequest(BaseModel):
    childId: str
    contextLabel: Optional[str] = None
    samples: list[SensorSample]


class ContributingFactor(BaseModel):
    name: str
    weight: float
    description: str


class PredictionResponse(BaseModel):
    childId: str
    probability5m: float
    probability10m: float
    probability15m: float
    confidence: float
    status: TrafficLight
    contributingFactors: list[ContributingFactor]
    recommendation: str
