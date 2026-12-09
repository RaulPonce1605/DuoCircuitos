---
id: nod-02
unidad: u10-nodos
titulo: Nodos con fuentes dependientes
objetivos:
  - Reconocer los cuatro tipos de fuentes dependientes.
  - Escribir la variable de control en términos de los voltajes de nodo.
  - Resolver circuitos de un nodo con fuentes dependientes.
conceptos:
  - Fuente dependiente
  - Variable de control
  - Análisis de nodos con fuentes dependientes
aprende:
  - titulo: Fuentes dependientes
    texto: 'Su valor depende de un voltaje o de una corriente de otra parte del circuito, la variable de control. Se dibujan como un rombo.'
    formula: 'a V_x \; r I_x \; g V_x \; b I_x'

  - titulo: Las cuatro clases
    texto: 'Voltaje controlada por voltaje ($a V_x$, sin unidad), voltaje controlada por corriente ($r I_x$, en Ω), corriente controlada por voltaje ($g V_x$, en A/V) y corriente controlada por corriente ($b I_x$, sin unidad).'

  - titulo: Nodos con fuente dependiente
    texto: 'Escribe las ecuaciones como si fuera independiente, luego escribe la variable de control con los voltajes de nodo y sustituye.'
    ejemplo:
      enunciado: 'En el nodo A entran 6 A de una fuente y bajan a tierra 4 Ω y una fuente dependiente de $0.5 I_x$ A, donde $I_x$ es la corriente del resistor.'
      pasos:
        - 'LCK en A: $\frac{V_A}{4} + 0.5 I_x - 6 = 0$'
        - 'Variable de control: $I_x = \frac{V_A}{4}$'
        - 'Sustituye: $\frac{V_A}{4} + \frac{V_A}{8} = 6$, así que $V_A = 16 \text{ V}$'

  - titulo: Nunca se apagan
    texto: 'Las fuentes dependientes no se apagan: su valor lo decide el propio circuito.'

