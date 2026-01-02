# Proyecto: Semáforo Inteligente con Matemáticas Discretas

Simulador interactivo que muestra cómo la lógica proposicional y la combinatoria pueden modelar el comportamiento de un semáforo. El usuario activa sensores de vehículos, peatones y modo emergencia para ver, en tiempo real, el estado resultante y la evaluación de las fórmulas booleanas que lo gobiernan.

## Cómo usar el simulador

- Marca/desmarca las casillas de **Vehículos**, **Peatones** y **Modo Emergencia**.
- Observa cómo cambian las luces del semáforo y el texto del estado.
- Revisa la evaluación de cada fórmula booleana con valores 0/1 y la tabla de verdad completa con las 8 combinaciones posibles.

## Matemáticas aplicadas

- **Variables booleanas**: tres entradas binarias (vehículos, peatones, emergencia) producen $2^3 = 8$ combinaciones.
- **Lógica proposicional**: reglas de prioridad modeladas con conectores ¬, ∧, ∨:
  - Rojo: Peatones ∨ Emergencia (prioridad máxima).
  - Verde: Vehículos ∧ ¬Peatones ∧ ¬Emergencia.
  - Amarillo: ¬Vehículos ∧ ¬Peatones ∧ ¬Emergencia.
- **Tabla de verdad**: se genera dinámicamente para justificar cada salida.
- **Orden de prioridad**: Rojo > Verde > Amarillo garantiza seguridad (peatones y emergencias bloquean el paso).

## Estructura del código

- `index.html`: maquetado y secciones principales (controles, semáforo, tabla de verdad).
- `src/style.css`: estilos generales.
- `src/main.js`: evaluación lógica, render de luces y generación de la tabla.
