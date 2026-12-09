---
id: kir-02
unidad: u03-kirchhoff
titulo: Análisis de nodos y de mallas
objetivos:
  - Plantear las ecuaciones de nodo con LCK y resolver voltajes de nodo.
  - Plantear las ecuaciones de malla con LVK y resolver corrientes de malla.
  - Saber cuántas ecuaciones se necesitan en cada método.
conceptos:
  - Nodo de referencia
  - Análisis de nodos
  - Análisis de mallas
  - Corriente de malla
aprende:
  - titulo: Métodos ordenados
    texto: 'Cuando el circuito no se reduce con serie y paralelo, se plantea un sistema de ecuaciones: con LCK en los nodos o con LVK en las mallas.'

  - titulo: Análisis de nodos
    texto: 'Se elige un nodo de referencia (0 V) y en cada nodo se suman las corrientes que salen, escritas como diferencia de voltajes entre R.'
    formula: 'I = \frac{V_{nodo} - V_{vecino}}{R}'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 3], hasta: [0, 0], etiqueta: "10 V" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [3, 0], etiqueta: "R1 = 2 Ω" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [3, 3], etiqueta: "R2 = 4 Ω" }
        - { id: w1, tipo: cable, desde: [3, 0], hasta: [6, 0] }
        - { id: r3, tipo: resistor, desde: [6, 0], hasta: [6, 3], etiqueta: "R3 = 4 Ω" }
        - { id: w2, tipo: cable, desde: [6, 3], hasta: [3, 3] }
        - { id: w3, tipo: cable, desde: [3, 3], hasta: [0, 3] }
      nodos:
        - { punto: [3, 0], etiqueta: "V1" }
    ejemplo:
      enunciado: '¿Cuánto vale V1?'
      pasos:
        - 'LCK en V1: $\frac{V_1 - 10}{2} + \frac{V_1}{4} + \frac{V_1}{4} = 0$'
        - 'Multiplica por 4: $2V_1 - 20 + V_1 + V_1 = 0$'
        - '$V_1 = 5 \text{ V}$'

  - titulo: Análisis de mallas
    texto: 'A cada ventana se le asigna una corriente de malla, en sentido horario, y se aplica LVK. Un resistor compartido lleva la diferencia de las dos corrientes.'
    formula: 'I_{R} = I_1 - I_2'

  - titulo: ¿Cuál conviene?
    texto: 'El que dé menos ecuaciones. Nodos si hay pocos nodos o fuentes de corriente; mallas si hay pocas mallas o fuentes de voltaje. Con n nodos se necesitan n − 1 ecuaciones.'

