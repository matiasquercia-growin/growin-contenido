# AGENTS.md

<!-- Instrucciones compartidas para Claude Code, Codex, Cursor y OpenCode. -->

## Idioma
- Hablame en español rioplatense, con voseo.
- Código, nombres de variables y commits en inglés. Commits convencionales (feat/fix/chore).
- Moneda: USD. Zona horaria: America/Argentina/Buenos_Aires.
- Si soy principiante en algo, explícame cada tecnicismo entre paréntesis la primera vez.

## El proyecto
Growin Contenido: sitio Next.js que publica recursos públicos de Growin (clases, mentorías, mastermind, presentaciones y material descargable) en contenido.growinads.com. El repo es privado, el sitio es público. Lo usan alumnos de Growin y el equipo (CSM, mentores) para compartir y consultar material de los programas.
Mi rol: CSM (Customer Success Manager). Uso este repo para publicar y dar seguimiento al material de los programas que acompaño, como el Programa 4k en 12 semanas.
Contexto completo en `docs/programa-4k-12-semanas/spec.md`. Decisiones en `docs/programa-4k-12-semanas/memory.md`.
Léelos cuando los necesites; no los copies aquí.

## Cómo se verifica
- Instalar: `npm install`
- Correr en local: `npm run dev`
- Verificar: `npm run build` (todavía no hay suite de tests configurada)
Este comando define si algo está terminado. Enséñame su salida antes de decir que acabaste.

## Convenciones
- Stack: Next.js (App Router) + HTML estático servido desde `public/`. Sin Tailwind ni base de datos.
- Secretos solo en `.env`, nunca en el código ni en el chat.
- No tocar: nada que incluya datos de alumnos/clientes, credenciales o tokens (el repo es privado pero el sitio es público). No crear código de Admin ni de área Privada sin que yo lo pida explícitamente.

## Cuándo seguir y cuándo detenerte
Cuando un paso no necesite mi decisión, sigue. Pon las notas de avance en el mismo mensaje que tu siguiente acción.
Detente y pregúntame solo si:
- necesitas un secreto (dame la línea exacta para que yo la corra en mi terminal);
- hay una decisión de negocio que solo yo puedo tomar;
- vas a borrar algo o a tocar algo fuera de esta carpeta.

## Tareas largas
Lleva la lista en `docs/programa-4k-12-semanas/task.md`: marca cada tarea al terminarla y agrega lo que descubras.

## Al compactar
Conserva las decisiones tomadas, los pendientes de `docs/programa-4k-12-semanas/task.md` y los comandos de verificación.

## Al terminar
Cierra cada corrida con tres apartados:
- **Esperando mi decisión**
- **Qué cambió**
- **Qué encontraste** (marca lo que no pudiste confirmar)