ejercicios:
  - id: nod-02-que-es
    tipo: multiple_choice
    enunciado: "¿Qué tiene de especial una fuente dependiente?"
    opciones:
      - "Siempre entrega 0 V"
      - "Su valor depende de un voltaje o de una corriente de otra parte del circuito"
      - "Solo funciona en corriente alterna"
      - "Se apaga sola cuando el circuito se calienta"
    correcta: 1
    explicacion: "Una fuente dependiente (o controlada) no tiene un valor fijo: es una constante por una variable de control, que es un voltaje o una corriente de otro elemento. Así se modelan transistores y amplificadores."
    pistas:
      - "La palabra clave es dependiente: ¿de qué depende?"
      - "Su valor se escribe como una constante por otra magnitud del circuito."
    pasos:
      - 'Ejemplos: $g V_x$, $a V_x$, $b I_x$, $r I_x$'

  - id: nod-02-simbolo
    tipo: fill_pattern
    enunciado: "En los diagramas, una fuente dependiente se dibuja con la forma de un ___."
    respuestas_aceptadas: ["rombo", "diamante"]
    explicacion: "Las fuentes independientes se dibujan con un círculo y las dependientes con un rombo, para distinguirlas a simple vista."
    pistas:
      - "No es un círculo como las fuentes independientes."
      - "Es un cuadrado girado 45°."
    pasos:
      - 'Círculo: fuente independiente. La otra figura: fuente dependiente.'

  - id: nod-02-transconductancia
    tipo: numeric
    enunciado: "Una fuente de {Is} A inyecta corriente al nodo A. De A a tierra hay R1 = {R1} Ω y una fuente de corriente dependiente que saca de A una corriente de {g} · VA (g en A/V). ¿Cuál es el voltaje del nodo A?"
    parametros:
      Is: { min: 1, max: 5, paso: 1 }
      R1: { min: 10, max: 50, paso: 10 }
      g: { min: 0.01, max: 0.1, paso: 0.01 }
    solucion: "Is / (1 / R1 + g)"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La LCK en A: Is = VA/R1 + g·VA. La fuente dependiente ya está escrita con el voltaje de nodo, así que se agrupa y se despeja: VA = Is / (1/R1 + g)."
    pistas:
      - "Escribe la LCK en A con las tres corrientes."
      - "La corriente de la fuente dependiente también depende de VA: agrúpala con VA/R1."
    pasos:
      - 'LCK en A: $I_s = \frac{V_A}{R_1} + g V_A$'
      - '$V_A = \frac{I_s}{1/R_1 + g} = \frac{[[Is]]}{[[= 1 / R1 + g]]} = [[= Is / (1 / R1 + g) | V]]$'
    diagrama:
      elementos:
        - { id: i1, tipo: fuente_corriente, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Is | A]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [2, 0] }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: w2, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: g1, tipo: fuente_corriente_dependiente, desde: [4, 0], hasta: [4, 2], etiqueta: "[[g]] · VA" }
        - { id: w3, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w4, tipo: cable, desde: [2, 2], hasta: [0, 2] }
      nodos:
        - { punto: [2, 0], etiqueta: "A" }

  - id: nod-02-ganancia-voltaje
    tipo: numeric
    enunciado: "Una fuente de {Vs} V llega al nodo A por R1 = {R1} Ω. De A sale R2 = {R2} Ω hacia el positivo de una fuente de voltaje dependiente de valor {a} · VA, con su negativo en tierra. ¿Cuál es el voltaje del nodo A?"
    parametros:
      Vs: { min: 6, max: 24, paso: 6 }
      R1: { min: 2, max: 10, paso: 2 }
      R2: { min: 2, max: 10, paso: 2 }
      a: { min: 0.1, max: 0.5, paso: 0.1 }
    solucion: "(Vs / R1) / (1 / R1 + (1 - a) / R2)"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "LCK en A: (VA − Vs)/R1 + (VA − a·VA)/R2 = 0. El voltaje del otro extremo de R2 es el de la fuente dependiente, a·VA. Al agrupar: VA = (Vs/R1) / (1/R1 + (1 − a)/R2)."
    pistas:
      - "El extremo derecho de R2 no está en tierra: está al voltaje de la fuente dependiente."
      - "Escribe la corriente de R2 como (VA − a·VA) / R2."
    pasos:
      - 'LCK en A: $\frac{V_A - V_s}{R_1} + \frac{V_A - a V_A}{R_2} = 0$'
      - 'Agrupa: $V_A (\frac{1}{R_1} + \frac{1 - a}{R_2}) = \frac{V_s}{R_1}$'
      - '$V_A = \frac{[[= Vs / R1]]}{[[= 1 / R1 + (1 - a) / R2]]} = [[= (Vs / R1) / (1 / R1 + (1 - a) / R2) | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Vs | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: e1, tipo: fuente_voltaje_dependiente, desde: [4, 2], hasta: [4, 0], etiqueta: "[[a]] · VA" }
        - { id: w1, tipo: cable, desde: [4, 2], hasta: [0, 2] }
      nodos:
        - { punto: [2, 0], etiqueta: "A" }

  - id: nod-02-ganancia-corriente
    tipo: numeric
    enunciado: "Una fuente de {Vs} V llega al nodo A por R1 = {R1} Ω; llama Ix a la corriente que pasa por R1 hacia A. De A a tierra hay R2 = {R2} Ω, y una fuente de corriente dependiente inyecta {b} · Ix al nodo A. ¿Cuál es el voltaje del nodo A?"
    parametros:
      Vs: { min: 6, max: 24, paso: 6 }
      R1: { min: 10, max: 50, paso: 10 }
      R2: { min: 10, max: 50, paso: 10 }
      b: { min: 1, max: 5, paso: 1 }
    solucion: "((1 + b) * Vs / R1) / (1 / R2 + (1 + b) / R1)"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La variable de control se escribe con el voltaje de nodo: Ix = (Vs − VA)/R1. La LCK en A queda Ix + b·Ix = VA/R2, o sea (1 + b)(Vs − VA)/R1 = VA/R2. Se despeja VA."
    pistas:
      - "Escribe primero Ix en términos de VA."
      - "Al nodo A entran Ix y b·Ix; sale la corriente de R2."
    pasos:
      - 'Variable de control: $I_x = \frac{V_s - V_A}{R_1}$'
      - 'LCK en A: $(1 + b) \frac{V_s - V_A}{R_1} = \frac{V_A}{R_2}$'
      - '$V_A = \frac{(1 + b) V_s / R_1}{1/R_2 + (1 + b)/R_1} = [[= ((1 + b) * Vs / R1) / (1 / R2 + (1 + b) / R1) | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Vs | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]] (Ix)" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: f1, tipo: fuente_corriente_dependiente, desde: [4, 2], hasta: [4, 0], etiqueta: "[[b]] · Ix" }
        - { id: w2, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }
      nodos:
        - { punto: [2, 0], etiqueta: "A" }
---

Una **fuente dependiente** (o controlada) es una fuente cuyo valor depende de un voltaje o de una corriente de otra parte del circuito: la **variable de control**. Se dibuja con forma de rombo. Hay cuatro tipos:

| Tipo | Valor | La constante se mide en |
|---|---|---|
| Voltaje controlada por voltaje | $a V_x$ | sin unidad |
| Voltaje controlada por corriente | $r I_x$ | Ω |
| Corriente controlada por voltaje | $g V_x$ | A/V (siemens) |
| Corriente controlada por corriente | $b I_x$ | sin unidad |

Con fuentes dependientes, el análisis de nodos se hace igual, con un paso más:

1. Escribe las ecuaciones de nodo tratando la fuente dependiente como si fuera independiente.
2. Escribe la **variable de control** en términos de los voltajes de nodo. Por ejemplo, si $I_x$ es la corriente de un resistor entre B y A, entonces $I_x = \frac{V_B - V_A}{R}$.
3. Sustituye y resuelve.

Las fuentes dependientes **nunca se apagan**: su valor lo decide el propio circuito.
