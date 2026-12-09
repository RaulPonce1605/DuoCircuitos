---
id: ohm-03
unidad: u08-corrientes
titulo: La Ley de Ohm
objetivos:
  - Relacionar voltaje, corriente y resistencia con la Ley de Ohm.
  - Despejar cualquiera de las tres magnitudes.
  - Usar la Ley de Ohm con valores que tienen prefijos.
conceptos:
  - Ley de Ohm
  - Proporcionalidad entre voltaje y corriente
aprende:
  - titulo: La Ley de Ohm
    texto: 'El voltaje de un resistor es su corriente por su resistencia. V en volts, I en amperes y R en ohms.'
    formula: 'V = I R'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "9 V" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "3 kΩ" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }

  - titulo: Despejar lo que falte
    texto: 'De la misma fórmula salen las otras dos. Truco: un triángulo con V arriba e I y R abajo; tapa la que buscas.'
    ejemplo:
      enunciado: 'Las tres formas de la Ley de Ohm.'
      pasos:
        - '$V = I R$'
        - '$I = \frac{V}{R}$'
        - '$R = \frac{V}{I}$'

  - titulo: Proporcional
    texto: 'Con la resistencia fija, la corriente es proporcional al voltaje: el doble de voltaje da el doble de corriente.'
    ejemplo:
      enunciado: 'Un resistor de 3 Ω con 6 V y luego con 12 V.'
      pasos:
        - 'Con 6 V: $I = \frac{6}{3} = 2 \text{ A}$'
        - 'Con 12 V: $I = \frac{12}{3} = 4 \text{ A}$, el doble'

  - titulo: Cuidado con los prefijos
    texto: 'Pasa todo a la unidad base. Atajo útil: volts entre kiloohms da miliamperes.'
    ejemplo:
      enunciado: '9 V sobre 3 kΩ.'
      pasos:
        - '$I = \frac{9}{3000} = 0.003 \text{ A}$'
        - '$0.003 \text{ A} = 3 \text{ mA}$, igual que $\frac{9 \text{ V}}{3 \text{ kΩ}}$'

ejercicios:
  - id: ohm-03-triple
    tipo: multiple_choice
    enunciado: "Si el voltaje sobre un resistor fijo se triplica, ¿qué pasa con la corriente que lo atraviesa?"
    opciones:
      - "También se triplica"
      - "Baja a un tercio"
      - "No cambia"
      - "Se multiplica por nueve"
    correcta: 0
    explicacion: "Con R fija, I = V / R es proporcional a V: si V se multiplica por 3, I también."
    pistas:
      - "Escribe la Ley de Ohm despejando la corriente."
      - "Si R no cambia, ¿cómo depende I de V?"
    pasos:
      - '$I = \frac{V}{R}$, así que $\frac{3V}{R} = 3I$'

  - id: ohm-03-formula
    tipo: fill_pattern
    enunciado: "Completa la Ley de Ohm: V = I · ___"
    respuestas_aceptadas: ["R", "resistencia"]
    explicacion: "El voltaje sobre un resistor es la corriente que lo atraviesa por su resistencia: V = I · R."
    pistas:
      - "Falta la magnitud que se opone al paso de la corriente."
      - "Se mide en ohms."
    pasos:
      - '$V = I \cdot R$'

  - id: ohm-03-voltaje
    tipo: numeric
    enunciado: "Por un resistor de {R} Ω circula una corriente de {I} A. ¿Qué voltaje tiene entre sus terminales?"
    parametros:
      R: { min: 5, max: 100, paso: 5 }
      I: { min: 0.1, max: 2, paso: 0.1 }
    solucion: "I * R"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.01 }
    explicacion: "La Ley de Ohm en su forma directa: V = I · R."
    pistas:
      - "¿Qué ley relaciona voltaje, corriente y resistencia?"
      - "El voltaje es corriente por resistencia."
    pasos:
      - '$V = I R = [[I]] \cdot [[R]] = [[= I * R | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "V = ?" }
        - { id: a1, tipo: amperimetro, desde: [0, 0], hasta: [2, 0], etiqueta: "[[I | A]]" }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "[[R | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 2], hasta: [0, 2] }

  - id: ohm-03-resistencia
    tipo: numeric
    enunciado: "Al conectar un resistor a {V} V, el amperímetro marca {I} mA. ¿Cuánto vale la resistencia?"
    parametros:
      V: { min: 3, max: 24, paso: 3 }
      I: { min: 2, max: 20, paso: 2 }
    solucion: "V / (I / 1000)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Se despeja R = V / I, con la corriente en amperes: los mA se dividen entre 1000."
    pistas:
      - "Despeja R de la Ley de Ohm."
      - "Pasa la corriente a amperes antes de dividir."
    pasos:
      - '$I = [[I]] \text{ mA} = [[= I / 1000]] \text{ A}$'
      - '$R = \frac{V}{I} = \frac{[[V]]}{[[= I / 1000]]} = [[= V / (I / 1000) | Ω]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: a1, tipo: amperimetro, desde: [0, 0], hasta: [2, 0], etiqueta: "[[I]] mA" }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R = ?" }
        - { id: w1, tipo: cable, desde: [2, 2], hasta: [0, 2] }

  - id: ohm-03-corriente-kilo
    tipo: numeric
    enunciado: "Una fuente de {V} V se conecta a un resistor de {R} kΩ. ¿Qué corriente circula?"
    parametros:
      V: { min: 5, max: 30, paso: 5 }
      R: { min: 1, max: 10, paso: 0.5 }
    solucion: "V / (R * 1000)"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "I = V / R con R en ohms. Volts entre kiloohms da miliamperes."
    pistas:
      - "Despeja la corriente de la Ley de Ohm."
      - "Pasa la resistencia a ohms (o recuerda que V / kΩ da mA)."
    pasos:
      - '$R = [[= R * 1000]] \text{ }\Omega$'
      - '$I = \frac{V}{R} = \frac{[[V]]}{[[= R * 1000]]} = [[= V / (R * 1000) | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [2, 0] }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "[[R]] kΩ" }
        - { id: w2, tipo: cable, desde: [2, 2], hasta: [0, 2] }
---

La **Ley de Ohm** relaciona las tres magnitudes básicas de un resistor:

$$V = I R$$

- **V:** voltaje entre los extremos del resistor, en volts (V).
- **I:** corriente que lo atraviesa, en amperes (A).
- **R:** su resistencia, en ohms (Ω).

De la misma fórmula se despejan las otras dos: $I = \frac{V}{R}$ y $R = \frac{V}{I}$. Un truco para recordarlo es el triángulo con V arriba e I y R abajo.

Con R fija, la corriente es **proporcional** al voltaje: el doble de voltaje da el doble de corriente.

Cuidado con los prefijos: pasa todo a la unidad base. Una combinación útil es que volts entre kiloohms da miliamperes; por ejemplo, 9 V sobre 3 kΩ dejan pasar 3 mA.
