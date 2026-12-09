# Formato del temario

Todo el contenido de la app sale de esta carpeta. Hay dos tipos de archivo:

1. **`camino.yaml`**: el orden del camino (etapas → secciones → unidades → nodos).
2. **Lecciones**: un Markdown por lección en `unidades/<unidad>/<id>.md`, con frontmatter YAML (los datos y ejercicios) y un cuerpo en Markdown (la teoría).

Las claves están en español porque las escribe el equipo de contenido; el importador del backend (`backend/app/content_import/`) las traduce a los modelos en inglés.

---

## 1. `camino.yaml`

```yaml
etapas:
  - id: e1-fundamentos
    titulo: Fundamentos
    secciones:
      - id: s1-magnitudes
        titulo: Magnitudes eléctricas
        unidades:
          - id: u01-ley-de-ohm
            titulo: Ley de Ohm
            nodos:
              - { tipo: leccion, leccion: ohm-01 }
              - { tipo: leccion, leccion: ohm-02 }
              - { tipo: repaso }
              - { tipo: cofre }
              - { tipo: evaluacion }
```

| Campo | Obligatorio | Descripción |
|---|---|---|
| `id` | sí | Minúsculas, números y guiones. No se cambia una vez publicado. |
| `titulo` | sí | Texto visible en la app. |
| `nodos[].tipo` | sí | `leccion`, `repaso`, `cofre` o `evaluacion`. |
| `nodos[].leccion` | solo en `leccion` | `id` de la lección. |

- El orden de las listas **es** el orden de desbloqueo.
- `repaso` y `evaluacion` toman ejercicios de las lecciones de su unidad.

---

## 2. Lección

### 2.1 Frontmatter

| Campo | Obligatorio | Descripción |
|---|---|---|
| `id` | sí | Igual al nombre del archivo sin `.md`. |
| `unidad` | sí | `id` de la unidad en `camino.yaml`. |
| `titulo` | sí | Texto visible. |
| `objetivos` | sí | Lista: qué podrá hacer el estudiante al terminar. |
| `conceptos` | sí | Lista de conceptos; aparecen en el resumen final. |
| `ejercicios` | sí | Lista de ejercicios (ver 2.2). |

### 2.2 Campos de un ejercicio

Comunes a todos los tipos:

| Campo | Obligatorio | Descripción |
|---|---|---|
| `id` | sí | Único dentro de la lección. |
| `tipo` | sí | `multiple_choice`, `fill_pattern`, `numeric` o `circuit_diagram`. |
| `enunciado` | sí | Texto de la pregunta. En `numeric` usa `{param}` para insertar valores. |
| `explicacion` | sí | Se muestra después de Comprobar. |
| `pistas` | sí | Mínimo 2, de general a concreta. Nunca contienen la respuesta. |
| `pasos` | no | Solución paso a paso con fórmulas (ver 2.3). Se muestra solo después de Comprobar, junto con la explicación. |

Por tipo:

| Tipo | Campos extra |
|---|---|
| `multiple_choice` | `opciones` (lista), `correcta` (índice desde 0) |
| `fill_pattern` | `respuestas_aceptadas` (lista; se comparan sin distinguir mayúsculas ni espacios) |
| `numeric` | `parametros`, `solucion`, `unidad`, `tolerancia`; opcional `diagrama` (el circuito del problema) |
| `circuit_diagram` | `diagrama` (elementos y nodos), `correctos` (ids de los elementos que hay que tocar) |

Detalle de `numeric`:

- **`parametros`**: cada variable con `min`, `max` y `paso`. El backend sortea un valor múltiplo de `paso` dentro del rango.
- **`solucion`**: fórmula con los nombres de los parámetros. Permitido: `+ - * / ^ ( )`, `sqrt`, `abs`, `sin`, `cos`, `tan`, `atan`, `log10`, `ln`, `exp`, `pi`. Nada más. Se permiten números con notación científica (`1.72e-8`).
- **`unidad`**: unidad SI base del resultado (`A`, `V`, `Ω`, `W`...). El estudiante puede responder con prefijo SI (`mA`, `kΩ`) y el backend lo convierte.
- **`tolerancia`**: `{ tipo: relativa, valor: 0.02 }` (±2 %) o `{ tipo: absoluta, valor: 0.01 }` (± en la unidad base).

