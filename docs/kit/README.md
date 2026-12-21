# Kit Proyecto Base

Plantillas para arrancar cualquier proyecto con Claude Code (y otras herramientas de IA para código).

| Archivo | Para qué |
|---|---|
| `AGENTS.md` | Instrucciones compartidas para Claude Code, Codex, Cursor y OpenCode |
| `CLAUDE.md` | El puente de una línea (`@AGENTS.md`) más lo propio de Claude |
| `PROMPT-ONESHOT.md` | La plantilla one-shot, la entrevista para SPEC.md y las 8 reglas |
| `SESION-Y-MODELOS.md` | Cuándo compactar, `/clear` o rebobinar; qué modelo y qué esfuerzo; UltraCode |

## Cómo usar AGENTS.md y CLAUDE.md

1. Copiá los dos a la raíz de tu proyecto.
2. Completá lo que está entre [corchetes] en `AGENTS.md`.
3. Abrí una sesión nueva (o corré `/clear`) para que los cargue.

Por qué los dos: Claude Code lee `AGENTS.md` solo si no existe un `CLAUDE.md`. Con la línea
`@AGENTS.md`, Claude lee los dos y las demás herramientas leen el mismo `AGENTS.md`.

Ojo: si creás un `CLAUDE.local.md`, Claude deja de leer `AGENTS.md` por su cuenta. Con el
puente `@AGENTS.md` no pasa nada.

## Primer paso sugerido

1. Si todavía no está claro qué querés construir, hacé la entrevista de `PROMPT-ONESHOT.md` para generar `SPEC.md`.
2. Completá `AGENTS.md` con los datos de tu rol y del proyecto.
3. Corré un one-shot con la plantilla y su apartado "Terminado significa".
