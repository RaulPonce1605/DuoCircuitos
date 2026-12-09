---
id: nod-01
unidad: u10-nodos
titulo: Análisis de nodos con fuentes independientes
objetivos:
  - Elegir un nodo de referencia y nombrar los voltajes de nodo.
  - Escribir la ecuación de nodo con la Ley de Corrientes de Kirchhoff.
  - Resolver circuitos con fuentes de voltaje y de corriente.
conceptos:
  - Nodo de referencia
  - Voltaje de nodo
  - Ecuación de nodo
aprende:
  - titulo: Paso 1, la referencia
    texto: 'Elige un nodo de referencia (tierra, 0 V), de preferencia el que toca más elementos. A los demás ponles nombre: $V_A$, $V_B$...'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 3], hasta: [0, 0], etiqueta: "12 V" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [3, 0], etiqueta: "R1 = 2 Ω" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [3, 3], etiqueta: "R2 = 6 Ω" }
        - { id: w1, tipo: cable, desde: [3, 0], hasta: [6, 0] }
        - { id: i1, tipo: fuente_corriente, desde: [6, 3], hasta: [6, 0], etiqueta: "2 A" }
        - { id: w2, tipo: cable, desde: [6, 3], hasta: [3, 3] }
        - { id: w3, tipo: cable, desde: [3, 3], hasta: [0, 3] }
      nodos:
        - { punto: [3, 0], etiqueta: "A" }
        - { punto: [3, 3], etiqueta: "0 V" }

  - titulo: Paso 2, la LCK
    texto: 'En cada nodo, la suma de las corrientes que salen es cero. Una fuente de corriente entra directo con su valor: si empuja hacia el nodo, sale con signo menos.'
    formula: '\sum \frac{V_A - V_{vecino}}{R} = 0'
    ejemplo:
      enunciado: 'Escribe la LCK del nodo A del dibujo.'
      pasos:
        - 'Por R1 hacia la fuente: $\frac{V_A - 12}{2}$'
        - 'Por R2 hacia tierra: $\frac{V_A}{6}$'
        - 'La fuente de 2 A empuja hacia A: $-2$'
        - '$\frac{V_A - 12}{2} + \frac{V_A}{6} - 2 = 0$'

  - titulo: Paso 3, resolver
    texto: 'Con N nodos hay N − 1 ecuaciones. Al tener los voltajes, cualquier corriente sale con la Ley de Ohm.'
    ejemplo:
      enunciado: 'Resuelve la ecuación anterior.'
      pasos:
        - 'Multiplica por 6: $3V_A - 36 + V_A - 12 = 0$'
        - '$V_A = \frac{48}{4} = 12 \text{ V}$'
        - 'Por R2 pasan $\frac{12}{6} = 2 \text{ A}$'

  - titulo: Fuente de voltaje a tierra
    texto: 'Una fuente de voltaje conectada a tierra fija el voltaje de su nodo: ese nodo ya no necesita ecuación.'

