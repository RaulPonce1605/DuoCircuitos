---
id: mix-01
unidad: u06-circuitos-mixtos
titulo: Reducir un circuito mixto
objetivos:
  - Identificar grupos en serie y en paralelo dentro de un circuito mixto.
  - Reducir un circuito mixto paso a paso hasta un solo resistor.
conceptos:
  - Circuito mixto
  - Reducción paso a paso
aprende:
  - titulo: Reducir paso a paso
    texto: 'Un circuito mixto no tiene una fórmula única. Se busca un grupo que esté claramente en serie o en paralelo, se cambia por su equivalente, se vuelve a dibujar y se repite hasta que entre a y b queda un solo resistor.'
    diagrama:
      elementos:
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [3, 0], etiqueta: "R1 = 5 Ω" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [3, 3], etiqueta: "R2 = 12 Ω" }
        - { id: w1, tipo: cable, desde: [3, 0], hasta: [6, 0] }
        - { id: r3, tipo: resistor, desde: [6, 0], hasta: [6, 3], etiqueta: "R3 = 12 Ω" }
        - { id: w2, tipo: cable, desde: [6, 3], hasta: [3, 3] }
        - { id: w3, tipo: cable, desde: [3, 3], hasta: [0, 3] }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [0, 3], etiqueta: "b" }

  - titulo: ¿De verdad están en serie?
    texto: 'Dos resistores están en serie solo si toda la corriente que pasa por uno pasa también por el otro. Si en medio hay un nodo con otra rama, ya no lo están. Es el error más común.'

  - titulo: Ejemplo completo
    texto: 'Se empieza por lo más alejado de las terminales y se avanza hacia ellas.'
    ejemplo:
      enunciado: '5 Ω en serie con (12 Ω ∥ 12 Ω). ¿Cuánto vale la equivalente entre a y b?'
      pasos:
        - 'Los dos de 12 Ω están entre los mismos nodos: $\frac{12 \cdot 12}{12 + 12} = 6 \text{ Ω}$'
        - 'Ese 6 Ω queda en serie con el de 5 Ω: $R_{eq} = 5 + 6 = 11 \text{ Ω}$'

