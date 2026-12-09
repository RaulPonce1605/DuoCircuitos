---
id: ohm-01
unidad: u01-ley-de-ohm
titulo: Resistencias y fuentes
objetivos:
  - Reconocer un resistor, una fuente de voltaje y una fuente de corriente en un diagrama.
  - Explicar qué hace cada fuente independiente.
  - Distinguir los elementos que entregan energía de los que la absorben.
conceptos:
  - Resistor
  - Fuente de voltaje independiente
  - Fuente de corriente independiente
  - Elementos activos y pasivos
aprende:
  - titulo: El circuito más simple
    texto: 'Un circuito necesita dos cosas: algo que da energía (una fuente) y algo que la usa (por ejemplo, un resistor). Unidos por cables forman un camino cerrado por el que circula la corriente.'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "8 V" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "2 Ω" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }

  - titulo: El resistor
    texto: 'Un resistor se opone al paso de la corriente. Su valor es la resistencia R y se mide en ohms (Ω). En el diagrama se dibuja como un zigzag. Mientras más ohms, más le cuesta pasar a la corriente.'
    formula: 'R \; [\Omega]'
    diagrama:
      elementos:
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [1, 0] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "R = 4.7 kΩ" }
        - { id: w2, tipo: cable, desde: [3, 0], hasta: [4, 0] }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [4, 0], etiqueta: "b" }

  - titulo: Fuente de voltaje independiente
    texto: 'Una fuente de voltaje independiente mantiene siempre el mismo voltaje entre sus terminales, conectes lo que conectes. Se dibuja como un círculo con un + y un −. Una pila o un contacto de la casa (127 V) se comportan así.'
    formula: 'V_s = \text{constante}'
    ejemplo:
      enunciado: 'Una fuente de 8 V alimenta un solo resistor de 2 Ω. ¿Qué voltaje tiene el resistor?'
      pasos:
        - 'El resistor está conectado directo a las terminales de la fuente.'
        - 'La fuente impone su voltaje: $V_R = V_s = 8 \text{ V}$'

  - titulo: Fuente de corriente independiente
    texto: 'Una fuente de corriente independiente empuja siempre la misma corriente por su rama, sin importar qué tenga conectado. Se dibuja como un círculo con una flecha que indica hacia dónde va la corriente.'
    formula: 'I_s = \text{constante}'
    diagrama:
      elementos:
        - { id: i1, tipo: fuente_corriente, desde: [0, 2], hasta: [0, 0], etiqueta: "7 A" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "3 Ω" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }
    ejemplo:
      enunciado: 'Una fuente de 7 A alimenta un solo resistor de 3 Ω. ¿Qué corriente pasa por el resistor?'
      pasos:
        - 'Solo hay un camino, así que toda la corriente de la fuente pasa por el resistor.'
        - '$I_R = I_s = 7 \text{ A}$'

  - titulo: Activos y pasivos
    texto: 'Las fuentes son elementos activos: entregan energía al circuito. Los resistores son elementos pasivos: absorben energía y la convierten en calor. En todo circuito, lo que entregan las fuentes es igual a lo que absorben los demás elementos.'
