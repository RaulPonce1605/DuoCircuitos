---
id: pot-01
unidad: u09-potencia
titulo: Potencia en cada resistor y potencia total
objetivos:
  - Calcular la potencia que disipa cada resistor de un circuito.
  - Calcular la potencia total que entrega la fuente.
  - Comprobar el balance de potencia.
conceptos:
  - Potencia por resistor
  - Potencia total
  - Balance de potencia
aprende:
  - titulo: Elegir la fórmula
    texto: 'En serie la corriente es la misma, así que conviene $I^2 R$. En paralelo el voltaje es el mismo, así que conviene $\frac{V^2}{R}$.'
    formula: 'P = V I = I^2 R = \frac{V^2}{R}'

  - titulo: Potencia en serie
    texto: 'Con la misma corriente, el resistor más grande disipa más.'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 3], hasta: [0, 0], etiqueta: "18 V" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [3, 0], etiqueta: "R1 = 1 Ω" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [6, 0], etiqueta: "R2 = 2 Ω" }
        - { id: r3, tipo: resistor, desde: [6, 0], hasta: [6, 3], etiqueta: "R3 = 3 Ω" }
        - { id: w1, tipo: cable, desde: [6, 3], hasta: [0, 3] }
    ejemplo:
      enunciado: '¿Cuánto disipa cada resistor?'
      pasos:
        - '$I = \frac{18}{1 + 2 + 3} = 3 \text{ A}$'
        - '$P_1 = 9 \cdot 1 = 9 \text{ W}$, $P_2 = 9 \cdot 2 = 18 \text{ W}$, $P_3 = 9 \cdot 3 = 27 \text{ W}$'

  - titulo: Potencia en paralelo
    texto: 'Con el mismo voltaje, el resistor más chico disipa más, porque deja pasar más corriente.'
    ejemplo:
      enunciado: '4 Ω, 6 Ω y 12 Ω en paralelo con 12 V.'
      pasos:
        - '$P_1 = \frac{144}{4} = 36 \text{ W}$'
        - '$P_2 = \frac{144}{6} = 24 \text{ W}$ y $P_3 = \frac{144}{12} = 12 \text{ W}$'

  - titulo: Balance de potencia
    texto: 'La fuente entrega exactamente lo que disipan todos los resistores juntos. Es una buena forma de revisar tus cálculos.'
    formula: 'P_T = V I_T = \frac{V^2}{R_{eq}}'
    ejemplo:
      enunciado: 'Revisa el circuito en serie de 18 V.'
      pasos:
        - 'La fuente: $P_T = 18 \cdot 3 = 54 \text{ W}$'
        - 'Los resistores: $9 + 18 + 27 = 54 \text{ W}$. Coinciden'

