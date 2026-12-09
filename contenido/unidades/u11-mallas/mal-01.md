---
id: mal-01
unidad: u11-mallas
titulo: Análisis de mallas
objetivos:
  - Definir las corrientes de malla de un circuito plano.
  - Escribir la ecuación de cada malla con la Ley de Voltajes de Kirchhoff.
  - Manejar una fuente de corriente en una rama exterior.
conceptos:
  - Corriente de malla
  - Ecuación de malla
  - Resistencia compartida
aprende:
  - titulo: Corrientes de malla
    texto: 'En cada ventana del circuito se dibuja una corriente de malla, todas en el mismo sentido (por ejemplo, horario). Funciona en circuitos que se dibujan sin cables cruzados.'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 3], hasta: [0, 0], etiqueta: "V1 = 18 V" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [3, 0], etiqueta: "R1 = 4 Ω" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [3, 3], etiqueta: "R2 = 2 Ω" }
        - { id: r3, tipo: resistor, desde: [3, 0], hasta: [6, 0], etiqueta: "R3 = 4 Ω" }
        - { id: v2, tipo: fuente_voltaje, desde: [6, 3], hasta: [6, 0], etiqueta: "V2 = 6 V" }
        - { id: w1, tipo: cable, desde: [6, 3], hasta: [3, 3] }
        - { id: w2, tipo: cable, desde: [3, 3], hasta: [0, 3] }

  - titulo: El resistor compartido
    texto: 'Por un resistor que comparten dos mallas pasa la diferencia de sus corrientes. En la malla 1 aparece como $I_1 (R_1 + R_2) - I_2 R_2$.'
    formula: 'I_{R2} = I_1 - I_2'

  - titulo: Ejemplo de dos mallas
    texto: 'Una LVK por malla y se resuelve el sistema. Las fuentes que empujan a favor de la corriente de malla van con signo +.'
    ejemplo:
      enunciado: 'Resuelve el circuito del dibujo con $I_1$ e $I_2$ en sentido horario.'
      pasos:
        - 'Malla 1: $6I_1 - 2I_2 = 18$'
        - 'Malla 2: V2 empuja en contra: $-2I_1 + 6I_2 = -6$'
        - 'De la segunda, $I_1 = 3I_2 + 3$. Sustituye: $16I_2 = 0$'
        - '$I_2 = 0 \text{ A}$ e $I_1 = 3 \text{ A}$'

  - titulo: Fuente de corriente exterior
    texto: 'Si una fuente de corriente está sola en una rama exterior, fija la corriente de su malla, y esa malla ya no necesita ecuación.'