ejercicios:
  - id: mix-01-primer-paso
    tipo: multiple_choice
    enunciado: "Un circuito tiene R1 en serie con un arreglo de R2 y R3 en paralelo. ¿Qué conviene hacer primero para encontrar la equivalente?"
    opciones:
      - "Sumar R1, R2 y R3"
      - "Reducir R2 y R3 a un solo resistor"
      - "Hacer producto entre suma con R1 y R2"
      - "Ignorar R1 porque está en serie"
    correcta: 1
    explicacion: "En un circuito mixto se empieza por el grupo más interno que esté claramente en serie o en paralelo. Aquí es el paralelo de R2 y R3; su equivalente queda luego en serie con R1."
    pistas:
      - "R1 no está en serie con R2 sola ni con R3 sola."
      - "Empieza por el grupo que comparte los mismos dos nodos."
    pasos:
      - 'Primero $R_2 \parallel R_3$; después $R_{eq} = R_1 + R_2 \parallel R_3$'

  - id: mix-01-de-adentro
    tipo: fill_pattern
    enunciado: "Para reducir un circuito mixto se empieza por los grupos más ___ y se avanza hacia las terminales."
    respuestas_aceptadas: ["internos", "interiores", "alejados", "lejanos"]
    explicacion: "Los grupos más alejados de las terminales (los internos) se reducen primero; cada reducción deja un circuito más simple, hasta que queda un solo resistor entre las terminales."
    pistas:
      - "Piensa en pelar una cebolla, pero al revés."
      - "Las terminales a y b son lo último que se toca."
    pasos:
      - 'Grupo interno → su equivalente → el siguiente grupo → … → $R_{eq}$ entre a y b'

  - id: mix-01-serie-y-paralelo
    tipo: numeric
    enunciado: "Entre a y b hay un resistor R1 = {R1} Ω en serie con un paralelo de R2 = {R2} Ω y R3 = {R3} Ω. ¿Cuál es la resistencia equivalente?"
    parametros:
      R1: { min: 10, max: 100, paso: 10 }
      R2: { min: 20, max: 120, paso: 20 }
      R3: { min: 20, max: 120, paso: 20 }
    solucion: "R1 + R2 * R3 / (R2 + R3)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Primero se reduce el paralelo R2 ∥ R3 con producto entre suma; el resultado queda en serie con R1 y se suma."
    pistas:
      - "Busca primero un grupo que esté claramente en paralelo."
      - "Reduce R2 y R3 a uno solo y luego súmalo con R1."
    pasos:
      - '$R_2 \parallel R_3 = \frac{[[R2]] \cdot [[R3]]}{[[R2]] + [[R3]]} = [[= R2 * R3 / (R2 + R3) | Ω]]$'
      - '$R_{eq} = R_1 + R_2 \parallel R_3 = [[R1]] + [[= R2 * R3 / (R2 + R3)]] = [[= R1 + R2 * R3 / (R2 + R3) | Ω]]$'
    diagrama:
      elementos:
        - { id: r1, tipo: resistor, desde: [0, 1], hasta: [2, 1], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 1], hasta: [2, 0] }
        - { id: w2, tipo: cable, desde: [2, 1], hasta: [2, 2] }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: r3, tipo: resistor, desde: [2, 2], hasta: [4, 2], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: w3, tipo: cable, desde: [4, 0], hasta: [4, 1] }
        - { id: w4, tipo: cable, desde: [4, 2], hasta: [4, 1] }
        - { id: w5, tipo: cable, desde: [4, 1], hasta: [5, 1] }
      nodos:
        - { punto: [0, 1], etiqueta: "a" }
        - { punto: [5, 1], etiqueta: "b" }

  - id: mix-01-paralelo-de-series
    tipo: numeric
    enunciado: "Entre a y b hay dos ramas en paralelo. La rama de arriba tiene R1 = {R1} Ω y R2 = {R2} Ω en serie; la de abajo, R3 = {R3} Ω. ¿Cuál es la resistencia equivalente?"
    parametros:
      R1: { min: 10, max: 50, paso: 10 }
      R2: { min: 10, max: 50, paso: 10 }
      R3: { min: 20, max: 100, paso: 20 }
    solucion: "(R1 + R2) * R3 / (R1 + R2 + R3)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La rama de arriba es una serie: R1 + R2. Esa rama queda en paralelo con R3, así que se usa producto entre suma con (R1 + R2) y R3."
    pistas:
      - "Primero reduce cada rama a un solo resistor."
      - "La rama de arriba es una serie; después combina las dos ramas en paralelo."
    pasos:
      - 'Rama de arriba en serie: $R_1 + R_2 = [[= R1 + R2 | Ω]]$'
      - '$R_{eq} = \frac{(R_1 + R_2) R_3}{R_1 + R_2 + R_3} = \frac{[[= R1 + R2]] \cdot [[R3]]}{[[= R1 + R2 + R3]]} = [[= (R1 + R2) * R3 / (R1 + R2 + R3) | Ω]]$'
    diagrama:
      elementos:
        - { id: w1, tipo: cable, desde: [0, 1], hasta: [1, 1] }
        - { id: w2, tipo: cable, desde: [1, 1], hasta: [1, 0] }
        - { id: w3, tipo: cable, desde: [1, 1], hasta: [1, 2] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [5, 0], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: r3, tipo: resistor, desde: [1, 2], hasta: [5, 2], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: w4, tipo: cable, desde: [5, 0], hasta: [5, 1] }
        - { id: w5, tipo: cable, desde: [5, 2], hasta: [5, 1] }
        - { id: w6, tipo: cable, desde: [5, 1], hasta: [6, 1] }
      nodos:
        - { punto: [0, 1], etiqueta: "a" }
        - { punto: [6, 1], etiqueta: "b" }

  - id: mix-01-tres-pasos
    tipo: numeric
    enunciado: "Entre a y b hay R1 = {R1} Ω en serie con un paralelo. Una rama del paralelo es R2 = {R2} Ω; la otra rama tiene R3 = {R3} Ω en serie con R4 = {R4} Ω. ¿Cuál es la resistencia equivalente?"
    parametros:
      R1: { min: 10, max: 50, paso: 5 }
      R2: { min: 30, max: 90, paso: 30 }
      R3: { min: 10, max: 40, paso: 10 }
      R4: { min: 10, max: 40, paso: 10 }
    solucion: "R1 + R2 * (R3 + R4) / (R2 + R3 + R4)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Se reduce desde adentro hacia afuera: R3 + R4 en serie; ese resultado en paralelo con R2; y al final todo en serie con R1."
    pistas:
      - "Empieza por la serie que está dentro del paralelo."
      - "Después combina en paralelo y al final suma R1."
    pasos:
      - 'Serie interna: $R_3 + R_4 = [[= R3 + R4 | Ω]]$'
      - 'Paralelo: $R_2 \parallel (R_3 + R_4) = [[= R2 * (R3 + R4) / (R2 + R3 + R4) | Ω]]$'
      - '$R_{eq} = R_1 + [[= R2 * (R3 + R4) / (R2 + R3 + R4)]] = [[= R1 + R2 * (R3 + R4) / (R2 + R3 + R4) | Ω]]$'
    diagrama:
      elementos:
        - { id: r1, tipo: resistor, desde: [0, 1], hasta: [2, 1], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 1], hasta: [2, 0] }
        - { id: w2, tipo: cable, desde: [2, 1], hasta: [2, 2] }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [6, 0], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: r3, tipo: resistor, desde: [2, 2], hasta: [4, 2], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: r4, tipo: resistor, desde: [4, 2], hasta: [6, 2], etiqueta: "R4 = [[R4 | Ω]]" }
        - { id: w3, tipo: cable, desde: [6, 0], hasta: [6, 1] }
        - { id: w4, tipo: cable, desde: [6, 2], hasta: [6, 1] }
        - { id: w5, tipo: cable, desde: [6, 1], hasta: [7, 1] }
      nodos:
        - { punto: [0, 1], etiqueta: "a" }
        - { punto: [7, 1], etiqueta: "b" }
---

Un **circuito mixto** tiene partes en serie y partes en paralelo. No hay una fórmula única: se **reduce paso a paso**.

1. Busca un grupo de resistores que esté claramente en serie (uno detrás de otro, sin derivaciones) o en paralelo (entre los mismos dos nodos).
2. Reemplázalo por su equivalente: en serie se suman; en paralelo, producto entre suma (o suma de inversos).
3. Vuelve a dibujar el circuito con ese resistor nuevo y repite.

Se empieza por los grupos más alejados de las terminales y se avanza hacia ellas, hasta que entre a y b queda **un solo resistor**: la resistencia equivalente.

Un error común es sumar resistores que no están en serie. Dos resistores están en serie solo si **toda** la corriente que pasa por uno pasa también por el otro.

Por ejemplo, 5 Ω en serie con (12 Ω ∥ 12 Ω): el paralelo da 6 Ω y el total, 11 Ω.