Detalle de `circuit_diagram`:

El alumno ve un diagrama y toca uno o varios elementos. Es correcto si tocó **exactamente** los de `correctos`.

```yaml
  - id: sp-01-diagrama-paralelo
    tipo: circuit_diagram
    enunciado: "Toca los dos resistores que están en paralelo entre sí."
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "V1" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [1, 0] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "R1" }
        # ...
      nodos:                                   # opcional: puntos con nombre (a, b)
        - { punto: [5, 0], etiqueta: "a" }
    correctos: [r2, r3]
```

- **Cuadrícula:** `desde` y `hasta` son puntos `[x, y]` con x a la derecha, y hacia abajo y valores de 0 a 12. Cada elemento va **horizontal o vertical**. Los elementos se conectan cuando comparten un punto, y la app dibuja un punto de unión donde se juntan 3 o más.
- **`tipo` de elemento:** `cable`, `resistor`, `capacitor`, `inductor`, `fuente_voltaje`, `fuente_corriente`, `fuente_voltaje_dependiente`, `fuente_corriente_dependiente` (rombo), `amperimetro`, `voltimetro`, `interruptor`, `foco`.
- **`etiqueta`:** obligatoria en todo lo que no sea cable ("R1", "V1"). No se repite. Los cables no llevan etiqueta y no se pueden tocar.
- **`correctos`:** ids de elementos que existen y no son cables. Ni el enunciado ni las pistas pueden decir sus etiquetas: el validador lo revisa.
- Para que el elemento se vea completo, dale una longitud de 2 en la cuadrícula. Uno de longitud 1 también se dibuja, pero queda más chico.

Diagrama en un ejercicio `numeric`:

Un ejercicio de cálculo puede llevar `diagrama` con el **mismo formato** de arriba (`elementos` y `nodos`). Aquí solo se muestra: no se toca ni lleva `correctos`. Las etiquetas pueden mostrar los valores sorteados con `[[...]]` (ver abajo). **Todo ejercicio de cálculo sobre un circuito debe llevar su diagrama.**

```yaml
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 2], hasta: [0, 2] }
```

### 2.3 Fórmulas, pasos y valores sorteados

**Fórmulas.** En `enunciado`, `explicacion`, `pasos`, opciones y teoría, una fórmula va entre `$...$` (en la línea) o `$$...$$` (sola y centrada). La app la dibuja con fracciones apiladas y subíndices. Notación permitida (un subconjunto de LaTeX):

| Escribe | Se ve |
|---|---|
| `\frac{V}{R}` | fracción V sobre R |
| `R_1`, `R_{eq}` | subíndice |
| `x^2`, `e^{-t/\tau}` | superíndice |
| `\sqrt{x}` | raíz |
| `\Omega \mu \tau \pi \omega \theta \phi \Delta \rho` | Ω µ τ π ω θ φ Δ ρ |
| `\cdot \times \approx \angle \parallel \to \pm` | · × ≈ ∠ ∥ → ± |
| `\text{ mA}` | texto normal dentro de la fórmula |

Un comando que no esté en la tabla se muestra tal cual: revisa la lección en la app.

**Pasos.** `pasos` es una lista; cada paso es un renglón corto de la solución, de preferencia con su fórmula:

```yaml
    pasos:
      - 'Suma las resistencias en serie: $R_T = R_1 + R_2 = [[= R1 + R2 | Ω]]$'
      - 'Aplica la Ley de Ohm: $I = \frac{V}{R_T} = \frac{[[V]]}{[[= R1 + R2]]} = [[= V / (R1 + R2) | A]]$'
```

