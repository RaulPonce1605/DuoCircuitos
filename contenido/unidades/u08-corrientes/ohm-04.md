---
id: ohm-04
unidad: u08-corrientes
titulo: Corriente y voltaje en cada resistor
objetivos:
  - Calcular la corriente de cada resistor en circuitos en serie, en paralelo y mixtos.
  - Calcular el voltaje sobre cada resistor.
conceptos:
  - Corriente por resistor
  - Voltaje por resistor
  - Regreso desde la equivalente
aprende:
  - titulo: Reducir y regresar
    texto: 'Para saber la corriente o el voltaje de cada resistor, primero se reduce hasta la equivalente para sacar la corriente total, y luego se regresa paso a paso hacia el circuito original.'

  - titulo: En serie
    texto: 'La corriente es la misma en todos. Cada resistor se queda con $I \cdot R_k$ y esos voltajes suman el de la fuente.'
    formula: 'V_k = I \cdot R_k'
    ejemplo:
      enunciado: '12 V con 2 Ω y 4 Ω en serie.'
      pasos:
        - '$I = \frac{12}{2 + 4} = 2 \text{ A}$'
        - '$V_1 = 2 \cdot 2 = 4 \text{ V}$ y $V_2 = 2 \cdot 4 = 8 \text{ V}$; suman 12 V'

  - titulo: En paralelo
    texto: 'Cada rama tiene el voltaje completo. La corriente de cada una es V entre su resistencia, y todas suman la total.'
    formula: 'I_k = \frac{V}{R_k}'
    ejemplo:
      enunciado: '12 V con 6 Ω y 3 Ω en paralelo.'
      pasos:
        - '$I_1 = \frac{12}{6} = 2 \text{ A}$ e $I_2 = \frac{12}{3} = 4 \text{ A}$'
        - 'La fuente da $2 + 4 = 6 \text{ A}$'

  - titulo: En un circuito mixto
    texto: 'La corriente total pasa por lo que está en serie con la fuente. Al llegar a un paralelo, se calcula su voltaje y con él cada rama.'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 3], hasta: [0, 0], etiqueta: "24 V" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [3, 0], etiqueta: "2 Ω" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [3, 3], etiqueta: "6 Ω" }
        - { id: w1, tipo: cable, desde: [3, 0], hasta: [6, 0] }
        - { id: r3, tipo: resistor, desde: [6, 0], hasta: [6, 3], etiqueta: "3 Ω" }
        - { id: w2, tipo: cable, desde: [6, 3], hasta: [3, 3] }
        - { id: w3, tipo: cable, desde: [3, 3], hasta: [0, 3] }
    ejemplo:
      enunciado: '¿Cuánta corriente pasa por cada resistor?'
      pasos:
        - '$6 \parallel 3 = 2 \text{ Ω}$ y $R_{eq} = 2 + 2 = 4 \text{ Ω}$, así que $I_T = \frac{24}{4} = 6 \text{ A}$'
        - 'Voltaje del paralelo: $6 \cdot 2 = 12 \text{ V}$'
        - '$I_{6Ω} = \frac{12}{6} = 2 \text{ A}$ e $I_{3Ω} = \frac{12}{3} = 4 \text{ A}$; suman 6 A'

