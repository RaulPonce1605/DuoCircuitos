---
id: par-01
unidad: u02-serie-y-paralelo
titulo: Dos resistores en paralelo
objetivos:
  - Reconocer dos resistores conectados en paralelo.
  - Calcular la resistencia equivalente de dos resistores en paralelo.
  - Usar el caso especial de resistores iguales.
conceptos:
  - Conexión en paralelo
  - Resistencia equivalente en paralelo
  - Producto entre suma
aprende:
  - titulo: ¿Qué es estar en paralelo?
    texto: 'Dos resistores están en paralelo cuando sus dos extremos se conectan a los mismos dos nodos. La corriente llega al nodo a, se reparte entre los dos caminos y se vuelve a juntar en b.'
    diagrama:
      elementos:
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [1, 0] }
        - { id: w2, tipo: cable, desde: [1, 0], hasta: [4, 0] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [1, 2], etiqueta: "R1" }
        - { id: r2, tipo: resistor, desde: [4, 0], hasta: [4, 2], etiqueta: "R2" }
        - { id: w3, tipo: cable, desde: [0, 2], hasta: [1, 2] }
        - { id: w4, tipo: cable, desde: [1, 2], hasta: [4, 2] }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [0, 2], etiqueta: "b" }

  - titulo: Mismo voltaje, la corriente se reparte
    texto: 'Como comparten los mismos nodos, los dos resistores tienen el mismo voltaje. Lo que se reparte es la corriente. Para la equivalente se suman los inversos.'
    formula: '\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2}'

  - titulo: Atajo para dos resistores
    texto: 'Con solo dos resistores en paralelo se usa el producto entre la suma.'
    formula: 'R_{eq} = \frac{R_1 R_2}{R_1 + R_2}'
    ejemplo:
      enunciado: '¿Cuánto dan 6 Ω en paralelo con 3 Ω?'
      pasos:
        - 'Producto: $6 \cdot 3 = 18$. Suma: $6 + 3 = 9$'
        - '$R_{eq} = \frac{18}{9} = 2 \text{ Ω}$'

  - titulo: Siempre menor que el más chico
    texto: 'Agregar un camino facilita el paso de la corriente, así que la equivalente en paralelo siempre es menor que el resistor más chico. Si los dos son iguales, da exactamente la mitad.'
    ejemplo:
      enunciado: 'Dos resistores de 470 Ω en paralelo.'
      pasos:
        - 'Son iguales: la equivalente es la mitad de uno'
        - '$R_{eq} = \frac{470}{2} = 235 \text{ Ω}$'

