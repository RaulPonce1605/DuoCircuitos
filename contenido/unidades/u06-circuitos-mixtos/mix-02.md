---
id: mix-02
unidad: u06-circuitos-mixtos
titulo: Circuitos mixtos más grandes
objetivos:
  - Reducir circuitos mixtos de cuatro y cinco resistores.
  - Reconocer resistores en corto que no aportan a la equivalente.
conceptos:
  - Circuito mixto
  - Resistor en corto
  - Resistencia vista desde una fuente
aprende:
  - titulo: La escalera
    texto: 'En una escalera los resistores se alejan de las terminales como peldaños. Se empieza por el peldaño más lejano y se avanza hacia a y b.'
    diagrama:
      elementos:
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [3, 0], etiqueta: "R1 = 4 Ω" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [3, 3], etiqueta: "R2 = 6 Ω" }
        - { id: r3, tipo: resistor, desde: [3, 0], hasta: [6, 0], etiqueta: "R3 = 2 Ω" }
        - { id: r4, tipo: resistor, desde: [6, 0], hasta: [6, 3], etiqueta: "R4 = 4 Ω" }
        - { id: w1, tipo: cable, desde: [6, 3], hasta: [3, 3] }
        - { id: w2, tipo: cable, desde: [3, 3], hasta: [0, 3] }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [0, 3], etiqueta: "b" }
    ejemplo:
      enunciado: '¿Cuánto vale la equivalente de esta escalera entre a y b?'
      pasos:
        - 'Peldaño lejano, en serie: $2 + 4 = 6 \text{ Ω}$'
        - 'Ese 6 Ω queda en paralelo con el otro de 6 Ω: $\frac{6 \cdot 6}{12} = 3 \text{ Ω}$'
        - 'Por último, en serie con 4 Ω: $R_{eq} = 4 + 3 = 7 \text{ Ω}$'

  - titulo: Dos paralelos en serie
    texto: 'Cuando hay dos grupos en paralelo uno tras otro, cada grupo se reduce por separado y después se suman.'
    ejemplo:
      enunciado: '(6 Ω ∥ 3 Ω) en serie con (4 Ω ∥ 4 Ω).'
      pasos:
        - 'Primer paralelo: $\frac{18}{9} = 2 \text{ Ω}$'
        - 'Segundo paralelo, dos iguales: $\frac{4}{2} = 2 \text{ Ω}$'
        - 'En serie: $R_{eq} = 2 + 2 = 4 \text{ Ω}$'

  - titulo: Un resistor en corto
    texto: 'Si un cable une los dos extremos de un resistor, la corriente se va por el cable (0 Ω) y el resistor no cuenta. Aquí R1 está en corto: entre a y b solo queda R2.'
    diagrama:
      elementos:
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [3, 0], etiqueta: "R1" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [0, 1] }
        - { id: w2, tipo: cable, desde: [0, 1], hasta: [3, 1] }
        - { id: w3, tipo: cable, desde: [3, 1], hasta: [3, 0] }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [6, 0], etiqueta: "R2" }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [6, 0], etiqueta: "b" }

  - titulo: La resistencia vista desde la fuente
    texto: 'Es la equivalente de todo lo que está conectado a la fuente. Con ella sale la corriente que entrega.'
    formula: 'I = \frac{V}{R_{eq}}'
    ejemplo:
      enunciado: 'La escalera anterior (7 Ω) conectada a 21 V.'
      pasos:
        - '$I = \frac{21}{7} = 3 \text{ A}$'

