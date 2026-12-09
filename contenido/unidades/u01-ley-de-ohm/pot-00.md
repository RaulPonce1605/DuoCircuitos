---
id: pot-00
unidad: u01-ley-de-ohm
titulo: Potencia en un circuito simple
objetivos:
  - Calcular la potencia de un resistor con P = V · I, P = V² / R o P = I² · R.
  - Decir si un elemento absorbe o entrega potencia.
  - Resolver un aparato de la casa (voltaje y potencia) para hallar su corriente y su resistencia.
conceptos:
  - Potencia eléctrica
  - Fórmulas de potencia
  - Potencia absorbida y entregada
aprende:
  - titulo: ¿Qué es la potencia?
    texto: 'La potencia P es la energía que un elemento usa (o entrega) cada segundo. Se mide en watts (W). Un foco de 60 W gasta más energía por segundo que uno de 9 W.'
    formula: 'P = V \cdot I'
    ejemplo:
      enunciado: 'Un resistor tiene 20 V y lo atraviesan 35 mA. ¿Qué potencia absorbe?'
      pasos:
        - 'Pasa la corriente a amperes: $I = 35 \text{ mA} = 0.035 \text{ A}$'
        - '$P = V \cdot I = 20 \cdot 0.035 = 0.7 \text{ W} = 700 \text{ mW}$'

  - titulo: Tres fórmulas, la misma potencia
    texto: 'Si combinas P = V · I con la Ley de Ohm, salen otras dos fórmulas. Usa la que tenga los datos que ya conoces.'
    formula: 'P = V \cdot I = \frac{V^2}{R} = I^2 \cdot R'
    ejemplo:
      enunciado: 'Una fuente de 0.5 V alimenta un resistor de 4700 Ω. ¿Qué potencia absorbe el resistor?'
      pasos:
        - 'Conoces V y R, así que usa $P = \frac{V^2}{R}$'
        - '$P = \frac{0.5^2}{4700} = \frac{0.25}{4700} = 0.0000532 \text{ W} = 53.2 \text{ µW}$'

  - titulo: Un aparato de la casa
    texto: 'Los aparatos dicen su voltaje y su potencia. Con eso puedes sacar la corriente que piden y su resistencia equivalente.'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "127 V" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "Secadora 1200 W" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }
    ejemplo:
      enunciado: 'Una secadora de pelo de 1200 W se conecta a 127 V. ¿Qué corriente pide y cuál es su resistencia?'
      pasos:
        - '$I = \frac{P}{V} = \frac{1200}{127} = 9.45 \text{ A}$'
        - '$R = \frac{V^2}{P} = \frac{127^2}{1200} = 13.44 \text{ Ω}$'

  - titulo: ¿Absorbe o entrega?
    texto: 'Si la corriente entra por la terminal + de un elemento, el elemento absorbe potencia (P positiva): así trabaja un resistor. Si la corriente sale por la terminal +, el elemento entrega potencia (P negativa): así trabaja una fuente que alimenta al circuito. La suma de todas las potencias de un circuito es cero.'
    formula: '\sum P = 0'
    ejemplo:
      enunciado: 'Una fuente de 8 V entrega 2 A a un resistor de 4 Ω. Revisa el balance de potencia.'
      pasos:
        - 'Fuente (la corriente sale por su +): $P_s = -(8)(2) = -16 \text{ W}$, entrega'
        - 'Resistor: $P_R = I^2 R = (2)^2 (4) = 16 \text{ W}$, absorbe'
        - 'Balance: $-16 + 16 = 0$'