ejercicios:
  - id: mal-01-que-es
    tipo: multiple_choice
    enunciado: "¿Qué es una corriente de malla?"
    opciones:
      - "La corriente más grande del circuito"
      - "Una corriente imaginaria que recorre toda una malla y sirve como incógnita"
      - "La corriente que entrega la fuente principal"
      - "La corriente que pasa por un nodo"
    correcta: 1
    explicacion: "Se imagina una corriente que da la vuelta completa a cada malla. La corriente real de una rama compartida es la diferencia de las dos corrientes de malla que pasan por ella."
    pistas:
      - "Se dibuja como una flecha circular dentro de cada malla."
      - "En una rama que comparten dos mallas, la corriente real es una resta."
    pasos:
      - 'En R2 compartida: $I_{R2} = I_1 - I_2$'

  - id: mal-01-ley
    tipo: fill_pattern
    enunciado: "En el análisis de mallas se escribe, en cada malla, la Ley de ___ de Kirchhoff."
    respuestas_aceptadas: ["voltajes", "voltaje", "tensiones", "LVK"]
    explicacion: "Cada ecuación de malla dice que la suma de los voltajes alrededor de la malla es cero (LVK)."
    pistas:
      - "No es la ley de los nodos."
      - "Es la ley que suma caídas y subidas alrededor de un camino cerrado."
    pasos:
      - '$\text{Σ} V = 0$ alrededor de cada malla'

  - id: mal-01-corriente-i1
    tipo: numeric
    enunciado: "Un circuito tiene dos mallas lado a lado. La malla 1 tiene una fuente de {V} V y R1 = {R1} Ω; las dos mallas comparten R2 = {R2} Ω; la malla 2 solo tiene R3 = {R3} Ω. ¿Cuánto vale la corriente de la malla 1?"
    parametros:
      V: { min: 6, max: 30, paso: 6 }
      R1: { min: 2, max: 10, paso: 2 }
      R2: { min: 4, max: 12, paso: 4 }
      R3: { min: 2, max: 10, paso: 2 }
    solucion: "V * (R2 + R3) / (R1 * (R2 + R3) + R2 * R3)"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Malla 1: V = I1(R1 + R2) − I2·R2. Malla 2: 0 = I2(R2 + R3) − I1·R2, de donde I2 = I1·R2/(R2 + R3). Al sustituir: I1 = V(R2 + R3) / (R1(R2 + R3) + R2·R3)."
    pistas:
      - "Escribe una ecuación por malla; R2 aparece en las dos."
      - "De la malla 2 despeja I2 en función de I1 y sustituye en la malla 1."
    pasos:
      - 'Malla 1: $V = I_1 (R_1 + R_2) - I_2 R_2$'
      - 'Malla 2: $0 = I_2 (R_2 + R_3) - I_1 R_2 \to I_2 = I_1 \frac{R_2}{R_2 + R_3}$'
      - '$I_1 = \frac{V (R_2 + R_3)}{R_1 (R_2 + R_3) + R_2 R_3} = [[= V * (R2 + R3) / (R1 * (R2 + R3) + R2 * R3) | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: r3, tipo: resistor, desde: [4, 0], hasta: [4, 2], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: w2, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }

  - id: mal-01-fuente-corriente
    tipo: numeric
    enunciado: "La malla 1 tiene una fuente de {V} V y R1 = {R1} Ω, y comparte R2 = {R2} Ω con la malla 2. En la rama exterior de la malla 2 hay una fuente de corriente que impone {Is} A en sentido horario. ¿Cuánto vale la corriente de la malla 1 (horaria)?"
    parametros:
      V: { min: 6, max: 24, paso: 6 }
      R1: { min: 2, max: 10, paso: 2 }
      R2: { min: 2, max: 10, paso: 2 }
      Is: { min: 0.5, max: 2, paso: 0.5 }
    solucion: "(V + Is * R2) / (R1 + R2)"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La fuente de corriente está sola en una rama exterior, así que fija la corriente de su malla: I2 = Is. Solo queda la ecuación de la malla 1: V = I1(R1 + R2) − Is·R2, de donde I1 = (V + Is·R2)/(R1 + R2)."
    pistas:
      - "Una fuente de corriente sola en una rama exterior te regala una corriente de malla."
      - "Sustituye I2 en la ecuación de la malla 1."
    pasos:
      - 'La fuente de corriente fija $I_2 = I_s = [[Is | A]]$'
      - 'Malla 1: $V = I_1 (R_1 + R_2) - I_s R_2$'
      - '$I_1 = \frac{V + I_s R_2}{R_1 + R_2} = \frac{[[= V + Is * R2]]}{[[= R1 + R2]]} = [[= (V + Is * R2) / (R1 + R2) | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: i1, tipo: fuente_corriente, desde: [4, 0], hasta: [4, 2], etiqueta: "[[Is | A]]" }
        - { id: w2, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }

  - id: mal-01-dos-fuentes
    tipo: numeric
    enunciado: "Dos mallas comparten R2 = {R2} Ω. La malla 1 tiene V1 = {V1} V y R1 = {R1} Ω; la malla 2 tiene R3 = {R3} Ω y V2 = {V2} V. Las dos fuentes tienen el positivo arriba. ¿Cuánto vale la corriente de la malla 1 (en sentido horario)?"
    parametros:
      R2: { min: 4, max: 12, paso: 4 }
      V1: { min: 12, max: 24, paso: 4 }
      R1: { min: 2, max: 6, paso: 2 }
      R3: { min: 2, max: 6, paso: 2 }
      V2: { min: 3, max: 9, paso: 3 }
    solucion: "(V1 - (V1 / R1 + V2 / R3) / (1 / R1 + 1 / R2 + 1 / R3)) / R1"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Con las corrientes de malla en sentido horario: malla 1, V1 = I1(R1 + R2) − I2·R2; malla 2, −V2 = I2(R2 + R3) − I1·R2. Al resolver el sistema se obtiene I1. También sale de calcular el voltaje del nodo de arriba de R2 y aplicar I1 = (V1 − VA)/R1."
    pistas:
      - "En la malla 2, la fuente V2 empuja en contra del sentido horario: entra con signo negativo."
      - "Resuelve el sistema de dos ecuaciones con dos incógnitas."
    pasos:
      - 'Malla 1: $V_1 = I_1 (R_1 + R_2) - I_2 R_2$'
      - 'Malla 2: $-V_2 = I_2 (R_2 + R_3) - I_1 R_2$'
      - 'El nodo de arriba de R2 queda en $V_A = [[= (V1 / R1 + V2 / R3) / (1 / R1 + 1 / R2 + 1 / R3) | V]]$'
      - '$I_1 = \frac{V_1 - V_A}{R_1} = [[= (V1 - (V1 / R1 + V2 / R3) / (1 / R1 + 1 / R2 + 1 / R3)) / R1 | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "V1 = [[V1 | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: r3, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: v2, tipo: fuente_voltaje, desde: [4, 2], hasta: [4, 0], etiqueta: "V2 = [[V2 | V]]" }
        - { id: w1, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w2, tipo: cable, desde: [2, 2], hasta: [0, 2] }
---

El **análisis de mallas** organiza la Ley de Voltajes de Kirchhoff (LVK). Funciona en circuitos **planos** (que se pueden dibujar sin cables cruzados).

1. Dibuja una **corriente de malla** en cada ventana del circuito, todas en el mismo sentido (por ejemplo, horario).
2. En cada malla escribe la LVK: la suma de los voltajes alrededor es cero.
3. En un resistor que comparten dos mallas, la corriente real es la **diferencia** de las dos corrientes de malla. Por eso en la ecuación de la malla 1 aparece $I_1 (R_1 + R_2) - I_2 R_2$.
4. Resuelve el sistema.

Una fuente que empuja en el mismo sentido que la corriente de malla entra con signo positivo; si empuja en contra, con signo negativo.

Si una **fuente de corriente** está sola en una rama exterior, fija directamente la corriente de su malla, y esa malla ya no necesita ecuación.
