---
id: conv-02
unidad: u07-conversiones
titulo: Cálculos con prefijos
objetivos:
  - Combinar valores con prefijos distintos en un mismo cálculo.
  - Comparar magnitudes escritas con prefijos diferentes.
conceptos:
  - Prefijos del SI
  - Notación de ingeniería
aprende:
  - titulo: Unidades compatibles
    texto: 'Una fórmula solo da bien si los valores están en unidades compatibles. Lo más seguro es pasar todo a la unidad base, calcular y al final elegir el prefijo más cómodo.'
    ejemplo:
      enunciado: 'Un resistor de 4.5 kΩ con 9 V. ¿Cuánta corriente pasa?'
      pasos:
        - '$R = 4.5 \text{ kΩ} = 4500 \text{ Ω}$'
        - '$I = \frac{9}{4500} = 0.002 \text{ A} = 2 \text{ mA}$'

  - titulo: Notación de ingeniería
    texto: 'Usa potencias de 10 que son múltiplos de 3, justo las de los prefijos.'
    ejemplo:
      enunciado: 'Escribe 0.000047 F con prefijo.'
      pasos:
        - '$0.000047 = 47 \times 10^{-6}$'
        - '$47 \times 10^{-6} \text{ F} = 47 \text{ µF}$'

  - titulo: Comparar valores
    texto: 'Para comparar, pasa los dos a la misma unidad. No te fíes del número: 82 es mayor que 0.2, pero 0.2 MΩ es mayor que 82 kΩ.'
    ejemplo:
      enunciado: '¿Cuál es mayor, 0.2 MΩ o 82 kΩ?'
      pasos:
        - '$0.2 \text{ MΩ} = 200 000 \text{ Ω}$ y $82 \text{ kΩ} = 82 000 \text{ Ω}$'
        - 'Es mayor 0.2 MΩ'

  - titulo: El tiempo también se convierte
    texto: 'En las fórmulas el tiempo va en segundos: 1 min = 60 s y 1 h = 3600 s.'
    formula: 'Q = I \cdot t'
    ejemplo:
      enunciado: 'Pasan 2 mA durante 5 minutos. ¿Cuánta carga es?'
      pasos:
        - '$t = 5 \cdot 60 = 300 \text{ s}$ e $I = 0.002 \text{ A}$'
        - '$Q = 0.002 \cdot 300 = 0.6 \text{ C}$'

