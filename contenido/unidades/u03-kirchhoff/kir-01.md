---
id: kir-01
unidad: u03-kirchhoff
titulo: Leyes de Kirchhoff
objetivos:
  - Aplicar la Ley de Corrientes de Kirchhoff en un nodo.
  - Aplicar la Ley de Voltajes de Kirchhoff en una malla.
  - Resolver una malla con fuentes que se oponen.
conceptos:
  - Nodo y malla
  - Ley de Corrientes de Kirchhoff (LCK)
  - Ley de Voltajes de Kirchhoff (LVK)
  - Conservación de la carga y de la energía
aprende:
  - titulo: Nodos y mallas
    texto: 'Un nodo es un punto donde se unen dos o más elementos. Una malla es un camino cerrado que no pasa dos veces por el mismo nodo.'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 3], hasta: [0, 0], etiqueta: "V" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [3, 0], etiqueta: "R1" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [3, 3], etiqueta: "R2" }
        - { id: w1, tipo: cable, desde: [3, 0], hasta: [6, 0] }
        - { id: r3, tipo: resistor, desde: [6, 0], hasta: [6, 3], etiqueta: "R3" }
        - { id: w2, tipo: cable, desde: [6, 3], hasta: [3, 3] }
        - { id: w3, tipo: cable, desde: [3, 3], hasta: [0, 3] }
      nodos:
        - { punto: [3, 0], etiqueta: "nodo" }

  - titulo: Ley de Corrientes (LCK)
    texto: 'Toda la corriente que entra a un nodo tiene que salir: la carga no se acumula ni se pierde.'
    formula: '\sum I_{entran} = \sum I_{salen}'
    ejemplo:
      enunciado: 'A un nodo entran 5 A y salen dos ramas. Por una salen 2 A.'
      pasos:
        - '$5 = 2 + I_2$'
        - '$I_2 = 5 - 2 = 3 \text{ A}$'

  - titulo: Ley de Voltajes (LVK)
    texto: 'Al recorrer una malla cerrada, la suma de los voltajes es cero: lo que suben las fuentes lo bajan los resistores. Es la conservación de la energía.'
    formula: '\sum V = 0'
    ejemplo:
      enunciado: 'Una fuente de 12 V con dos resistores en serie. Uno tiene 5 V.'
      pasos:
        - '$12 - 5 - V_2 = 0$'
        - '$V_2 = 7 \text{ V}$'

  - titulo: Signos al recorrer
    texto: 'Una fuente que se recorre de − a + suma; un resistor recorrido en el sentido de la corriente resta I · R. Si dos fuentes se oponen, mueve la corriente su diferencia.'
    ejemplo:
      enunciado: 'Una malla con 12 V y 4 V enfrentadas y 2 Ω en total.'
      pasos:
        - 'Voltaje neto: $12 - 4 = 8 \text{ V}$'
        - '$I = \frac{8}{2} = 4 \text{ A}$, en el sentido de la fuente de 12 V'