ejercicios:
  - id: kir-02-numero-ecuaciones
    tipo: multiple_choice
    enunciado: "Un circuito tiene 4 nodos. ¿Cuántas ecuaciones de nodo se necesitan para resolverlo?"
    opciones:
      - "2"
      - "3"
      - "4"
      - "5"
    correcta: 1
    explicacion: "Se elige un nodo como referencia (0 V). Quedan 4 − 1 = 3 voltajes desconocidos, así que se necesitan 3 ecuaciones."
    pistas:
      - "No todos los nodos tienen un voltaje desconocido."
      - "Uno de los nodos se usa como referencia y vale 0 V."

  - id: kir-02-ley-nodos
    tipo: fill_pattern
    enunciado: "En el análisis de nodos se aplica la Ley de ___ de Kirchhoff en cada nodo."
    respuestas_aceptadas: ["corrientes", "corriente"]
    explicacion: "En el análisis de nodos se escribe LCK (Ley de Corrientes) en cada nodo; en el de mallas se escribe LVK (Ley de Voltajes) en cada malla."
    pistas:
      - "En un nodo se juntan varias ramas: ¿qué magnitud entra y sale por ellas?"
      - "Es la ley que dice que lo que entra a un nodo tiene que salir."

  - id: kir-02-diagrama-malla
    tipo: circuit_diagram
    enunciado: "Toca los tres elementos que forman la malla de la izquierda."
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "V1" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [1, 0] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "R1" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "R2" }
        - { id: w2, tipo: cable, desde: [3, 0], hasta: [4, 0] }
        - { id: r3, tipo: resistor, desde: [4, 0], hasta: [6, 0], etiqueta: "R3" }
        - { id: v2, tipo: fuente_voltaje, desde: [6, 0], hasta: [6, 2], etiqueta: "V2" }
        - { id: w3, tipo: cable, desde: [6, 2], hasta: [3, 2] }
        - { id: w4, tipo: cable, desde: [3, 2], hasta: [0, 2] }
    correctos: [v1, r1, r2]
    explicacion: "Una malla es un camino cerrado que no tiene otro camino cerrado adentro. La de la izquierda pasa por la fuente de la izquierda, por R1 y regresa por R2, que es la rama que comparten las dos mallas."
    pistas:
      - "Una malla es un camino cerrado del circuito que no encierra a otro."
      - "La rama del centro pertenece a las dos mallas."

  - id: kir-02-voltaje-nodo
    tipo: numeric
    enunciado: "Una fuente de {Vs} V alimenta el nodo A a través de R1 = {R1} Ω. Desde A bajan a tierra R2 = {R2} Ω y R3 = {R3} Ω. ¿Cuál es el voltaje del nodo A?"
    parametros:
      Vs: { min: 5, max: 24, paso: 1 }
      R1: { min: 1, max: 12, paso: 1 }
      R2: { min: 1, max: 12, paso: 1 }
      R3: { min: 1, max: 12, paso: 1 }
    solucion: "Vs * (R2 * R3 / (R2 + R3)) / (R1 + R2 * R3 / (R2 + R3))"
    pasos:
      - 'R2 y R3 están en paralelo: $R_2 \parallel R_3 = [[= R2 * R3 / (R2 + R3) | Ω]]$'
      - 'Divisor de voltaje: $V_A = V_s \frac{R_2 \parallel R_3}{R_1 + R_2 \parallel R_3}$'
      - '$V_A = [[= Vs * (R2 * R3 / (R2 + R3)) / (R1 + R2 * R3 / (R2 + R3)) | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Vs | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: r3, tipo: resistor, desde: [4, 0], hasta: [4, 2], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: w2, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }
      nodos:
        - { punto: [2, 0], etiqueta: "A" }
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "LCK en A: la corriente que llega por R1 sale por R2 y R3, así que (VA − Vs) / R1 + VA / R2 + VA / R3 = 0. Al despejar VA queda un divisor de voltaje entre R1 y el paralelo de R2 y R3."
    pistas:
      - "Toma la tierra como 0 V y escribe LCK en el nodo A."
      - "La corriente que llega por R1 es (Vs − VA) / R1; la que sale por cada resistor a tierra es VA / R."

  - id: kir-02-fuente-corriente
    tipo: numeric
    enunciado: "Una fuente de corriente inyecta {Is} A al nodo A. De A a tierra hay R1 = {R1} Ω; de A al nodo B hay R2 = {R2} Ω; de B a tierra hay R3 = {R3} Ω. ¿Cuál es el voltaje del nodo A?"
    parametros:
      Is: { min: 1, max: 5, paso: 0.5 }
      R1: { min: 2, max: 20, paso: 2 }
      R2: { min: 1, max: 10, paso: 1 }
      R3: { min: 1, max: 10, paso: 1 }
    solucion: "Is * R1 * (R2 + R3) / (R1 + R2 + R3)"
    pasos:
      - 'Desde A hay dos caminos a tierra: R1 y la serie $R_2 + R_3 = [[= R2 + R3 | Ω]]$'
      - 'Resistencia vista desde A: $R_A = R_1 \parallel (R_2 + R_3) = [[= R1 * (R2 + R3) / (R1 + R2 + R3) | Ω]]$'
      - '$V_A = I_s R_A = [[= Is * R1 * (R2 + R3) / (R1 + R2 + R3) | V]]$'
    diagrama:
      elementos:
        - { id: i1, tipo: fuente_corriente, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Is | A]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [2, 0] }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: r3, tipo: resistor, desde: [4, 0], hasta: [4, 2], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: w2, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }
      nodos:
        - { punto: [2, 0], etiqueta: "A" }
        - { punto: [4, 0], etiqueta: "B" }
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Nodo B: (VA − VB) / R2 = VB / R3. Nodo A: Is = VA / R1 + (VA − VB) / R2. Al resolver el sistema, la fuente ve a R1 en paralelo con (R2 + R3), así que VA = Is · R1 · (R2 + R3) / (R1 + R2 + R3)."
    pistas:
      - "Hay dos nodos desconocidos: plantea LCK en A y en B."
      - "Del nodo B despeja VB en función de VA y sustitúyelo en la ecuación de A."

  - id: kir-02-mallas
    tipo: numeric
    enunciado: "Un circuito tiene dos mallas lado a lado. La malla 1 tiene una fuente de {V} V y R1 = {R1} Ω. Las dos mallas comparten R2 = {R2} Ω. La malla 2 solo tiene R3 = {R3} Ω. ¿Qué corriente pasa por R2?"
    parametros:
      V: { min: 5, max: 24, paso: 1 }
      R1: { min: 1, max: 10, paso: 1 }
      R2: { min: 1, max: 10, paso: 1 }
      R3: { min: 1, max: 10, paso: 1 }
    solucion: "V * R3 / (R1 * (R2 + R3) + R2 * R3)"
    pasos:
      - 'Malla 1: $V = I_1 (R_1 + R_2) - I_2 R_2$'
      - 'Malla 2: $0 = I_2 (R_2 + R_3) - I_1 R_2$'
      - 'Por R2 pasa $I_1 - I_2 = \frac{V R_3}{R_1 (R_2 + R_3) + R_2 R_3} = [[= V * R3 / (R1 * (R2 + R3) + R2 * R3) | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: r3, tipo: resistor, desde: [4, 0], hasta: [4, 2], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: w2, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Con I1 e I2 en sentido horario: malla 1, V = R1 · I1 + R2 · (I1 − I2); malla 2, 0 = R2 · (I2 − I1) + R3 · I2. Al resolver, la corriente en R2 es I1 − I2 = V · R3 / (R1 · (R2 + R3) + R2 · R3)."
    pistas:
      - "Asigna una corriente de malla I1 e I2, las dos en sentido horario, y plantea LVK en cada malla."
      - "Por R2 pasan las dos corrientes de malla en sentidos opuestos, así que su corriente es I1 − I2."
---

El **análisis de nodos** y el **análisis de mallas** son métodos ordenados para resolver circuitos que no se reducen solo con serie y paralelo. En los dos se obtiene un sistema de ecuaciones.

En el análisis de nodos se elige un **nodo de referencia** (tierra, 0 V) y se nombran los voltajes de los demás nodos. En cada uno se aplica LCK escribiendo la corriente de cada resistor como (V_nodo − V_vecino) / R. Con n nodos se necesitan n − 1 ecuaciones.

Por ejemplo, si una fuente de 10 V alimenta el nodo V1 a través de 2 Ω, y desde V1 bajan a tierra dos resistores de 4 Ω: (V1 − 10) / 2 + V1 / 4 + V1 / 4 = 0, de donde V1 = 5 V.

En el análisis de mallas se asigna una **corriente de malla** a cada ventana del circuito, normalmente en sentido horario, y se aplica LVK en cada una. Un resistor compartido por dos mallas lleva la diferencia de las dos corrientes de malla.

Se elige el método que dé menos ecuaciones: nodos si hay pocos nodos o fuentes de corriente; mallas si hay pocas mallas o fuentes de voltaje.
