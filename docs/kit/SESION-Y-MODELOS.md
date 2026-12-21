# Sesión, modelo y esfuerzo: chuleta

## ¿Compactar, sesión nueva o rebobinar?

| Lo que te pasa | Qué haces | Por qué |
|---|---|---|
| Sigues en la misma tarea y se llenó la ventana | `/compact conserva las decisiones y los pendientes` | En un corte natural; tú decides qué guarda |
| Cambias de tarea | Handoff en `TASKS.md` y luego `/clear` | El archivo sobrevive; el historial no |
| Vas a cambiar de modelo | `/compact` o sesión nueva con el plan escrito | Cambiar de modelo rompe el caché |
| Lo corregiste 2 veces y sigue mal | `/clear` y un prompt nuevo con lo aprendido | Una tercera corrección casi nunca funciona |
| Se equivocó en el último paso | Esc Esc o `/rewind` | Corregir deja el error en el contexto |
| Tienes una duda al margen | `/btw` o Cmd+; | Lee la sesión pero no la ensucia |
| Quieres probar otro camino | `/branch` | Bifurca y conserva el contexto |

Mide antes de decidir: `/context` (qué ocupa la ventana) y `/usage` (qué se come tus límites).

Ojo: Esc Esc y `/rewind` no deshacen lo que hizo un comando Bash (rm, mv, migraciones).
Tu deshacer de verdad es git.

## ¿Qué modelo?

| Modelo | Úsalo para | Esfuerzo típico |
|---|---|---|
| **Opus 5.5** | El día a día: features, debugging, computer use. Si dudas, este. | medium → high |
| **Sonnet 5.5** | Trabajo acotado con spec, documentos, terminar cuando se acaba la cuota de Opus | medium |
| **Haiku 5.5** | Subagentes que leen logs o buscan archivos, clasificar en volumen | default |
| **Fable 5.2** | Migraciones, arquitectura, dirigir muchos subagentes, corridas largas | medium → high |

Fable 5.2 necesita Claude Code 2.1.321 o más nuevo: corre `claude update`.

## La escalera cuando no sale

1. **Dale cómo verificar:** un test, el build o un script. Es lo más barato.
2. **Sube un nivel de esfuerzo:** `/effort high`. En los modelos 5.5 no rompe el caché.
3. **Cambia de modelo**, empezando con esfuerzo más bajo, en sesión nueva o después de `/compact`.

En Opus 5.5, `low` cuesta como un tercio de `high` y pierde 8 puntos.
`xhigh` cuesta 2.5 veces más y gana 1.4 puntos. Casi nunca vale la pena.

| Esfuerzo | Para qué |
|---|---|
| low | Idas y vueltas rápidas, borradores, renames |
| medium | El default: trabajo diario con alcance claro |
| high | Bugs en código existente, cuando importa verificar |
| xhigh | Razonamiento más profundo; cuesta mucho más |
| max | Problemas difíciles sin supervisión; en tareas normales piensa de más |

- `ultrathink` en un mensaje sube solo ese turno.
- "Piensa con cuidado" ya no hace nada: Opus 5.5 siempre piensa.
- `/fast` es otro eje: misma calidad, más rápido, el doble de precio y se cobra de usage credits.

## UltraCode, de la forma más barata a la más cara

1. La palabra `ultracode` en un solo prompt: arma un equipo solo para esa tarea.
2. `/effort ultracode`: toda la sesión. Se apaga con `/effort ultracode off`.
3. `claude --effort ultracode`: toda la sesión y además arranca en xhigh.

**Sí:** auditorías con verificación, migraciones de muchos archivos, investigación con fuentes cruzadas.
**No:** cambios chicos, preguntas, tareas en cadena, o cuando ya vas arriba del 70% de tu semana.

---
Fuentes: "Which Claude model should you build with?" (claude.dev, 9 nov 2026) y la documentación de Claude Code.
Los precios del blog son de API; en Pro, Max y Ultra lo que cuenta es tu límite (`/usage`).