ejercicios:
  - id: nod-01-referencia
    tipo: multiple_choice
    enunciado: "En el análisis de nodos, ¿qué es el nodo de referencia?"
    opciones:
      - "El nodo con más corriente del circuito"
      - "Un nodo al que se le asignan 0 V y contra el que se miden los demás"
      - "El nodo donde está la fuente más grande"
      - "Cualquier nodo que solo toque un elemento"
    correcta: 1
    explicacion: "El voltaje siempre se mide entre dos puntos. Se elige un nodo (casi siempre el que toca más elementos), se le asigna 0 V y todos los voltajes de nodo se miden contra él."
    pistas:
      - "Un voltaje siempre se mide entre dos puntos."
      - "A ese nodo se le dibuja el símbolo de tierra."
    pasos:
      - 'Referencia: $V_{ref} = 0$; cada voltaje de nodo es $V_k - V_{ref}$'

  - id: nod-01-incognitas
    tipo: fill_pattern
    enunciado: "En el análisis de nodos, las incógnitas que se resuelven son los ___ de nodo."
    respuestas_aceptadas: ["voltajes", "voltaje", "potenciales", "tensiones"]
    explicacion: "Se resuelven los voltajes de cada nodo respecto a la referencia. Con ellos, cualquier corriente sale de la Ley de Ohm."
    pistas:
      - "Es lo que se mide entre un nodo y la tierra."
      - "Se mide en volts."
    pasos:
      - 'Incógnitas: $V_A, V_B, ...$; después $I = \frac{V_A - V_B}{R}$'

  - id: nod-01-fuente-corriente
    tipo: numeric
    enunciado: "Una fuente de corriente de {Is} A entra al nodo A. De A a tierra hay R1 = {R1} Ω, y de A sale R2 = {R2} Ω hacia el positivo de una fuente de {V2} V (con su negativo en tierra). ¿Cuál es el voltaje del nodo A?"
    parametros:
      Is: { min: 0.5, max: 3, paso: 0.5 }
      R1: { min: 4, max: 20, paso: 4 }
      R2: { min: 2, max: 10, paso: 2 }
      V2: { min: 5, max: 20, paso: 5 }
    solucion: "(Is + V2 / R2) / (1 / R1 + 1 / R2)"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La LCK en A dice que lo que entra (Is) es igual a lo que sale: VA/R1 + (VA − V2)/R2. Al despejar queda VA = (Is + V2/R2) / (1/R1 + 1/R2)."
    pistas:
      - "La corriente de la fuente de corriente ya la conoces: va directo a la ecuación."
      - "Iguala la corriente que entra con las dos que salen de A."
    pasos:
      - 'LCK en A: $I_s = \frac{V_A}{R_1} + \frac{V_A - V_2}{R_2}$'
      - '$V_A = \frac{I_s + V_2 / R_2}{1/R_1 + 1/R_2} = \frac{[[= Is + V2 / R2]]}{[[= 1 / R1 + 1 / R2]]} = [[= (Is + V2 / R2) / (1 / R1 + 1 / R2) | V]]$'
    diagrama:
      elementos:
        - { id: i1, tipo: fuente_corriente, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Is | A]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [2, 0] }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: v2, tipo: fuente_voltaje, desde: [4, 2], hasta: [4, 0], etiqueta: "[[V2 | V]]" }
        - { id: w2, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }
      nodos:
        - { punto: [2, 0], etiqueta: "A" }

  - id: nod-01-dos-fuentes
    tipo: numeric
    enunciado: "Una fuente V1 = {V1} V llega al nodo A por R1 = {R1} Ω y otra fuente V2 = {V2} V llega al mismo nodo por R2 = {R2} Ω. De A a tierra hay R3 = {R3} Ω. Las dos fuentes tienen su negativo en tierra. ¿Cuál es el voltaje del nodo A?"
    parametros:
      V1: { min: 6, max: 24, paso: 2 }
      V2: { min: 6, max: 24, paso: 2 }
      R1: { min: 2, max: 10, paso: 2 }
      R2: { min: 2, max: 10, paso: 2 }
      R3: { min: 4, max: 20, paso: 4 }
    solucion: "(V1 / R1 + V2 / R2) / (1 / R1 + 1 / R2 + 1 / R3)"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "En el nodo A las corrientes que salen suman cero: (VA − V1)/R1 + (VA − V2)/R2 + VA/R3 = 0. Al despejar, VA = (V1/R1 + V2/R2) / (1/R1 + 1/R2 + 1/R3)."
    pistas:
      - "Toma tierra como referencia y escribe la LCK en el nodo A."
      - "Escribe cada corriente que sale de A como (VA − voltaje del otro extremo) / R."
    pasos:
      - 'LCK en A: $\frac{V_A - V_1}{R_1} + \frac{V_A - V_2}{R_2} + \frac{V_A}{R_3} = 0$'
      - 'Agrupa: $V_A (\frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3}) = \frac{V_1}{R_1} + \frac{V_2}{R_2}$'
      - '$V_A = \frac{[[= V1 / R1 + V2 / R2]]}{[[= 1 / R1 + 1 / R2 + 1 / R3]]} = [[= (V1 / R1 + V2 / R2) / (1 / R1 + 1 / R2 + 1 / R3) | V]]$'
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

  - id: nod-01-corriente-r3
    tipo: numeric
    enunciado: "En un circuito, V1 = {V1} V llega al nodo A por R1 = {R1} Ω, V2 = {V2} V llega a A por R2 = {R2} Ω y de A a tierra hay R3 = {R3} Ω. ¿Qué corriente baja por R3?"
    parametros:
      V1: { min: 10, max: 20, paso: 5 }
      V2: { min: 5, max: 15, paso: 5 }
      R1: { min: 5, max: 20, paso: 5 }
      R2: { min: 5, max: 20, paso: 5 }
      R3: { min: 10, max: 30, paso: 10 }
    solucion: "(V1 / R1 + V2 / R2) / (1 / R1 + 1 / R2 + 1 / R3) / R3"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Primero se resuelve el voltaje del nodo A con su ecuación de nodo; la corriente de R3 es VA / R3 porque su otro extremo está en tierra."
    pistas:
      - "Encuentra primero el voltaje del nodo A."
      - "R3 tiene un extremo en A y otro en la referencia."
    pasos:
      - '$V_A = \frac{V_1 / R_1 + V_2 / R_2}{1/R_1 + 1/R_2 + 1/R_3} = [[= (V1 / R1 + V2 / R2) / (1 / R1 + 1 / R2 + 1 / R3) | V]]$'
      - '$I_3 = \frac{V_A}{R_3} = [[= (V1 / R1 + V2 / R2) / (1 / R1 + 1 / R2 + 1 / R3) / R3 | A]]$'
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

El **análisis de nodos** organiza la Ley de Corrientes de Kirchhoff (LCK) para resolver cualquier circuito.

1. Elige un **nodo de referencia** (tierra, 0 V). Conviene el que toca más elementos.
2. Ponle nombre al voltaje de cada nodo restante: $V_A$, $V_B$...
3. En cada nodo escribe la LCK: la suma de las corrientes que salen es cero. La corriente que sale de A por un resistor hacia el nodo B es $\frac{V_A - V_B}{R}$.
4. Resuelve el sistema de ecuaciones.

Una **fuente de corriente** entra directo en la ecuación con su valor. Una **fuente de voltaje** conectada a tierra fija el voltaje de su nodo, así que ese nodo ya no necesita ecuación.

Con N nodos se necesitan N − 1 ecuaciones. Cuando ya tienes los voltajes de nodo, cualquier corriente sale de la Ley de Ohm.