ejercicios:
  - id: ohm-04-quitar-rama
    tipo: multiple_choice
    enunciado: "Una fuente ideal alimenta dos resistores en paralelo. Si se desconecta uno, ¿qué pasa con la corriente del otro?"
    opciones:
      - "Aumenta al doble"
      - "Sigue siendo la misma"
      - "Baja a la mitad"
      - "Se vuelve cero"
    correcta: 1
    explicacion: "Cada rama de un paralelo tiene el voltaje de la fuente, que no cambia. Por eso la corriente de la rama que queda, V / R, tampoco cambia; solo baja la corriente total."
    pistas:
      - "¿Qué voltaje tiene cada rama antes y después?"
      - "Aplica la Ley de Ohm a la rama que se queda."
    pasos:
      - 'Antes y después: $I_2 = \frac{V}{R_2}$'

  - id: ohm-04-serie
    tipo: numeric
    enunciado: "Una fuente de {V} V alimenta R1 = {R1} Ω y R2 = {R2} Ω en serie. ¿Cuál es el voltaje sobre R1?"
    parametros:
      V: { min: 6, max: 24, paso: 2 }
      R1: { min: 10, max: 100, paso: 10 }
      R2: { min: 10, max: 100, paso: 10 }
    solucion: "V / (R1 + R2) * R1"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "En serie la corriente es la misma: I = V / (R1 + R2). El voltaje en R1 es esa corriente por R1."
    pistas:
      - "En serie, ¿qué magnitud es igual en los dos resistores?"
      - "Calcula primero la corriente con la resistencia equivalente."
    pasos:
      - '$I = \frac{V}{R_1 + R_2} = \frac{[[V]]}{[[= R1 + R2]]} = [[= V / (R1 + R2) | A]]$'
      - '$V_1 = I R_1 = [[= V / (R1 + R2)]] \cdot [[R1]] = [[= V / (R1 + R2) * R1 | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 2], hasta: [0, 2] }

  - id: ohm-04-paralelo
    tipo: numeric
    enunciado: "Una fuente de {V} V alimenta R1 = {R1} Ω y R2 = {R2} Ω conectados en paralelo. ¿Qué corriente pasa por R2?"
    parametros:
      V: { min: 6, max: 24, paso: 3 }
      R1: { min: 10, max: 50, paso: 10 }
      R2: { min: 20, max: 100, paso: 20 }
    solucion: "V / R2"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "En paralelo cada rama tiene el voltaje completo de la fuente. Por eso I2 = V / R2, sin importar R1."
    pistas:
      - "En paralelo, ¿qué voltaje tiene cada rama?"
      - "Aplica la Ley de Ohm solo a la rama de R2."
    pasos:
      - 'R2 tiene el voltaje de la fuente: $V_2 = [[V | V]]$'
      - '$I_2 = \frac{V}{R_2} = \frac{[[V]]}{[[R2]]} = [[= V / R2 | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [2, 0] }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: w2, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: r2, tipo: resistor, desde: [4, 0], hasta: [4, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w3, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w4, tipo: cable, desde: [2, 2], hasta: [0, 2] }

  - id: ohm-04-mixto-rama
    tipo: numeric
    enunciado: "Una fuente de {V} V alimenta R1 = {R1} Ω en serie con un paralelo de R2 = {R2} Ω y R3 = {R3} Ω. ¿Qué corriente pasa por R3?"
    parametros:
      V: { min: 12, max: 36, paso: 6 }
      R1: { min: 2, max: 10, paso: 2 }
      R2: { min: 6, max: 24, paso: 6 }
      R3: { min: 6, max: 24, paso: 6 }
    solucion: "V / (R1 + R2 * R3 / (R2 + R3)) * R2 / (R2 + R3)"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Se calcula la corriente total con la equivalente; esa corriente llega al paralelo y se reparte: a R3 le toca IT · R2 / (R2 + R3)."
    pistas:
      - "Empieza por la corriente total que entrega la fuente."
      - "En el paralelo, la corriente total se reparte como en un divisor de corriente."
    pasos:
      - '$R_{eq} = R_1 + R_2 \parallel R_3 = [[= R1 + R2 * R3 / (R2 + R3) | Ω]]$'
      - '$I_T = \frac{V}{R_{eq}} = [[= V / (R1 + R2 * R3 / (R2 + R3)) | A]]$'
      - '$I_3 = I_T \frac{R_2}{R_2 + R_3} = [[= V / (R1 + R2 * R3 / (R2 + R3)) * R2 / (R2 + R3) | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: r3, tipo: resistor, desde: [4, 0], hasta: [4, 2], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: w2, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }

  - id: ohm-04-mixto-voltaje
    tipo: numeric
    enunciado: "En el mismo tipo de circuito, una fuente de {V} V alimenta R1 = {R1} Ω en serie con un paralelo de R2 = {R2} Ω y R3 = {R3} Ω. ¿Qué voltaje queda sobre el paralelo?"
    parametros:
      V: { min: 12, max: 36, paso: 6 }
      R1: { min: 2, max: 10, paso: 2 }
      R2: { min: 6, max: 24, paso: 6 }
      R3: { min: 6, max: 24, paso: 6 }
    solucion: "V / (R1 + R2 * R3 / (R2 + R3)) * (R2 * R3 / (R2 + R3))"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La corriente total atraviesa el paralelo completo, cuya resistencia es R2 ∥ R3. El voltaje del paralelo es IT · (R2 ∥ R3)."
    pistas:
      - "El paralelo se puede tratar como un solo resistor."
      - "Multiplica la corriente total por la resistencia del paralelo."
    pasos:
      - '$R_2 \parallel R_3 = [[= R2 * R3 / (R2 + R3) | Ω]]$'
      - '$I_T = [[= V / (R1 + R2 * R3 / (R2 + R3)) | A]]$'
      - '$V_p = I_T (R_2 \parallel R_3) = [[= V / (R1 + R2 * R3 / (R2 + R3)) * (R2 * R3 / (R2 + R3)) | V]]$'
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

Para conocer la corriente o el voltaje de **cada resistor**, primero se reduce el circuito hasta la equivalente y luego se **regresa** paso a paso.

**En serie** la corriente es la misma en todos: $I = \frac{V}{R_{eq}}$. El voltaje de cada uno es $V_k = I R_k$, y los voltajes suman el de la fuente.

**En paralelo** cada rama tiene el voltaje completo. La corriente de cada rama es $I_k = \frac{V}{R_k}$, y las corrientes de las ramas suman la total.

**En un circuito mixto:**

1. Calcula la equivalente y la corriente total $I_T$.
2. La corriente total pasa por los resistores que están en serie con la fuente.
3. Al llegar a un paralelo, calcula su voltaje ($I_T$ por la resistencia del paralelo) y con él la corriente de cada rama.

Comprueba al final: las corrientes que salen de un nodo deben sumar la que entra.
