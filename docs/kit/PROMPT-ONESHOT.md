# Plantilla one-shot para modelos 5.5

Úsala con Opus 5.5 en esfuerzo medium. Si no tienes claro qué quieres, primero haz la entrevista
(abajo) y luego pega esta plantilla en una sesión nueva.

Antes de pegarla: instala los MCPs, CLIs y skills que va a necesitar, y deja la sesión iniciada en cada uno.

```text
[Qué construyes, de punta a punta, en una o dos frases]. Todo en esta sesión.

Cuando un paso no necesite mi decisión, sigue. Pon las notas de avance en el
mismo mensaje que tu siguiente acción. Lleva la lista en TASKS.md: marca cada
tarea al terminarla y agrega lo que descubras.

## Detente y pregúntame solo si
- necesitas un secreto (no me lo pidas en el chat: dame la línea exacta para pegarlo en mi terminal);
- [la decisión de negocio que solo yo puedo tomar];
- vas a borrar algo o tocar algo fuera de esta carpeta.

## Contexto (lo que no puedes ver en el repo)
[Quién lo usa, dónde y para qué. Datos reales: precios, nombres, horarios.]
[Idioma y trato, moneda y zona horaria: por ejemplo español rioplatense con voseo, ARS, America/Argentina/Buenos_Aires.]
[@archivo, captura o link si ya lo tienes]

## Lo que tiene que quedar
1. [resultado concreto y comprobable]
2. [...]
Sé ambicioso: estados vacíos y de error, versión móvil, no solo la maqueta.

## Qué no quiero
- [archivos o lógica que no se tocan, y por qué]
- [patrones visuales concretos: fondo crema, etiquetas "01/02/03", cursivas en los títulos, botones de píldora...]

## Herramientas
Usa [la skill X] y [el MCP Y] para [Z]. No adivines comandos ni endpoints:
búscalos (--help, search) y usa --dry-run antes de cambiar algo en una cuenta.

## Verifica antes de decir que terminaste
[npm run build && npm test]
[Playwright a 390 y 1440 px: captura y el flujo principal de punta a punta]
Enséñame la evidencia (el comando y su salida, o la captura). Lo que no
puedas comprobar, márcalo como pendiente.

## Terminado significa
- build y lint pasan, y la verificación de arriba está en verde;
- commit "feat: ...";
- existen TASKS.md y [ENTREGA.md].

Al terminar: primero lo que quedó esperando una decisión mía; luego un resumen
de 5 líneas y los supuestos, marcando lo que no confirmaste.
```

## Si todavía no sabes qué quieres: la entrevista

En plan mode (Shift+Tab o `/plan`):

```text
Entrevístame hasta que puedas escribir el spec completo de [lo que quiero construir],
y luego escríbelo en SPEC.md. Hazme las preguntas de una en una. No inventes nada.
```

Después abre una **sesión nueva**, pega la plantilla y en "Contexto" pon `@SPEC.md`.

## Las 8 reglas

1. Toda la tarea en un mensaje, con la meta escrita ("Terminado significa").
2. Dile cuándo detenerse, no qué hacer en cada paso.
3. Dale un check que pase o falle, y pide la evidencia. Claude se detiene cuando el trabajo *parece* terminado.
4. Dale lo que no puede ver en el repo y el porqué de cada restricción. Pasa el archivo o la captura en vez de describirlos.
5. Define el alcance: "sé ambicioso" o "no agregues lo que no pedí".
6. Sin MAYÚSCULAS ni "piensa paso a paso". El esfuerzo se controla con `/effort`; una regla que no se puede romper va en un hook.
7. En diseño, nombra los patrones que no quieres. "Que no se vea genérico" no funciona.
8. Si no sabes qué quieres, primero la entrevista y SPEC.md.

Un one-shot de media hora es un MVP, no un producto.