ejercicios:
  - id: par-01-menor
    tipo: multiple_choice
    enunciado: "Un resistor de 100 Ω se conecta en paralelo con uno de 1 kΩ. ¿Cómo es la resistencia equivalente?"
    opciones:
      - "Un poco menos de 100 Ω"
      - "Entre 100 Ω y 1 kΩ"
      - "Exactamente 1.1 kΩ"
      - "Un poco más de 1 kΩ"
    correcta: 0
    explicacion: "En paralelo la equivalente siempre es menor que el resistor más chico. Aquí da 100 · 1000 / 1100 ≈ 90.9 Ω."
    pistas:
      - "Agregar un camino en paralelo nunca aumenta la oposición total."
      - "Compara la equivalente con el resistor más chico."
    pasos:
      - '$R_{eq} = \frac{100 \cdot 1000}{100 + 1000} \approx 90.9 \text{ }\Omega$, menos que 100 Ω.'

  - id: par-01-mismo-voltaje
    tipo: fill_pattern
    enunciado: "Los resistores en paralelo están conectados entre los mismos dos nodos, así que todos tienen el mismo ___."
    respuestas_aceptadas: ["voltaje", "potencial", "diferencia de potencial", "tensión", "tension"]
    explicacion: "Si dos elementos comparten sus dos nodos, la diferencia de potencial entre sus extremos es la misma para los dos."
    pistas:
      - "Piensa en lo que se mide entre dos nodos."
      - "Se mide con un voltímetro."
    pasos:
      - 'En paralelo: $V_{R1} = V_{R2}$'

  - id: par-01-iguales
    tipo: numeric
    enunciado: "Dos resistores iguales de {R} Ω se conectan en paralelo. ¿Cuál es la resistencia equivalente?"
    parametros:
      R: { min: 20, max: 2000, paso: 20 }
    solucion: "R / 2"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.01 }
    explicacion: "Con dos resistores iguales, producto entre suma da R · R / (2R) = R / 2: la mitad de uno solo."
    pistas:
      - "Usa producto entre suma con R1 = R2."
      - "Simplifica: una R de arriba se cancela con una de abajo."
    pasos:
      - '$R_{eq} = \frac{R \cdot R}{R + R} = \frac{R}{2}$'
      - '$R_{eq} = \frac{[[R]]}{2} = [[= R / 2 | Ω]]$'
    diagrama:
      elementos:
        - { id: w1, tipo: cable, desde: [0, 1], hasta: [1, 1] }
        - { id: w2, tipo: cable, desde: [1, 1], hasta: [1, 0] }
        - { id: w3, tipo: cable, desde: [1, 1], hasta: [1, 2] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "R1 = [[R | Ω]]" }
        - { id: r2, tipo: resistor, desde: [1, 2], hasta: [3, 2], etiqueta: "R2 = [[R | Ω]]" }
        - { id: w4, tipo: cable, desde: [3, 0], hasta: [3, 1] }
        - { id: w5, tipo: cable, desde: [3, 2], hasta: [3, 1] }
        - { id: w6, tipo: cable, desde: [3, 1], hasta: [4, 1] }
      nodos:
        - { punto: [0, 1], etiqueta: "a" }
        - { punto: [4, 1], etiqueta: "b" }

  - id: par-01-dos-en-paralelo
    tipo: numeric
    enunciado: "Entre las terminales a y b se conectan dos resistores en paralelo: uno de {R1} Ω y otro de {R2} Ω. ¿Cuál es la resistencia equivalente?"
    parametros:
      R1: { min: 10, max: 60, paso: 10 }
      R2: { min: 10, max: 60, paso: 10 }
    solucion: "R1 * R2 / (R1 + R2)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Para dos resistores en paralelo, Req = (R1 · R2) / (R1 + R2). El resultado es menor que el más chico de los dos."
    pistas:
      - "En paralelo la corriente tiene dos caminos: la oposición total baja."
      - "Para dos resistores: producto entre suma."
    pasos:
      - 'Producto entre suma: $R_{eq} = \frac{R_1 R_2}{R_1 + R_2}$'
      - '$R_{eq} = \frac{[[R1]] \cdot [[R2]]}{[[R1]] + [[R2]]} = \frac{[[= R1 * R2]]}{[[= R1 + R2]]} = [[= R1 * R2 / (R1 + R2) | Ω]]$'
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
      nodos:
        - { punto: [0, 1], etiqueta: "a" }
        - { punto: [4, 1], etiqueta: "b" }

  - id: par-01-conductancias
    tipo: numeric
    enunciado: "Una fuente alimenta dos resistores en paralelo, de {R1} Ω y de {R2} Ω. Usando la suma de inversos, ¿cuál es la resistencia equivalente que ve la fuente?"
    parametros:
      R1: { min: 100, max: 1000, paso: 100 }
      R2: { min: 100, max: 1000, paso: 100 }
    solucion: "1 / (1 / R1 + 1 / R2)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "En paralelo se suman los inversos: 1 / Req = 1 / R1 + 1 / R2. Al final hay que invertir el resultado para obtener Req."
    pistas:
      - "En paralelo, lo que se suma son las conductancias (1 / R)."
      - "No olvides invertir la suma al final."
    pasos:
      - 'Suma de inversos: $\frac{1}{R_{eq}} = \frac{1}{[[R1]]} + \frac{1}{[[R2]]} = [[= 1 / R1 + 1 / R2 | S]]$'
      - 'Invierte: $R_{eq} = [[= 1 / (1 / R1 + 1 / R2) | Ω]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "V1" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [2, 0] }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: w2, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: r2, tipo: resistor, desde: [4, 0], hasta: [4, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w3, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w4, tipo: cable, desde: [2, 2], hasta: [0, 2] }
---

Dos resistores están en **paralelo** cuando sus dos extremos están conectados a los **mismos dos nodos**. La corriente llega a un nodo, se reparte entre los dos caminos y se vuelve a juntar en el otro.

Como comparten nodos, los dos tienen el **mismo voltaje**. Lo que se reparte es la corriente.

En paralelo se suman los inversos (las conductancias):

$$\frac{1}{R_{eq}} = \frac{1}{R_1} + \frac{1}{R_2}$$

Para dos resistores hay un atajo, **producto entre suma**:

$$R_{eq} = \frac{R_1 R_2}{R_1 + R_2}$$

Si los dos son iguales, la equivalente es la mitad de uno: dos de 470 Ω en paralelo dan 235 Ω.

Al agregar un camino, la corriente pasa con más facilidad: la equivalente en paralelo **siempre es menor** que el resistor más chico.
