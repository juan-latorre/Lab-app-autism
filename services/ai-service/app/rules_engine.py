from statistics import mean

from app.schemas import ContributingFactor, PredictionRequest, PredictionResponse, TrafficLight


def _avg(values: list[float | None]) -> float | None:
    clean = [value for value in values if value is not None]
    if not clean:
        return None
    return mean(clean)


def predict_risk(payload: PredictionRequest) -> PredictionResponse:
    heart_rate = _avg([sample.heartRate for sample in payload.samples])
    hrv_rmssd = _avg([sample.hrvRmssd for sample in payload.samples])
    activity = _avg([sample.activityLevel for sample in payload.samples])
    vocal_intensity = _avg([sample.vocalIntensity for sample in payload.samples])

    score = 0.12
    factors: list[ContributingFactor] = []

    if heart_rate is not None and heart_rate >= 105:
        score += 0.24
        factors.append(
            ContributingFactor(
                name="heart_rate",
                weight=0.24,
                description="Frecuencia cardiaca promedio elevada en la ventana analizada.",
            )
        )

    if hrv_rmssd is not None and hrv_rmssd <= 25:
        score += 0.26
        factors.append(
            ContributingFactor(
                name="hrv_rmssd",
                weight=0.26,
                description="RMSSD bajo, compatible con mayor carga fisiologica.",
            )
        )

    if activity is not None and activity >= 0.75:
        score += 0.14
        factors.append(
            ContributingFactor(
                name="activity_level",
                weight=0.14,
                description="Nivel de actividad alto o cambios de movimiento relevantes.",
            )
        )

    if vocal_intensity is not None and vocal_intensity >= 0.70:
        score += 0.12
        factors.append(
            ContributingFactor(
                name="vocal_intensity",
                weight=0.12,
                description="Intensidad vocal elevada como posible senal de desregulacion.",
            )
        )

    if payload.contextLabel and payload.contextLabel.lower() in {"ruido", "transicion", "multitud", "espera"}:
        score += 0.12
        factors.append(
            ContributingFactor(
                name="context",
                weight=0.12,
                description="Contexto reportado asociado a potencial sobrecarga sensorial.",
            )
        )

    probability_5m = min(score, 0.95)
    probability_10m = min(score + 0.05, 0.96)
    probability_15m = min(score + 0.08, 0.97)

    if probability_5m >= 0.70:
        status = TrafficLight.imminent_crisis
        recommendation = "Reducir estimulos, buscar un espacio seguro y aplicar la estrategia acordada por el cuidador."
    elif probability_5m >= 0.40:
        status = TrafficLight.risk
        recommendation = "Monitorear, disminuir carga sensorial y anticipar una pausa regulatoria."
    else:
        status = TrafficLight.regulated
        recommendation = "Mantener rutina y continuar observacion."

    confidence = 0.45 + min(len(payload.samples), 10) * 0.03 + min(len(factors), 4) * 0.04

    return PredictionResponse(
        childId=payload.childId,
        probability5m=round(probability_5m, 3),
        probability10m=round(probability_10m, 3),
        probability15m=round(probability_15m, 3),
        confidence=round(min(confidence, 0.85), 3),
        status=status,
        contributingFactors=factors,
        recommendation=recommendation,
    )