ejercicios:
  - id: pot-01-balance
    tipo: multiple_choice
    enunciado: "En un circuito con una sola fuente y varios resistores, ¿cómo se relaciona la potencia que entrega la fuente con la de los resistores?"
    opciones:
      - "Es igual a la suma de lo que disipan todos los resistores"
      - "Es igual a lo que disipa el resistor más grande"
      - "Es igual a lo que disipa el resistor más chico"
      - "No tiene relación con los resistores"
    correcta: 0
    explicacion: "La energía se conserva: todo lo que entrega la fuente se convierte en calor en los resistores. Por eso P_fuente = P1 + P2 + … + Pn."
    pistas:
      - "Piensa en la conservación de la energía."
      - "¿A dónde se va la energía que entrega la fuente?"
    pasos:
      - '$P_{fuente} = \text{Σ} P_k$'

  - id: pot-01-unidad
    tipo: fill_pattern
    enunciado: "La potencia eléctrica se mide en ___, que equivalen a un joule por segundo."
    respuestas_aceptadas: ["watts", "watt", "vatios", "vatio", "W"]
    explicacion: "La unidad de potencia es el watt (W): 1 W = 1 J/s = 1 V · 1 A."
    pistas:
      - "Es la unidad que aparece en los focos y en los aparatos."
      - "Su símbolo es una sola letra."
    pasos:
      - '$1 \text{ W} = 1 \frac{\text{J}}{\text{s}} = 1 \text{ V} \cdot 1 \text{ A}$'

  - id: pot-01-serie-r1
    tipo: numeric
    enunciado: "Una fuente de {V} V alimenta R1 = {R1} Ω y R2 = {R2} Ω en serie. ¿Qué potencia disipa R1?"
    parametros:
      V: { min: 6, max: 24, paso: 3 }
      R1: { min: 10, max: 50, paso: 10 }
      R2: { min: 10, max: 50, paso: 10 }
    solucion: "(V / (R1 + R2))^2 * R1"
    unidad: W
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "En serie la corriente es la misma: I = V / (R1 + R2). La potencia de R1 es P1 = I² · R1."
    pistas:
      - "Primero necesitas la corriente del circuito."
      - "Con la corriente, usa la fórmula de potencia que lleva I y R."
    pasos:
      - '$I = \frac{V}{R_1 + R_2} = [[= V / (R1 + R2) | A]]$'
      - '$P_1 = I^2 R_1 = ([[= V / (R1 + R2)]])^2 \cdot [[R1]] = [[= (V / (R1 + R2))^2 * R1 | W]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 2], hasta: [0, 2] }

  - id: pot-01-paralelo-total
    tipo: numeric
    enunciado: "Una fuente de {V} V alimenta R1 = {R1} Ω y R2 = {R2} Ω en paralelo. ¿Qué potencia total entrega la fuente?"
    parametros:
      V: { min: 6, max: 24, paso: 6 }
      R1: { min: 10, max: 60, paso: 10 }
      R2: { min: 10, max: 60, paso: 10 }
    solucion: "V^2 / R1 + V^2 / R2"
    unidad: W
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Cada rama tiene el voltaje de la fuente, así que Pk = V² / Rk. La potencia total es la suma de las dos."
    pistas:
      - "En paralelo, cada resistor tiene el voltaje completo."
      - "Calcula la potencia de cada rama con V² / R y súmalas."
    pasos:
      - '$P_1 = \frac{V^2}{R_1} = \frac{([[V]])^2}{[[R1]]} = [[= V^2 / R1 | W]]$'
      - '$P_2 = \frac{V^2}{R_2} = \frac{([[V]])^2}{[[R2]]} = [[= V^2 / R2 | W]]$'
      - '$P_T = P_1 + P_2 = [[= V^2 / R1 + V^2 / R2 | W]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [2, 0] }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: w2, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: r2, tipo: resistor, desde: [4, 0], hasta: [4, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w3, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w4, tipo: cable, desde: [2, 2], hasta: [0, 2] }

  - id: pot-01-mixto-total
    tipo: numeric
    enunciado: "Una fuente de {V} V alimenta R1 = {R1} Ω en serie con un paralelo de R2 = {R2} Ω y R3 = {R3} Ω. ¿Qué potencia total entrega la fuente?"
    parametros:
      V: { min: 12, max: 36, paso: 6 }
      R1: { min: 2, max: 10, paso: 2 }
      R2: { min: 6, max: 24, paso: 6 }
      R3: { min: 6, max: 24, paso: 6 }
    solucion: "V^2 / (R1 + R2 * R3 / (R2 + R3))"
    unidad: W
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La fuente solo ve la equivalente: PT = V² / Req, que es igual a la suma de las potencias de los tres resistores."
    pistas:
      - "Reduce el circuito a un solo resistor."
      - "Con la equivalente, usa la fórmula de potencia con V y R."
    pasos:
      - '$R_{eq} = R_1 + R_2 \parallel R_3 = [[= R1 + R2 * R3 / (R2 + R3) | Ω]]$'
      - '$P_T = \frac{V^2}{R_{eq}} = \frac{([[V]])^2}{[[= R1 + R2 * R3 / (R2 + R3)]]} = [[= V^2 / (R1 + R2 * R3 / (R2 + R3)) | W]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: r3, tipo: resistor, desde: [4, 0], hasta: [4, 2], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: w2, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }
---

La **potencia** es la rapidez con la que un elemento convierte energía eléctrica en otra forma (calor, luz, movimiento). En un resistor hay tres formas equivalentes de calcularla:

$$P = V I = I^2 R = \frac{V^2}{R}$$

Usa la que tenga los datos que ya conoces. En serie conviene $I^2 R$ (la corriente es la misma); en paralelo, $\frac{V^2}{R}$ (el voltaje es el mismo).

Para calcular la **potencia de cada resistor** en un circuito, primero encuentra su corriente o su voltaje (como en la lección anterior) y luego aplica la fórmula.

La **potencia total** que entrega la fuente se puede calcular de dos formas que dan lo mismo:

- Con la equivalente: $P_T = \frac{V^2}{R_{eq}} = V I_T$.
- Sumando la potencia de todos los resistores.

Que las dos coincidan es el **balance de potencia**: la energía se conserva, y es una buena forma de revisar tus cálculos.
