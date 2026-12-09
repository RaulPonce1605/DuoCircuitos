---
id: sup-01
unidad: u12-superposicion
titulo: Superposición
objetivos:
  - Apagar correctamente fuentes de voltaje y de corriente.
  - Calcular el aporte de cada fuente por separado.
  - Sumar los aportes para obtener la respuesta total.
conceptos:
  - Principio de superposición
  - Apagar una fuente
  - Circuito lineal
aprende:
  - titulo: Una fuente a la vez
    texto: 'En un circuito con varias fuentes independientes, cualquier voltaje o corriente es la suma de lo que aporta cada fuente actuando sola.'
    formula: 'V = V'' + V'''''

  - titulo: Cómo apagar una fuente
    texto: 'Una fuente de voltaje apagada vale 0 V: se cambia por un cable. Una fuente de corriente apagada vale 0 A: se quita y queda abierto. Las dependientes no se apagan.'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 3], hasta: [0, 0], etiqueta: "12 V" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [3, 0], etiqueta: "R1 = 4 Ω" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [3, 3], etiqueta: "R2 = 4 Ω" }
        - { id: w1, tipo: cable, desde: [3, 0], hasta: [6, 0] }
        - { id: i1, tipo: fuente_corriente, desde: [6, 3], hasta: [6, 0], etiqueta: "3 A" }
        - { id: w2, tipo: cable, desde: [6, 3], hasta: [3, 3] }
        - { id: w3, tipo: cable, desde: [3, 3], hasta: [0, 3] }
      nodos:
        - { punto: [3, 0], etiqueta: "a" }

  - titulo: Ejemplo
    texto: 'Se resuelve un circuito simple por cada fuente y se suman los resultados.'
    ejemplo:
      enunciado: '¿Cuánto vale el voltaje del nodo a del dibujo?'
      pasos:
        - 'Solo la de 12 V (la de 3 A abierta): divisor, $V'' = 12 \cdot \frac{4}{8} = 6 \text{ V}$'
        - 'Solo la de 3 A (la de 12 V en corto): R1 y R2 en paralelo, $V'''' = 3 \cdot 2 = 6 \text{ V}$'
        - 'Suma: $V_a = 6 + 6 = 12 \text{ V}$'

  - titulo: La potencia no se suma
    texto: 'La potencia depende del cuadrado de la corriente. Primero suma corrientes o voltajes y después calcula la potencia.'
    ejemplo:
      enunciado: 'Potencia de R2 en el ejemplo.'
      pasos:
        - 'Bien: $\frac{12^2}{4} = 36 \text{ W}$'
        - 'Mal: $\frac{6^2}{4} + \frac{6^2}{4} = 18 \text{ W}$'