ejercicios:
  - id: mix-02-corto
    tipo: multiple_choice
    enunciado: "En un circuito, un cable une directamente los dos extremos de un resistor. ¿Qué aporta ese resistor a la resistencia equivalente?"
    opciones:
      - "Su valor completo"
      - "La mitad de su valor"
      - "Nada: la corriente se va por el cable"
      - "El doble de su valor"
    correcta: 2
    explicacion: "Un cable en paralelo con un resistor lo pone en corto: los dos extremos quedan al mismo potencial, no circula corriente por el resistor y es como si no estuviera."
    pistas:
      - "Un cable ideal tiene 0 Ω."
      - "Calcula un paralelo entre 0 Ω y cualquier resistencia."
    pasos:
      - '$R \parallel 0 = \frac{R \cdot 0}{R + 0} = 0$: el resistor en corto desaparece del cálculo.'

  - id: mix-02-tres-iguales
    tipo: numeric
    enunciado: "Tres resistores iguales de {R} Ω: dos en paralelo y ese paralelo en serie con el tercero. ¿Cuál es la resistencia equivalente?"
    parametros:
      R: { min: 10, max: 200, paso: 10 }
    solucion: "R + R / 2"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.01 }
    explicacion: "Dos iguales en paralelo dan R / 2. En serie con el tercero: R + R / 2 = 1.5 R."
    pistas:
      - "Dos resistores iguales en paralelo dan la mitad de uno."
      - "Luego suma el tercero."
    pasos:
      - '$R \parallel R = \frac{R}{2} = [[= R / 2 | Ω]]$'
      - '$R_{eq} = R + \frac{R}{2} = [[= R * 1.5 | Ω]]$'
    diagrama:
      elementos:
        - { id: r1, tipo: resistor, desde: [0, 1], hasta: [2, 1], etiqueta: "R1 = [[R | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 1], hasta: [2, 0] }
        - { id: w2, tipo: cable, desde: [2, 1], hasta: [2, 2] }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R2 = [[R | Ω]]" }
        - { id: r3, tipo: resistor, desde: [2, 2], hasta: [4, 2], etiqueta: "R3 = [[R | Ω]]" }
        - { id: w3, tipo: cable, desde: [4, 0], hasta: [4, 1] }
        - { id: w4, tipo: cable, desde: [4, 2], hasta: [4, 1] }
        - { id: w5, tipo: cable, desde: [4, 1], hasta: [5, 1] }
      nodos:
        - { punto: [0, 1], etiqueta: "a" }
        - { punto: [5, 1], etiqueta: "b" }

  - id: mix-02-escalera
    tipo: numeric
    enunciado: "Una fuente ve R1 = {R1} Ω en serie con un paralelo de R2 = {R2} Ω y la rama formada por R3 = {R3} Ω en serie con R4 = {R4} Ω. ¿Qué resistencia equivalente ve la fuente?"
    parametros:
      R1: { min: 100, max: 500, paso: 100 }
      R2: { min: 200, max: 600, paso: 200 }
      R3: { min: 100, max: 300, paso: 100 }
      R4: { min: 100, max: 300, paso: 100 }
    solucion: "R1 + R2 * (R3 + R4) / (R2 + R3 + R4)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Desde el extremo más lejano: R3 + R4 en serie, en paralelo con R2, y todo en serie con R1."
    pistas:
      - "Empieza por los resistores más lejanos a la fuente."
      - "R3 y R4 están en serie; esa rama queda en paralelo con R2."
    pasos:
      - '$R_3 + R_4 = [[= R3 + R4 | Ω]]$'
      - '$R_2 \parallel (R_3 + R_4) = [[= R2 * (R3 + R4) / (R2 + R3 + R4) | Ω]]$'
      - '$R_{eq} = R_1 + [[= R2 * (R3 + R4) / (R2 + R3 + R4)]] = [[= R1 + R2 * (R3 + R4) / (R2 + R3 + R4) | Ω]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "V1" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: r3, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: r4, tipo: resistor, desde: [4, 0], hasta: [4, 2], etiqueta: "R4 = [[R4 | Ω]]" }
        - { id: w1, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w2, tipo: cable, desde: [2, 2], hasta: [0, 2] }

  - id: mix-02-dos-paralelos
    tipo: numeric
    enunciado: "Entre a y b hay dos paralelos en serie: el primero con R1 = {R1} Ω y R2 = {R2} Ω; el segundo con R3 = {R3} Ω y R4 = {R4} Ω. ¿Cuál es la resistencia equivalente?"
    parametros:
      R1: { min: 10, max: 60, paso: 10 }
      R2: { min: 10, max: 60, paso: 10 }
      R3: { min: 20, max: 80, paso: 20 }
      R4: { min: 20, max: 80, paso: 20 }
    solucion: "R1 * R2 / (R1 + R2) + R3 * R4 / (R3 + R4)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Cada paralelo se reduce por separado con producto entre suma; los dos resultados quedan en serie y se suman."
    pistas:
      - "Hay dos grupos independientes."
      - "Reduce cada paralelo y luego suma los dos resultados."
    pasos:
      - '$R_1 \parallel R_2 = [[= R1 * R2 / (R1 + R2) | Ω]]$'
      - '$R_3 \parallel R_4 = [[= R3 * R4 / (R3 + R4) | Ω]]$'
      - '$R_{eq} = [[= R1 * R2 / (R1 + R2)]] + [[= R3 * R4 / (R3 + R4)]] = [[= R1 * R2 / (R1 + R2) + R3 * R4 / (R3 + R4) | Ω]]$'
    diagrama:
      elementos:
        - { id: w1, tipo: cable, desde: [0, 1], hasta: [1, 1] }
        - { id: w2, tipo: cable, desde: [1, 1], hasta: [1, 0] }
        - { id: w3, tipo: cable, desde: [1, 1], hasta: [1, 2] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [1, 2], hasta: [3, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w4, tipo: cable, desde: [3, 0], hasta: [3, 1] }
        - { id: w5, tipo: cable, desde: [3, 2], hasta: [3, 1] }
        - { id: w6, tipo: cable, desde: [3, 1], hasta: [4, 1] }
        - { id: w7, tipo: cable, desde: [4, 1], hasta: [4, 0] }
        - { id: w8, tipo: cable, desde: [4, 1], hasta: [4, 2] }
        - { id: r3, tipo: resistor, desde: [4, 0], hasta: [6, 0], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: r4, tipo: resistor, desde: [4, 2], hasta: [6, 2], etiqueta: "R4 = [[R4 | Ω]]" }
        - { id: w9, tipo: cable, desde: [6, 0], hasta: [6, 1] }
        - { id: w10, tipo: cable, desde: [6, 2], hasta: [6, 1] }
        - { id: w11, tipo: cable, desde: [6, 1], hasta: [7, 1] }
      nodos:
        - { punto: [0, 1], etiqueta: "a" }
        - { punto: [7, 1], etiqueta: "b" }

  - id: mix-02-corriente-fuente
    tipo: numeric
    enunciado: "Una fuente de {V} V alimenta R1 = {R1} Ω en serie con un paralelo de R2 = {R2} Ω y R3 = {R3} Ω. ¿Qué corriente entrega la fuente?"
    parametros:
      V: { min: 6, max: 30, paso: 3 }
      R1: { min: 2, max: 10, paso: 2 }
      R2: { min: 6, max: 18, paso: 6 }
      R3: { min: 6, max: 18, paso: 6 }
    solucion: "V / (R1 + R2 * R3 / (R2 + R3))"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Se reduce el circuito a un solo resistor (R1 + R2 ∥ R3) y la corriente de la fuente es V entre esa resistencia."
    pistas:
      - "La fuente solo ve la resistencia equivalente."
      - "Calcula la equivalente y divide el voltaje entre ella."
    pasos:
      - '$R_2 \parallel R_3 = [[= R2 * R3 / (R2 + R3) | Ω]]$'
      - '$R_{eq} = [[R1]] + [[= R2 * R3 / (R2 + R3)]] = [[= R1 + R2 * R3 / (R2 + R3) | Ω]]$'
      - '$I = \frac{V}{R_{eq}} = \frac{[[V]]}{[[= R1 + R2 * R3 / (R2 + R3)]]} = [[= V / (R1 + R2 * R3 / (R2 + R3)) | A]]$'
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

Los circuitos mixtos grandes se resuelven igual que los chicos: **un grupo a la vez**. Lo importante es no saltarse pasos y volver a dibujar el circuito después de cada reducción.

En una **escalera** (resistores que se alejan de la fuente como peldaños) se empieza por el peldaño más lejano y se avanza hacia la fuente.

Cuando hay **dos paralelos en serie**, cada uno se reduce por separado y después se suman los resultados.

Un resistor con un cable entre sus dos extremos está **en corto**: el cable tiene 0 Ω, la corriente se va por él y el resistor no cuenta. Revisa siempre si hay cables que "puentean" algo.

La **resistencia vista desde la fuente** es la equivalente de todo lo que está conectado a ella. Con ese valor, la corriente que entrega la fuente es $I = \frac{V}{R_{eq}}$.
