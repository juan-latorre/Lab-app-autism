# Arquitectura Propuesta

## Vista General

```text
React Native / Expo
        |
        | REST
        v
NestJS API
        |
        |-- Persistencia local inicial: SQLite
        |-- Futuro: PostgreSQL / TimescaleDB
        |-- Futuro: Redis / BullMQ
        |-- Futuro: S3 compatible
        |
        v
FastAPI AI Service
```

## Decisiones Iniciales

### Frontend Movil

Tecnologia: React Native con Expo y TypeScript.

Motivos:

- Permite construir Android e iOS con una sola base.
- Facilita acceso futuro a sensores, audio y notificaciones.
- Reduce friccion para MVP.
- Puede trabajar con almacenamiento local para modo offline.

### Backend

Tecnologia: NestJS con TypeScript.

Motivos:

- Arquitectura modular.
- Buena separacion entre controladores, servicios y persistencia.
- Facilita autenticacion, roles, auditoria y jobs.
- Escalable hacia microservicios si el proyecto crece.

### IA / Prediccion

Tecnologia: Python + FastAPI.

Primer enfoque:

- Motor explicable basado en reglas y scoring.
- No requiere dataset grande inicial.
- Permite entregar factores contribuyentes y nivel de confianza.

Evolucion:

- LSTM para series temporales cuando exista historico suficiente.
- Transformer multimodal para fisiologia, audio, movimiento, contexto y feedback.
- Pipeline MLOps con versionado de modelos.

## Persistencia

### Desarrollo Inicial

Usar SQLite para evitar instalacion temprana de PostgreSQL.

### Produccion

Migrar a PostgreSQL y evaluar TimescaleDB para series temporales.

Entidades iniciales:

- User.
- ChildProfile.
- Device.
- SensorSample.
- Alert.
- CaregiverFeedback.
- Intervention.
- AuditLog.

## Integraciones Externas

Las integraciones se manejaran mediante adaptadores:

- `polar` para Polar OH1.
- `sennheiser` para MOMENTUM Sport, si la API lo permite.
- `smartphone_audio` para caracteristicas acusticas.
- `weather` en una fase posterior.
- `calendar` en una fase posterior.

## Seguridad

- Autenticacion JWT en MVP.
- Roles: admin, caregiver, therapist, researcher, child_view.
- Auditoria de eventos sensibles.
- Separacion de datos identificables y datos anonimizados.
- Preparacion para consentimiento informado.

## Escalabilidad

Fase 1:

- Monorepo local.
- API modular.
- SQLite.
- Servicio IA independiente.

Fase 2:

- PostgreSQL.
- Redis + BullMQ.
- Storage S3 compatible.
- Docker Compose.

Fase 3:

- Kubernetes/ECS.
- Observabilidad con Sentry/OpenTelemetry.
- Jobs de procesamiento y entrenamiento.
- Exportacion anonimizada para investigacion.