ejercicios:
  - id: ohm-01-unidad-resistencia
    tipo: multiple_choice
    enunciado: "¿En qué unidad se mide la resistencia eléctrica?"
    opciones:
      - "Volt (V)"
      - "Ampere (A)"
      - "Ohm (Ω)"
      - "Watt (W)"
    correcta: 2
    explicacion: "El volt mide voltaje, el ampere mide corriente y el watt mide potencia. La resistencia se mide en ohms (Ω)."
    pistas:
      - "Piensa qué magnitud mide cada una de las opciones."
      - "La unidad lleva el apellido del físico que en 1827 relacionó voltaje y corriente."

  - id: ohm-01-fuente-voltaje
    tipo: multiple_choice
    enunciado: "¿Qué hace una fuente de voltaje independiente?"
    opciones:
      - "Mantiene el mismo voltaje entre sus terminales"
      - "Mantiene la misma corriente por su rama"
      - "Se opone al paso de la corriente"
      - "Mide el voltaje de otro elemento"
    correcta: 0
    explicacion: "Una fuente de voltaje independiente fija el voltaje entre sus terminales; la corriente que entrega depende de lo que tenga conectado."
    pistas:
      - "Fíjate en el nombre: ¿qué magnitud se queda fija?"
      - "La corriente que entrega puede cambiar según el circuito."

  - id: ohm-01-fuente-corriente
    tipo: multiple_choice
    enunciado: "Una fuente de corriente independiente de 2 A se conecta a un resistor. Si se cambia el resistor por otro más grande, ¿qué corriente entrega la fuente?"
    opciones:
      - "Más de 2 A"
      - "Menos de 2 A"
      - "Los mismos 2 A"
      - "0 A"
    correcta: 2
    explicacion: "Una fuente de corriente independiente entrega siempre la misma corriente. Lo que cambia con el resistor es el voltaje entre sus terminales."
    pistas:
      - "¿Qué magnitud fija una fuente de corriente?"
      - "Lo que se ajusta es el voltaje, no la corriente."

  - id: ohm-01-pasivo
    tipo: multiple_choice
    enunciado: "¿Cuál de estos elementos es pasivo, es decir, absorbe energía en lugar de entregarla?"
    opciones:
      - "Una pila"
      - "Una fuente de corriente"
      - "Un resistor"
      - "Un contacto de 127 V"
    correcta: 2
    explicacion: "Las fuentes (pilas, contactos, fuentes de corriente) entregan energía: son activas. El resistor la absorbe y la convierte en calor: es pasivo."
    pistas:
      - "Tres de las opciones son fuentes de energía."
      - "Busca el elemento que se calienta cuando pasa corriente."

  - id: ohm-01-activo
    tipo: fill_pattern
    enunciado: "Las fuentes entregan energía al circuito; por eso se dice que son elementos ___."
    respuestas_aceptadas: ["activos", "activo"]
    explicacion: "Los elementos que entregan energía son activos (fuentes) y los que la absorben son pasivos (resistores)."
    pistas:
      - "Es lo contrario de pasivo."
      - "Empieza con la letra a."

  - id: ohm-01-toca-fuente-corriente
    tipo: circuit_diagram
    enunciado: "Toca la fuente de corriente independiente."
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "V1" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [2, 0] }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R1" }
        - { id: w2, tipo: cable, desde: [2, 2], hasta: [0, 2] }
        - { id: w3, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: i1, tipo: fuente_corriente, desde: [4, 2], hasta: [4, 0], etiqueta: "I1" }
        - { id: w4, tipo: cable, desde: [4, 2], hasta: [2, 2] }
    correctos: [i1]
    explicacion: "La fuente de corriente se dibuja como un círculo con una flecha. La de voltaje lleva + y −, y el resistor es el zigzag."
    pistas:
      - "Las dos fuentes son círculos: fíjate en lo que tienen dentro."
      - "Busca el círculo con una flecha."

  - id: ohm-01-voltaje-resistor
    tipo: numeric
    enunciado: "Una fuente de voltaje de {V} V alimenta un solo resistor. ¿Qué voltaje tiene el resistor?"
    parametros:
      V: { min: 3, max: 24, paso: 1 }
    solucion: "V"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.01 }
    explicacion: "El resistor está conectado directo a las terminales de la fuente, así que tiene el mismo voltaje que ella."
    pistas:
      - "¿Qué magnitud mantiene fija una fuente de voltaje?"
      - "El resistor y la fuente comparten las mismas dos terminales."
    pasos:
      - 'El resistor está entre las mismas terminales que la fuente.'
      - '$V_R = V_s = [[V | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "V = ?" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }
---

Un **circuito** necesita una fuente que da energía y elementos que la usan, unidos por cables en un camino cerrado.

El **resistor** se opone al paso de la corriente. Su valor es la **resistencia** R, en **ohms** (Ω), y se dibuja como un zigzag.

Una **fuente de voltaje independiente** mantiene siempre el mismo voltaje entre sus terminales (se dibuja como un círculo con + y −). Si alimenta un solo resistor, el resistor tiene el voltaje de la fuente: con una fuente de 8 V, el resistor tiene 8 V.

Una **fuente de corriente independiente** entrega siempre la misma corriente por su rama (se dibuja como un círculo con una flecha). Si alimenta un solo resistor, toda esa corriente pasa por el resistor: con una fuente de 7 A, pasan 7 A.

Las fuentes son elementos **activos**: entregan energía. Los resistores son **pasivos**: absorben energía y la convierten en calor.