ejercicios:
  - id: kir-01-principio-lck
    tipo: multiple_choice
    enunciado: "¿En qué principio físico se basa la Ley de Corrientes de Kirchhoff?"
    opciones:
      - "Conservación de la energía"
      - "Conservación de la carga"
      - "Ley de Ohm"
      - "Conservación del momento"
    correcta: 1
    explicacion: "La corriente es carga en movimiento. Como la carga no se crea ni se destruye en un nodo, lo que entra debe salir. La LVK, en cambio, se basa en la conservación de la energía."
    pistas:
      - "La LCK habla de lo que entra y sale de un nodo."
      - "¿Qué es lo que realmente fluye por los cables?"

  - id: kir-01-lvk-suma
    tipo: fill_pattern
    enunciado: "La Ley de Voltajes de Kirchhoff dice que la suma de los voltajes alrededor de una malla cerrada es igual a ___."
    respuestas_aceptadas: ["0", "cero", "0 V"]
    explicacion: "Al recorrer una malla y regresar al punto de partida, el potencial vuelve a su valor inicial: la suma de subidas y caídas es 0."
    pistas:
      - "Recorre la malla y regresa al punto de partida: ¿cuánto cambió el potencial al final?"
      - "Lo que suben las fuentes lo bajan los resistores."

  - id: kir-01-lck
    tipo: numeric
    enunciado: "A un nodo entran dos corrientes de {I1} A y {I2} A, y de él salen dos ramas. La corriente en una de las ramas de salida es de {I3} A. ¿Cuánta corriente sale por la otra rama?"
    parametros:
      I1: { min: 2, max: 10, paso: 1 }
      I2: { min: 2, max: 10, paso: 1 }
      I3: { min: 0.5, max: 3.5, paso: 0.5 }
    solucion: "I1 + I2 - I3"
    pasos:
      - 'LCK: lo que entra al nodo es igual a lo que sale: $I_1 + I_2 = I_3 + I_4$'
      - '$I_4 = [[I1]] + [[I2]] - [[I3]] = [[= I1 + I2 - I3 | A]]$'
    diagrama:
      elementos:
        - { id: a1, tipo: amperimetro, desde: [0, 2], hasta: [2, 2], etiqueta: "entra [[I1 | A]]" }
        - { id: a2, tipo: amperimetro, desde: [2, 4], hasta: [2, 2], etiqueta: "entra [[I2 | A]]" }
        - { id: a3, tipo: amperimetro, desde: [2, 2], hasta: [4, 2], etiqueta: "sale [[I3 | A]]" }
        - { id: a4, tipo: amperimetro, desde: [2, 2], hasta: [2, 0], etiqueta: "sale ?" }
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.01 }
    explicacion: "Por LCK, lo que entra al nodo es igual a lo que sale: I1 + I2 = I3 + I. Despejando, I = I1 + I2 − I3."
    pistas:
      - "Toda la corriente que entra a un nodo tiene que salir."
      - "Suma lo que entra y resta lo que ya sabes que sale."

  - id: kir-01-lvk
    tipo: numeric
    enunciado: "Una malla tiene una fuente de {Vs} V y tres resistores en serie. En dos de ellos se miden caídas de {V1} V y {V2} V. ¿Cuál es la caída en el tercer resistor?"
    parametros:
      Vs: { min: 20, max: 30, paso: 1 }
      V1: { min: 2, max: 8, paso: 1 }
      V2: { min: 2, max: 8, paso: 1 }
    solucion: "Vs - V1 - V2"
    pasos:
      - 'LVK: la fuente es igual a la suma de las caídas: $V_s = V_1 + V_2 + V_3$'
      - '$V_3 = [[Vs]] - [[V1]] - [[V2]] = [[= Vs - V1 - V2 | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Vs | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1: [[V1 | V]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2: [[V2 | V]]" }
        - { id: r3, tipo: resistor, desde: [2, 2], hasta: [0, 2], etiqueta: "R3: ?" }
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.01 }
    explicacion: "Por LVK, al recorrer la malla la suma de voltajes es cero: Vs − V1 − V2 − V3 = 0. Despejando, V3 = Vs − V1 − V2."
    pistas:
      - "Recorre la malla completa sumando subidas y restando caídas."
      - "Lo que sube la fuente debe ser igual a la suma de lo que bajan los resistores."

  - id: kir-01-fuentes-opuestas
    tipo: numeric
    enunciado: "Una malla tiene dos fuentes que se oponen, una de {V1} V y otra de {V2} V, y dos resistores de {R1} Ω y {R2} Ω, todo en serie. ¿Cuál es la corriente?"
    parametros:
      V1: { min: 10, max: 24, paso: 1 }
      V2: { min: 1, max: 9, paso: 1 }
      R1: { min: 1, max: 10, paso: 1 }
      R2: { min: 1, max: 10, paso: 1 }
    solucion: "(V1 - V2) / (R1 + R2)"
    pasos:
      - 'Las fuentes se oponen: el voltaje neto es $V_1 - V_2 = [[= V1 - V2 | V]]$'
      - 'En serie las resistencias se suman: $R_1 + R_2 = [[= R1 + R2 | Ω]]$'
      - '$I = \frac{V_1 - V_2}{R_1 + R_2} = [[= (V1 - V2) / (R1 + R2) | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "V1 = [[V1 | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: v2, tipo: fuente_voltaje, desde: [2, 2], hasta: [2, 0], etiqueta: "V2 = [[V2 | V]]" }
        - { id: r2, tipo: resistor, desde: [2, 2], hasta: [0, 2], etiqueta: "R2 = [[R2 | Ω]]" }
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "LVK en el sentido de la fuente mayor: V1 − I · R1 − V2 − I · R2 = 0. Entonces I = (V1 − V2) / (R1 + R2), y circula en el sentido que impone la fuente mayor."
    pistas:
      - "Plantea LVK recorriendo la malla en el sentido de la fuente mayor."
      - "Si las fuentes se oponen, el voltaje neto es la diferencia entre ellas."
---

Un **nodo** es un punto donde se unen dos o más elementos. Una **malla** es un camino cerrado que no pasa dos veces por el mismo nodo.

La **Ley de Corrientes de Kirchhoff (LCK)** dice que toda la corriente que entra a un nodo tiene que salir: Σ I que entran = Σ I que salen. Se basa en la **conservación de la carga**: en un nodo la carga no se acumula ni se pierde.

Por ejemplo, si a un nodo entran 5 A y salen dos ramas, y por una salen 2 A, por la otra salen 5 − 2 = 3 A.

La **Ley de Voltajes de Kirchhoff (LVK)** dice que, al recorrer cualquier malla cerrada, la suma de los voltajes es cero: Σ V = 0. Lo que suben las fuentes lo bajan los resistores. Se basa en la **conservación de la energía**.

Para aplicar LVK se elige un sentido de recorrido. Una fuente que se recorre de − a + suma su voltaje; un resistor que se recorre en el sentido de la corriente resta I · R. Si dos fuentes de una malla se oponen, el voltaje neto que mueve la corriente es su diferencia, y la corriente circula en el sentido que impone la fuente mayor.
