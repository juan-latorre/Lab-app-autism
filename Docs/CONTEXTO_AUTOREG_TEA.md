# Contexto Inicial AutoREG-TEA

Este documento resume el contexto extraido de `Docs/AutoREG-TEA.docx` para orientar la primera version tecnica.

## Objetivo Clinico

Detectar tempranamente estados de sobrecarga sensorial, estres fisiologico, desregulacion emocional, riesgo de meltdown y riesgo de shutdown, para generar alertas preventivas y recomendaciones de intervencion antes de una crisis.

## Hardware Disponible Inicial

### Sennheiser MOMENTUM Sport

Variables potencialmente disponibles, sujetas a API:

- Frecuencia cardiaca.
- Temperatura corporal durante ejercicio.
- Movimiento derivado de sensores internos.
- Audio de auriculares.
- Informacion de uso.

No asumir:

- GSR/EDA.
- ECG clinico.
- EEG.
- EMG.

### Polar OH1

Variables disponibles o potencialmente accesibles:

- Frecuencia cardiaca por PPG.
- Series temporales de frecuencia cardiaca.
- RR derivados, si son accesibles.
- Metricas HRV derivadas.

No asumir:

- GSR.
- Temperatura.
- EEG.
- EMG.
- Respiracion directa.

## Variables del Sistema

### Fisiologicas

- Heart Rate.
- HRV.
- RMSSD.
- SDNN.
- pNN50.
- Carga fisiologica.
- Recuperacion fisiologica.

### Actividad

- Movimiento.
- Nivel de actividad.
- Tiempo sedentario.
- Cambios bruscos de movimiento.

### Acusticas

Inicialmente desde microfono del smartphone:

- Pitch.
- MFCC.
- Jitter.
- Shimmer.
- Intensidad vocal.
- Variabilidad prosodica.
- Pausas.
- Ritmo del habla.

### Contextuales

- Hora del dia.
- Rutina.
- Actividad actual.
- Entorno.

### Humanas

Capturadas por el cuidador mediante retroalimentacion y registro de eventos.

## Human In The Loop

Cada alerta debe permitir al cuidador indicar si fue correcta, parcialmente correcta o incorrecta. Tambien debe registrar:

- Que observo.
- Que ocurrio realmente.
- Nivel de intensidad.
- Posible desencadenante.
- Estrategia aplicada.
- Resultado obtenido.

Esta informacion alimentara active learning, ajuste futuro de modelos y correccion de falsos positivos/falsos negativos.

## Roles

- Persona con TEA: vista extremadamente sencilla con semaforo de estado.
- Cuidador: dashboard operativo, validacion de alertas, eventos, intervenciones y tendencias.
- Terapeuta: evolucion, correlaciones, patrones y reportes.
- Investigador: exportacion anonimizada, cohortes, datasets y desempeno de modelos.

## Pantallas Iniciales

- Dashboard principal.
- Timeline historico.
- Retroalimentacion del cuidador.
- Modulo IA.
- Modulo terapeutico.

## Cumplimiento y Seguridad

Preparar arquitectura para:

- Ley 1581 de Colombia.
- GDPR.
- HIPAA Ready.
- Control de acceso por roles.
- Auditoria de eventos.
- Anonimizacion para investigacion.