> **Comillas simples para las fórmulas.** En YAML, dentro de comillas dobles `\f`, `\t` o `\b` son caracteres especiales: `"\frac"` se rompe. Escribe todo texto con `\` entre comillas **simples** (`'...'`; un apóstrofo se escribe `''`). El validador avisa si se coló un carácter de control.

**Valores sorteados** (solo en `numeric`, dentro de `pasos` y de las etiquetas del `diagrama`):

| Escribe | Se ve (con V = 12, R = 2200) |
|---|---|
| `[[R]]` | `2200` |
| `[[R \| Ω]]` | `2.2 kΩ` (con el prefijo SI que mejor queda) |
| `[[= V / R]]` | `0.005455` (cualquier expresión de `solucion`) |
| `[[= V / R \| A]]` | `5.45 mA` |

Se usan corchetes dobles porque las llaves ya son de las fórmulas. El validador revisa que cada `[[...]]` use solo `parametros` y que se pueda calcular en todo el rango. Como los pasos muestran el resultado, nunca se usan en `enunciado` ni en `pistas`.

### 2.4 Cuerpo

Debajo del frontmatter va la **teoría** de la lección en Markdown. Es lo que el tutor usa como fuente y lo que la app muestra en la pantalla "Aprende" cuando la lección no tiene tarjetas. Debe cubrir todos los `conceptos`.

### 2.5 Tarjetas "Aprende"

Antes del primer ejercicio, la app muestra la pantalla **Aprende**: una tarjeta por concepto, con un robot que la explica. También se abre con el botón "Repasar teoría" durante la lección. Se escriben en el frontmatter, en el campo opcional `aprende`, antes de `ejercicios`:

```yaml
aprende:
  - titulo: Calcular la corriente
    texto: 'Con una fuente de voltaje y un resistor, la corriente es el voltaje entre la resistencia.'
    formula: 'I = \frac{V}{R}'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "0.5 V" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "4.7 kΩ" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }
    ejemplo:
      enunciado: 'Una fuente de 0.5 V alimenta un resistor de 4.7 kΩ. ¿Cuánta corriente circula?'
      pasos:
        - 'Pasa la resistencia a ohms: $R = 4700 \text{ Ω}$'
        - '$I = \frac{0.5}{4700} = 106 \text{ µA}$'
```

| Campo | Obligatorio | Descripción |
|---|---|---|
| `titulo` | sí | El concepto, en pocas palabras. |
| `texto` | sí | De 1 a 3 frases. Puede llevar fórmulas entre `$...$`. |
| `formula` | no | La fórmula clave, sin `$`; se dibuja grande. |
| `diagrama` | no | Un circuito con el mismo formato de los ejercicios (sección 2.2), con valores fijos. |
| `ejemplo` | no | Un ejemplo resuelto: `enunciado` y `pasos` (con `$...$`). |

- Las tarjetas usan **valores fijos**: nada de `[[...]]` ni `{parametros}`.
- Orden recomendado: de lo más simple a lo más difícil, y en el mismo orden en que aparecen los ejercicios.
- Fórmulas siempre entre comillas simples (como en `pasos`).

### 2.6 Orden de los ejercicios

El alumno ve los ejercicios en el orden del archivo. Primero los de **concepto** (`multiple_choice`, `fill_pattern`), después los de **diagrama** (`circuit_diagram`) y al final los de **cálculo** (`numeric`), del más fácil (menos datos) al más difícil.

---

## 3. Ejemplo: Ley de Ohm

Archivo `unidades/u01-ley-de-ohm/ohm-01.md`:

```markdown
---
id: ohm-01
unidad: u01-ley-de-ohm
titulo: Voltaje, corriente y resistencia
objetivos:
  - Relacionar voltaje, corriente y resistencia con la Ley de Ohm.
  - Calcular la corriente en un circuito con una sola resistencia.
conceptos:
  - Ley de Ohm
  - Proporcionalidad inversa entre corriente y resistencia
