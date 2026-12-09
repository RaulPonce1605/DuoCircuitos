---
id: conv-01
unidad: u07-conversiones
titulo: Prefijos del SI
objetivos:
  - Conocer los prefijos del SI que más se usan en circuitos.
  - Pasar un valor de un prefijo a la unidad base y al revés.
conceptos:
  - Prefijos del SI
  - Unidad base
aprende:
  - titulo: Los prefijos del SI
    texto: 'Para no escribir tantos ceros se usan prefijos: M (mega) = un millón, k (kilo) = mil, m (mili) = una milésima, µ (micro) = una millonésima, n (nano) y p (pico), cada uno mil veces más chico que el anterior.'
    formula: 'k = 10^3 \; m = 10^{-3} \; µ = 10^{-6}'

  - titulo: A la unidad base
    texto: 'Para pasar a la unidad base (Ω, A, V, F) se multiplica por el factor del prefijo.'
    ejemplo:
      enunciado: 'Pasa 2.2 kΩ a ohms y 15 mA a amperes.'
      pasos:
        - '$2.2 \text{ kΩ} = 2.2 \times 10^3 = 2200 \text{ Ω}$'
        - '$15 \text{ mA} = 15 \times 10^{-3} = 0.015 \text{ A}$'

  - titulo: De la unidad base a un prefijo
    texto: 'Al revés, se divide entre el factor. Elige el prefijo que deje un número cómodo, entre 1 y 999.'
    ejemplo:
      enunciado: 'Escribe 0.0033 A y 4 700 000 Ω con prefijo.'
      pasos:
        - '$0.0033 \text{ A} = \frac{0.0033}{10^{-3}} = 3.3 \text{ mA}$'
        - '$4 700 000 \text{ Ω} = 4.7 \text{ MΩ}$'

  - titulo: Sumar con la misma unidad
    texto: 'Antes de sumar o restar, todo debe estar en la misma unidad.'
    ejemplo:
      enunciado: 'Suma 1.2 kΩ y 300 Ω.'
      pasos:
        - 'Pasa a ohms: $1.2 \text{ kΩ} = 1200 \text{ Ω}$'
        - '$1200 + 300 = 1500 \text{ Ω} = 1.5 \text{ kΩ}$'