ejercicios:
  - id: pot-00-unidad
    tipo: multiple_choice
    enunciado: "¿En qué unidad se mide la potencia eléctrica?"
    opciones:
      - "Volt (V)"
      - "Ampere (A)"
      - "Ohm (Ω)"
      - "Watt (W)"
    correcta: 3
    explicacion: "La potencia se mide en watts (W): un watt es un joule de energía por segundo."
    pistas:
      - "Los focos y los aparatos de la casa dicen su potencia en la etiqueta."
      - "Es la unidad que lleva el apellido del inventor de la máquina de vapor moderna."

  - id: pot-00-absorbe
    tipo: multiple_choice
    enunciado: "En un circuito con una fuente y un resistor, ¿qué hace el resistor con la potencia?"
    opciones:
      - "La absorbe y la convierte en calor"
      - "La entrega al circuito"
      - "La guarda para después"
      - "No tiene potencia"
    correcta: 0
    explicacion: "El resistor es un elemento pasivo: absorbe la potencia que entrega la fuente y la convierte en calor."
    pistas:
      - "El resistor es un elemento pasivo."
      - "Piensa en por qué se calienta una parrilla eléctrica."

  - id: pot-00-formula
    tipo: fill_pattern
    enunciado: "Completa la fórmula de la potencia: P = V · ___"
    respuestas_aceptadas: ["I", "corriente"]
    explicacion: "La potencia de un elemento es su voltaje por su corriente: P = V · I."
    pistas:
      - "Falta la magnitud que se mide en amperes."
      - "Es la misma letra que aparece en la Ley de Ohm junto a R."

  - id: pot-00-aparato
    tipo: numeric
    enunciado: "Un aparato de {P} W se conecta a un contacto de 127 V. ¿Qué corriente pide?"
    parametros:
      P: { min: 100, max: 1500, paso: 100 }
    solucion: "P / 127"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "De P = V · I se despeja la corriente: I = P / V."
    pistas:
      - "Empieza por P = V · I."
      - "Despeja la corriente y sustituye el voltaje del contacto."
    pasos:
      - '$I = \frac{P}{V} = \frac{[[P]]}{127} = [[= P / 127 | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "127 V" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "[[P | W]]" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }

  - id: pot-00-v-por-i
    tipo: numeric
    enunciado: "Un resistor tiene {V} V entre sus terminales y lo atraviesan {I} A. ¿Qué potencia absorbe?"
    parametros:
      V: { min: 2, max: 24, paso: 2 }
      I: { min: 0.5, max: 4, paso: 0.5 }
    solucion: "V * I"
    unidad: W
    tolerancia: { tipo: relativa, valor: 0.01 }
    explicacion: "La potencia es el voltaje por la corriente: P = V · I."
    pistas:
      - "¿Qué fórmula de potencia usa voltaje y corriente?"
      - "Multiplica las dos magnitudes que te dan."
    pasos:
      - '$P = V \cdot I = [[V]] \cdot [[I]] = [[= V * I | W]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: a1, tipo: amperimetro, desde: [0, 0], hasta: [3, 0], etiqueta: "[[I | A]]" }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "P = ?" }
        - { id: w1, tipo: cable, desde: [3, 2], hasta: [0, 2] }

  - id: pot-00-v-cuadrada
    tipo: numeric
    enunciado: "Una fuente de {V} V alimenta un resistor de {R} Ω. ¿Qué potencia absorbe el resistor?"
    parametros:
      V: { min: 2, max: 20, paso: 2 }
      R: { min: 2, max: 20, paso: 2 }
    solucion: "V^2 / R"
    unidad: W
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Conoces V y R, así que la fórmula directa es P = V² / R."
    pistas:
      - "¿Qué fórmula de potencia usa solo voltaje y resistencia?"
      - "Eleva el voltaje al cuadrado y divide."
    pasos:
      - '$P = \frac{V^2}{R} = \frac{[[V]]^2}{[[R]]} = [[= V^2 / R | W]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "[[R | Ω]]" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }

  - id: pot-00-i-cuadrada
    tipo: numeric
    enunciado: "Una fuente de corriente de {I} A alimenta un resistor de {R} Ω. ¿Qué potencia absorbe el resistor?"
    parametros:
      I: { min: 1, max: 6, paso: 1 }
      R: { min: 2, max: 12, paso: 1 }
    solucion: "I^2 * R"
    unidad: W
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Toda la corriente de la fuente pasa por el resistor; con I y R la fórmula directa es P = I² · R."
    pistas:
      - "¿Qué fórmula de potencia usa solo corriente y resistencia?"
      - "Eleva la corriente al cuadrado y multiplica."
    pasos:
      - '$P = I^2 \cdot R = [[I]]^2 \cdot [[R]] = [[= I^2 * R | W]]$'
    diagrama:
      elementos:
        - { id: i1, tipo: fuente_corriente, desde: [0, 2], hasta: [0, 0], etiqueta: "[[I | A]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "[[R | Ω]]" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }
---

La **potencia** (P) es la energía que un elemento usa o entrega cada segundo. Se mide en **watts** (W).

La fórmula base es $P = V \cdot I$. Combinada con la Ley de Ohm da otras dos: $P = \frac{V^2}{R}$ y $P = I^2 \cdot R$. Se usa la que tenga los datos que ya conoces.

Ejemplo: un resistor con 20 V y 35 mA absorbe $P = 20 \cdot 0.035 = 0.7$ W (700 mW).

Los aparatos de la casa indican su voltaje y su potencia. Una secadora de 1200 W en 127 V pide $I = \frac{1200}{127} = 9.45$ A y equivale a una resistencia de $R = \frac{127^2}{1200} = 13.44$ Ω.

Si la corriente **entra** por la terminal + de un elemento, el elemento **absorbe** potencia (P positiva), como un resistor. Si **sale** por la terminal +, el elemento **entrega** potencia (P negativa), como una fuente que alimenta al circuito. La suma de todas las potencias de un circuito es cero.