ejercicios:
  - id: ohm-01-mc
    tipo: multiple_choice
    enunciado: "Si el voltaje se mantiene y la resistencia se duplica, la corriente…"
    opciones:
      - "Se duplica"
      - "Se reduce a la mitad"
      - "No cambia"
      - "Se cuadruplica"
    correcta: 1
    explicacion: "Con V constante, I = V / R: si R se duplica, I se reduce a la mitad."
    pistas:
      - "¿Qué ecuación relaciona las tres magnitudes?"
      - "Escribe I en función de V y R y observa qué pasa si R crece."

  - id: ohm-01-fill
    tipo: fill_pattern
    enunciado: "V = I · ___"
    respuestas_aceptadas: ["R"]
    explicacion: "La Ley de Ohm es V = I · R."
    pistas:
      - "Falta la magnitud que se opone al paso de la corriente."
      - "Se mide en ohms (Ω)."

  - id: ohm-01-calc
    tipo: numeric
    enunciado: "Una resistencia de {R} Ω está conectada a una fuente de {V} V. ¿Qué corriente circula?"
    parametros:
      V: { min: 5, max: 24, paso: 1 }
      R: { min: 100, max: 1000, paso: 50 }
    solucion: "V / R"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Despejando de V = I · R se obtiene I = V / R. Divide el voltaje entre la resistencia."
    pistas:
      - "¿Qué magnitud te piden y cuáles conoces?"
      - "Despeja I de V = I · R."
      - "Cuida las unidades: V entre Ω da A. Puedes responder en mA."
---

La **Ley de Ohm** relaciona tres magnitudes de un circuito: el voltaje (V), la corriente (I) y la resistencia (R).

V = I · R

Si el voltaje se mantiene constante, la corriente y la resistencia son **inversamente proporcionales**: cuanto mayor es la resistencia, menor es la corriente.
```

## 4. Ejemplos resueltos paso a paso (`recorridos/`)

Cada unidad puede tener ejemplos resueltos que el alumno reproduce como un timelapse: el circuito se
reduce o se transforma, se iluminan los elementos de cada paso y una tabla y una gráfica muestran lo
que ya se sabe (R, V, I y P). Viven en `recorridos/<id-de-unidad>.yaml`, uno por unidad, y se abren
desde la tarjeta de la unidad en el camino. Usan valores fijos: no se sortean ni se validan, así que
no llevan `[[...]]`.

```yaml
unidad: u02-serie-y-paralelo
recorridos:
  - id: u02-dos-en-serie            # único en todo el temario
    titulo: Dos resistores en serie
    descripcion: 'Una fuente de 24 V con R1 = 2 Ω y R2 = 4 Ω en serie.'
    diagrama: { elementos: [...], nodos: [...] }   # el circuito al empezar (formato de 2.3)
    pasos:                          # al menos 2
      - texto: 'En serie se suman: $R_{eq} = 2 + 4 = 6 \text{ Ω}$.'
        diagrama: { elementos: [...] }   # opcional: el circuito cambia desde este paso
        resaltar: [req]                  # ids del dibujo vigente que se iluminan
        limpiar: false                   # true: borra la tabla antes de agregar este paso
        estado:                          # valores nuevos; se suman a los de pasos anteriores
          - { nombre: Req, resistencia: 6 Ω, voltaje: 24 V, corriente: 4 A }
        grafica:                         # opcional: barras de una magnitud
          titulo: Corriente
          unidad: A
          barras:
            - { etiqueta: R1, valor: 4 }
```

| Campo del paso | Obligatorio | Qué hace |
|---|---|---|
| `texto` | Sí | Lo que pasa en el paso, con fórmulas entre `$...$`. |
| `diagrama` | No | El nuevo dibujo desde este paso (reducción, transformación, fuente apagada). Si no se da, sigue el anterior. |
| `resaltar` | No | Elementos del dibujo vigente que se iluminan. El validador revisa que existan. |
| `estado` | No | Por `nombre`, los valores que se descubren. Un valor nuevo reemplaza al anterior y lo no mencionado se conserva. En la app, lo nuevo del paso se marca. |
| `nota` (dentro de `estado`) | No | Un dato que no es R, V, I ni P, como la constante de tiempo, la carga, la energía o el factor de potencia. Se muestra debajo del nombre. |
| `limpiar` | No | Empieza la tabla de cero (por ejemplo, al pasar de delta a estrella). |
| `grafica` | No | Barras con `titulo`, `unidad` y `barras` (`etiqueta`, `valor`). |

Cada ejemplo termina con una comprobación (LCK, LVK, balance de potencias o el circuito original),
para que el alumno vea que el resultado cuadra.