ejercicios:
  - id: conv-02-comparar
    tipo: multiple_choice
    enunciado: "¿Cuál de estas resistencias es la más grande?"
    opciones:
      - "0.5 MΩ"
      - "47 kΩ"
      - "9000 Ω"
      - "120000 mΩ"
    correcta: 0
    explicacion: "En ohms: 0.5 MΩ = 500 000 Ω; 47 kΩ = 47 000 Ω; 9000 Ω; 120 000 mΩ = 120 Ω. Para comparar hay que pasar todo a la misma unidad."
    pistas:
      - "No compares solo los números: cada uno tiene un prefijo distinto."
      - "Pasa todas a ohms y luego compara."
    pasos:
      - '$0.5 \times 10^6 > 47 \times 10^3 > 9000 > 120000 \times 10^{-3}$'

  - id: conv-02-micro-a-nano
    tipo: fill_pattern
    enunciado: "Un capacitor de 1 µF equivale a ___ nF."
    respuestas_aceptadas: ["1000", "mil", "1 000"]
    explicacion: "Micro es 10⁻⁶ y nano es 10⁻⁹; de uno a otro hay un factor de 10³. Por eso 1 µF = 1000 nF."
    pistas:
      - "Escribe los dos prefijos como potencias de 10."
      - "¿Cuántas veces cabe 10⁻⁹ en 10⁻⁶?"
    pasos:
      - '$\frac{10^{-6}}{10^{-9}} = 10^3$'

  - id: conv-02-paralelo-mixto
    tipo: numeric
    enunciado: "Un resistor de {R1} kΩ está en paralelo con uno de {R2} Ω. ¿Cuál es la resistencia equivalente?"
    parametros:
      R1: { min: 1, max: 5, paso: 1 }
      R2: { min: 500, max: 3000, paso: 500 }
    solucion: "(R1 * 1000) * R2 / (R1 * 1000 + R2)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Producto entre suma, con los dos valores en ohms. Si mezclas kΩ y Ω en la fórmula, el resultado sale mal."
    pistas:
      - "Usa producto entre suma."
      - "Pasa primero R1 a ohms."
    pasos:
      - '$R_1 = [[= R1 * 1000]] \text{ }\Omega$'
      - '$R_{eq} = \frac{[[= R1 * 1000]] \cdot [[R2]]}{[[= R1 * 1000]] + [[R2]]} = [[= (R1 * 1000) * R2 / (R1 * 1000 + R2) | Ω]]$'
    diagrama:
      elementos:
        - { id: w1, tipo: cable, desde: [0, 1], hasta: [1, 1] }
        - { id: w2, tipo: cable, desde: [1, 1], hasta: [1, 0] }
        - { id: w3, tipo: cable, desde: [1, 1], hasta: [1, 2] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "[[R1]] kΩ" }
        - { id: r2, tipo: resistor, desde: [1, 2], hasta: [3, 2], etiqueta: "[[R2]] Ω" }
        - { id: w4, tipo: cable, desde: [3, 0], hasta: [3, 1] }
        - { id: w5, tipo: cable, desde: [3, 2], hasta: [3, 1] }
        - { id: w6, tipo: cable, desde: [3, 1], hasta: [4, 1] }
      nodos:
        - { punto: [0, 1], etiqueta: "a" }
        - { punto: [4, 1], etiqueta: "b" }

  - id: conv-02-bateria
    tipo: numeric
    enunciado: "Un reloj consume {I} µA de su batería durante {t} h. ¿Cuánta carga sale de la batería?"
    parametros:
      I: { min: 2, max: 20, paso: 2 }
      t: { min: 1, max: 24, paso: 1 }
    solucion: "I * 1e-6 * t * 3600"
    unidad: C
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Q = I · t con todo en unidades base: los µA se pasan a A (× 10⁻⁶) y las horas a segundos (× 3600)."
    pistas:
      - "La carga es corriente por tiempo."
      - "Pasa la corriente a amperes y el tiempo a segundos."
    pasos:
      - '$I = [[I]] \times 10^{-6} \text{ A}$ y $t = [[t]] \cdot 3600 = [[= t * 3600]] \text{ s}$'
      - '$Q = I t = [[= I * 1e-6 * t * 3600 | C]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "Batería" }
        - { id: a1, tipo: amperimetro, desde: [0, 0], hasta: [2, 0], etiqueta: "[[I]] µA" }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "Reloj" }
        - { id: w1, tipo: cable, desde: [2, 2], hasta: [0, 2] }

  - id: conv-02-tres-en-serie
    tipo: numeric
    enunciado: "Tres resistores en serie: {R1} kΩ, {R2} Ω y {R3} kΩ. ¿Cuál es la resistencia equivalente?"
    parametros:
      R1: { min: 1, max: 9, paso: 1 }
      R2: { min: 100, max: 900, paso: 100 }
      R3: { min: 0.5, max: 4.5, paso: 0.5 }
    solucion: "R1 * 1000 + R2 + R3 * 1000"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.005 }
    explicacion: "Se pasan los tres a ohms y se suman: en serie las resistencias se acumulan."
    pistas:
      - "Antes de sumar, todos deben estar en la misma unidad."
      - "1 kΩ son 1000 Ω."
    pasos:
      - 'En ohms: $[[= R1 * 1000]] + [[R2]] + [[= R3 * 1000]]$'
      - '$R_{eq} = [[= R1 * 1000 + R2 + R3 * 1000 | Ω]]$'
    diagrama:
      elementos:
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "[[R1]] kΩ" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "[[R2]] Ω" }
        - { id: r3, tipo: resistor, desde: [4, 0], hasta: [6, 0], etiqueta: "[[R3]] kΩ" }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [6, 0], etiqueta: "b" }
---

Los prefijos sirven para escribir cómodo, pero en los cálculos hay que tener cuidado: **una fórmula solo da bien si todos los valores están en unidades compatibles**.

La forma más segura es pasar todo a la **unidad base** (Ω, A, V, F, s) antes de usar la fórmula, y al final elegir el prefijo que deje el número más cómodo de leer.

La **notación de ingeniería** usa potencias de 10 que son múltiplos de 3 (10³, 10⁻⁶...), justo las de los prefijos. Por ejemplo, 0.000047 F se escribe 47 · 10⁻⁶ F = 47 µF.

Para **comparar** dos valores con prefijos distintos, pásalos a la misma unidad: 0.2 MΩ (200 000 Ω) es mayor que 82 kΩ (82 000 Ω), aunque 82 sea mayor que 0.2.

El tiempo también se convierte: 1 min = 60 s y 1 h = 3600 s.
