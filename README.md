# AutoREG-TEA

Sistema inteligente de autorregulacion para personas con Trastorno del Espectro Autista basado en biomarcadores fisiologicos, actividad, audio ambiental, retroalimentacion del cuidador e inteligencia artificial.

## Estructura

```text
apps/
  mobile/        Aplicacion movil React Native + Expo
services/
  api/           Backend NestJS
  ai-service/    Servicio IA FastAPI
Docs/
  PLAN_TRABAJO.md
  ARCHITECTURE.md
  CONTEXTO_AUTOREG_TEA.md
infra/
  docker-compose.local.yml
```

## Principios iniciales

- La IA no es autonoma: toda alerta debe poder ser validada por un cuidador.
- El MVP debe funcionar sin PostgreSQL, Redis ni S3 instalados.
- Las integraciones con dispositivos se encapsulan para no bloquear el desarrollo.
- El sistema debe registrar auditoria y preparar anonimizacion de datos desde el inicio.
- El modelo inicial sera explicable y conservador; los modelos LSTM/Transformer quedan como evolucion posterior.

## Siguiente paso

Revisar `Docs/PLAN_TRABAJO.md` y luego instalar las dependencias del frontend, backend y servicio IA cuando se decida iniciar desarrollo ejecutable.