ejercicios:
  - id: sup-01-apagar-corriente
    tipo: multiple_choice
    enunciado: "Al aplicar superposición, ¿con qué se reemplaza una fuente de corriente independiente que se apaga?"
    opciones:
      - "Con un cable"
      - "Con un circuito abierto"
      - "Con un resistor de 1 Ω"
      - "Con una fuente de voltaje de 0 V en paralelo"
    correcta: 1
    explicacion: "Apagar una fuente de corriente es hacer que entregue 0 A. Un elemento por el que no pasa corriente es un circuito abierto. (Una fuente de voltaje apagada, en cambio, da 0 V: es un corto.)"
    pistas:
      - "Apagarla es hacer que su corriente valga cero."
      - "¿Qué elemento no deja pasar nada de corriente?"
    pasos:
      - '$I = 0$ siempre: equivale a quitar la rama.'

  - id: sup-01-lineal
    tipo: fill_pattern
    enunciado: "El principio de superposición solo se puede usar en circuitos ___."
    respuestas_aceptadas: ["lineales", "lineal"]
    explicacion: "La superposición vale cuando la respuesta es proporcional a las fuentes, es decir, en circuitos con resistores, fuentes y elementos que cumplen esa propiedad."
    pistas:
      - "La respuesta debe ser proporcional a cada fuente."
      - "Los resistores ideales cumplen esa propiedad: V es proporcional a I."
    pasos:
      - 'Si $x_1 \to y_1$ y $x_2 \to y_2$, entonces $x_1 + x_2 \to y_1 + y_2$'

  - id: sup-01-aporte-voltaje
    tipo: numeric
    enunciado: "Una fuente de {V} V llega al nodo A por R1 = {R1} Ω; de A a tierra hay R2 = {R2} Ω, y una fuente de corriente de {Is} A también entra al nodo A. Por superposición, ¿cuánto aporta solo la fuente de voltaje al voltaje del nodo A?"
    parametros:
      V: { min: 6, max: 24, paso: 6 }
      R1: { min: 2, max: 10, paso: 2 }
      R2: { min: 2, max: 10, paso: 2 }
      Is: { min: 0.5, max: 3, paso: 0.5 }
    solucion: "V * R2 / (R1 + R2)"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Para ver el aporte de V se apaga la fuente de corriente (se reemplaza por un circuito abierto). Queda un divisor de voltaje: VA' = V·R2/(R1 + R2)."
    pistas:
      - "Apaga la otra fuente. ¿Una fuente de corriente apagada es un corto o un abierto?"
      - "Con la fuente de corriente fuera, R1 y R2 forman un divisor."
    pasos:
      - 'Apaga $I_s$: queda un circuito abierto.'
      - 'Divisor de voltaje: $V_A'' = V \frac{R_2}{R_1 + R_2} = [[V]] \cdot \frac{[[R2]]}{[[= R1 + R2]]} = [[= V * R2 / (R1 + R2) | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: i1, tipo: fuente_corriente, desde: [4, 2], hasta: [4, 0], etiqueta: "[[Is | A]]" }
        - { id: w2, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }
      nodos:
        - { punto: [2, 0], etiqueta: "A" }

  - id: sup-01-total
    tipo: numeric
    enunciado: "En el mismo circuito, una fuente de {V} V llega al nodo A por R1 = {R1} Ω, de A a tierra hay R2 = {R2} Ω y una fuente de corriente de {Is} A entra a A. ¿Cuál es el voltaje total del nodo A?"
    parametros:
      V: { min: 6, max: 24, paso: 6 }
      R1: { min: 2, max: 10, paso: 2 }
      R2: { min: 2, max: 10, paso: 2 }
      Is: { min: 0.5, max: 3, paso: 0.5 }
    solucion: "V * R2 / (R1 + R2) + Is * R1 * R2 / (R1 + R2)"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Aporte de V (Is abierta): V·R2/(R1 + R2). Aporte de Is (V en corto): Is·(R1 ∥ R2). El voltaje total es la suma de los dos aportes."
    pistas:
      - "Calcula un aporte con cada fuente sola."
      - "Al apagar la fuente de voltaje queda un corto: R1 y R2 quedan en paralelo frente a Is."
    pasos:
      - 'Solo V: $V_A'' = V \frac{R_2}{R_1 + R_2} = [[= V * R2 / (R1 + R2) | V]]$'
      - 'Solo Is: $V_A'''' = I_s (R_1 \parallel R_2) = [[= Is * R1 * R2 / (R1 + R2) | V]]$'
      - 'Total: $V_A = V_A'' + V_A'''' = [[= V * R2 / (R1 + R2) + Is * R1 * R2 / (R1 + R2) | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: i1, tipo: fuente_corriente, desde: [4, 2], hasta: [4, 0], etiqueta: "[[Is | A]]" }
        - { id: w2, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }
      nodos:
        - { punto: [2, 0], etiqueta: "A" }

  - id: sup-01-dos-voltajes
    tipo: numeric
    enunciado: "V1 = {V1} V llega al nodo A por R1 = {R1} Ω, V2 = {V2} V llega a A por R2 = {R2} Ω y de A a tierra hay R3 = {R3} Ω. Por superposición, ¿cuánta corriente aporta solo V2 a R3?"
    parametros:
      V1: { min: 6, max: 18, paso: 6 }
      R1: { min: 4, max: 12, paso: 4 }
      V2: { min: 6, max: 18, paso: 6 }
      R2: { min: 4, max: 12, paso: 4 }
      R3: { min: 4, max: 12, paso: 4 }
    solucion: "V2 * (R1 * R3 / (R1 + R3)) / (R2 + R1 * R3 / (R1 + R3)) / R3"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Se apaga V1 (queda un corto), así que R1 queda en paralelo con R3. V2 ve R2 en serie con R1 ∥ R3; el voltaje de A sale del divisor y la corriente de R3 es VA'' / R3."
    pistas:
      - "Apaga V1: una fuente de voltaje apagada es un cable."
      - "R1 y R3 quedan en paralelo; luego usa un divisor de voltaje con R2."
    pasos:
      - 'Apaga V1: $R_1 \parallel R_3 = [[= R1 * R3 / (R1 + R3) | Ω]]$'
      - 'Divisor: $V_A'''' = V_2 \frac{R_1 \parallel R_3}{R_2 + R_1 \parallel R_3} = [[= V2 * (R1 * R3 / (R1 + R3)) / (R2 + R1 * R3 / (R1 + R3)) | V]]$'
      - '$I_3'''' = \frac{V_A''''}{R_3} = [[= V2 * (R1 * R3 / (R1 + R3)) / (R2 + R1 * R3 / (R1 + R3)) / R3 | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "V1 = [[V1 | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r3, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: v2, tipo: fuente_voltaje, desde: [4, 2], hasta: [4, 0], etiqueta: "V2 = [[V2 | V]]" }
        - { id: w1, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w2, tipo: cable, desde: [2, 2], hasta: [0, 2] }
      nodos:
        - { punto: [2, 0], etiqueta: "A" }
---

El **principio de superposición** dice que, en un circuito con varias fuentes independientes, cualquier voltaje o corriente es la **suma de los aportes** de cada fuente actuando sola.

Para calcular el aporte de una fuente, las demás fuentes independientes se **apagan**:

- Una **fuente de voltaje** apagada vale 0 V: se reemplaza por un **corto** (un cable).
- Una **fuente de corriente** apagada vale 0 A: se reemplaza por un **circuito abierto**.

Las fuentes dependientes **no se apagan**; se quedan en todos los subcircuitos.

Procedimiento: apaga todas menos una, resuelve ese circuito más simple, repite con cada fuente y suma los resultados (con su signo).

Solo funciona en circuitos donde la respuesta es proporcional a las fuentes. Y ojo: la **potencia no se superpone**, porque depende del cuadrado de la corriente. Primero suma corrientes o voltajes y después calcula la potencia.
