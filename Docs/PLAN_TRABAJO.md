# Plan de Trabajo AutoREG-TEA

## Objetivo de la Primera Version

Construir una base tecnica ordenada para AutoREG-TEA, sin depender todavia de PostgreSQL, Redis, S3 ni APIs reales de dispositivos. La primera version debe permitir registrar datos, simular/recibir muestras, calcular riesgo inicial y validar alertas con retroalimentacion del cuidador.

## Fase 0 - Preparacion

Estado: iniciado.

Actividades:

- Crear estructura del repositorio.
- Documentar contexto funcional inicial.
- Separar frontend, backend y servicio IA.
- Definir variables iniciales del sistema.
- Definir entidades base.

Criterio de cierre:

- Repositorio con carpetas y archivos base.
- Documentacion inicial disponible en `Docs/`.

## Fase 1 - Backend MVP

Objetivo:

Crear API base para usuarios, perfiles, muestras, alertas y retroalimentacion.

Actividades:

- Configurar NestJS.
- Implementar modulo de salud del sistema.
- Implementar modelos DTO iniciales.
- Preparar persistencia local con SQLite.
- Agregar capa de auditoria.
- Crear cliente HTTP hacia el servicio IA.

Endpoints iniciales:

- `GET /health`
- `POST /sensor-samples`
- `GET /children/:id/dashboard`
- `POST /alerts`
- `POST /alerts/:id/feedback`
- `GET /alerts/:childId/timeline`

Criterio de cierre:

- API corre localmente.
- Puede enviar datos al servicio IA.
- Puede guardar feedback de cuidador.

## Fase 2 - Servicio IA MVP

Objetivo:

Crear un servicio FastAPI que calcule riesgo de crisis usando reglas explicables.

Actividades:

- Crear endpoint de prediccion.
- Definir entrada multimodal inicial.
- Calcular probabilidad a 5, 10 y 15 minutos.
- Entregar factores contribuyentes.
- Entregar confianza del resultado.

Endpoints iniciales:

- `GET /health`
- `POST /predict`

Criterio de cierre:

- Servicio responde con riesgo, estado semaforo, factores y recomendacion.

## Fase 3 - App Movil MVP

Objetivo:

Crear experiencia movil inicial para cuidador y vista simple para persona con TEA.

Pantallas:

- Dashboard principal.
- Semaforo de estado.
- Timeline.
- Feedback de alerta.
- Registro rapido de evento.
- Modulo IA explicable.

Criterio de cierre:

- App navega entre pantallas.
- Consume datos mock o API local.
- Permite registrar feedback.

## Fase 4 - Integracion de Dispositivos

Objetivo:

Conectar datos reales disponibles sin asumir variables inexistentes.

Actividades:

- Investigar APIs disponibles de Polar OH1.
- Investigar acceso real a datos de Sennheiser MOMENTUM Sport.
- Implementar adaptadores desacoplados.
- Mantener fallback manual/simulado.

Criterio de cierre:

- Al menos una fuente real o semirreal de frecuencia cardiaca integrada.

## Fase 5 - Seguridad y Cumplimiento

Objetivo:

Preparar el sistema para datos sensibles.

Actividades:

- Autenticacion.
- Roles.
- Auditoria.
- Politicas de consentimiento.
- Exportacion anonimizada.
- Lineamientos Ley 1581 Colombia, GDPR e HIPAA Ready.

## Fase 6 - Versionamiento en Git

Objetivo:

Publicar la primera version en la cuenta Git del usuario.

Actividades:

- Revisar estructura final.
- Crear `.gitignore`.
- Inicializar repositorio local si aplica.
- Crear primer commit.
- Conectar remoto.
- Subir rama inicial.

Criterio de cierre:

- Repositorio remoto disponible con la estructura inicial.

## Riesgos Iniciales

- Acceso limitado a APIs de dispositivos.
- Dataset insuficiente para ML avanzado.
- Sensibilidad legal de datos de menores.
- Necesidad de validacion clinica antes de usar recomendaciones en contexto real.

## Recomendacion de Enfoque

Empezar con un MVP explicable, validado por cuidadores y terapeutas, antes de entrenar modelos complejos. La prioridad inicial debe ser capturar datos de calidad, registrar contexto y obtener retroalimentacion consistente.