ejercicios:
  - id: conv-01-kilo-a-ohm
    tipo: multiple_choice
    enunciado: "Un resistor está marcado como 4.7 kΩ. ¿Cuánto vale en ohms?"
    opciones:
      - "47 Ω"
      - "470 Ω"
      - "4700 Ω"
      - "47000 Ω"
    correcta: 2
    explicacion: "El prefijo k (kilo) vale 1000. Entonces 4.7 kΩ = 4.7 · 1000 Ω, que es lo mismo que recorrer el punto tres lugares a la derecha."
    pistas:
      - "¿Cuánto vale el prefijo kilo?"
      - "Multiplica por mil: el punto se recorre tres lugares a la derecha."
    pasos:
      - '$4.7 \text{ k}\Omega = 4.7 \times 10^3 \text{ }\Omega$'

  - id: conv-01-mili-exponente
    tipo: fill_pattern
    enunciado: "El prefijo m (mili) equivale a multiplicar por 10 elevado a la ___."
    respuestas_aceptadas: ["-3", "−3", "menos 3", "menos tres"]
    explicacion: "Mili es la milésima parte: 1 mA = 0.001 A = 10⁻³ A."
    pistas:
      - "Mili es la milésima parte de la unidad."
      - "Una milésima es 1 entre 1000; cuenta los ceros y fíjate en el signo."
    pasos:
      - '$1 \text{ mA} = \frac{1}{1000} \text{ A} = 10^{-3} \text{ A}$'

  - id: conv-01-conductancia-kilo
    tipo: numeric
    enunciado: "¿Cuál es la conductancia de un resistor de {R} kΩ?"
    parametros:
      R: { min: 1, max: 20, paso: 1 }
    solucion: "1 / (R * 1000)"
    unidad: S
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "G = 1 / R con R en ohms. Como R está en kΩ, el resultado queda en milisiemens: 1 / (1 kΩ) = 1 mS."
    pistas:
      - "La conductancia es el inverso de la resistencia."
      - "Pasa la resistencia a ohms antes de invertirla."
    pasos:
      - '$R = [[R]] \text{ k}\Omega = [[= R * 1000]] \text{ }\Omega$'
      - '$G = \frac{1}{R} = \frac{1}{[[= R * 1000]]} = [[= 1 / (R * 1000) | S]]$'
    diagrama:
      elementos:
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [1, 0] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "[[R]] kΩ" }
        - { id: w2, tipo: cable, desde: [3, 0], hasta: [4, 0] }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [4, 0], etiqueta: "b" }

  - id: conv-01-carga-led
    tipo: numeric
    enunciado: "Por un LED circulan {I} mA de forma constante. ¿Cuánta carga pasa por él en {t} s?"
    parametros:
      I: { min: 5, max: 30, paso: 5 }
      t: { min: 2, max: 60, paso: 2 }
    solucion: "I / 1000 * t"
    unidad: C
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La carga es corriente por tiempo: Q = I · t. Primero se pasan los mA a A dividiendo entre 1000."
    pistas:
      - "La corriente es carga por segundo."
      - "Pasa la corriente a amperes antes de multiplicar."
    pasos:
      - 'Pasa a amperes: $I = \frac{[[I]]}{1000} = [[= I / 1000]] \text{ A}$'
      - '$Q = I t = [[= I / 1000]] \cdot [[t]] = [[= I / 1000 * t | C]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "V1" }
        - { id: a1, tipo: amperimetro, desde: [0, 0], hasta: [2, 0], etiqueta: "[[I]] mA" }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R1" }
        - { id: f1, tipo: foco, desde: [2, 2], hasta: [0, 2], etiqueta: "LED" }

  - id: conv-01-mega-mas-kilo
    tipo: numeric
    enunciado: "Se conectan en serie un resistor de {R1} MΩ y otro de {R2} kΩ. ¿Cuál es la resistencia equivalente?"
    parametros:
      R1: { min: 1, max: 5, paso: 1 }
      R2: { min: 100, max: 900, paso: 100 }
    solucion: "R1 * 1e6 + R2 * 1e3"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.005 }
    explicacion: "Para sumar hay que usar la misma unidad: 1 MΩ = 1000 kΩ = 10⁶ Ω. Se pasa todo a ohms (o todo a kΩ) y se suma."
    pistas:
      - "No se pueden sumar MΩ con kΩ directamente."
      - "Un megaohm son mil kiloohms."
    pasos:
      - 'Pasa todo a kΩ: $R_1 = [[R1]] \text{ M}\Omega = [[= R1 * 1000]] \text{ k}\Omega$'
      - '$R_{eq} = [[= R1 * 1000]] + [[R2]] = [[= R1 * 1000 + R2]] \text{ k}\Omega = [[= R1 * 1e6 + R2 * 1e3 | Ω]]$'
    diagrama:
      elementos:
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1]] MΩ" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R2 = [[R2]] kΩ" }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [4, 0], etiqueta: "b" }
---

En circuitos aparecen valores muy grandes (MΩ) y muy chicos (µA, nF). Para no escribir tantos ceros se usan los **prefijos del SI**:

| Prefijo | Símbolo | Factor |
|---|---|---|
| mega | M | $10^6$ |
| kilo | k | $10^3$ |
| mili | m | $10^{-3}$ |
| micro | µ | $10^{-6}$ |
| nano | n | $10^{-9}$ |
| pico | p | $10^{-12}$ |

Para pasar a la **unidad base** se multiplica por el factor: 2.2 kΩ = 2.2 · 10³ Ω = 2200 Ω; 15 mA = 15 · 10⁻³ A = 0.015 A.

Para pasar de la unidad base a un prefijo se divide entre el factor: 0.0033 A = 3.3 mA.

Antes de **sumar o restar**, todos los valores deben tener la misma unidad. Antes de **multiplicar o dividir** en una fórmula, lo más seguro es pasar todo a la unidad base.
