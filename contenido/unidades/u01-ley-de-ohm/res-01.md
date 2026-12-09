---
id: res-01
unidad: u01-ley-de-ohm
titulo: Corriente y Ley de Ohm
objetivos:
  - Usar la Ley de Ohm para calcular la corriente de un resistor.
  - Despejar el voltaje o la resistencia de V = R · I.
  - Pasar miliamperes y kilohms a la unidad base antes de calcular.
conceptos:
  - Corriente eléctrica
  - Ley de Ohm
  - Despeje de V, I y R
aprende:
  - titulo: La corriente
    texto: 'La corriente I es la cantidad de carga que pasa por un punto cada segundo. Se mide en amperes (A). En un circuito de una sola malla, la misma corriente pasa por todos los elementos.'
    formula: 'I \; [\text{A}]'

  - titulo: La Ley de Ohm
    texto: 'En 1827 Georg Simon Ohm encontró que el voltaje de un resistor es proporcional a la corriente que lo atraviesa. La constante es la resistencia. Si conoces dos de las tres magnitudes, despejas la tercera.'
    formula: 'V = R \cdot I'
    ejemplo:
      enunciado: 'Despeja la Ley de Ohm para cada magnitud.'
      pasos:
        - 'Voltaje: $V = R \cdot I$'
        - 'Corriente: $I = \frac{V}{R}$'
        - 'Resistencia: $R = \frac{V}{I}$'

  - titulo: Calcular la corriente
    texto: 'Con una fuente de voltaje y un resistor, la corriente es el voltaje entre la resistencia. Antes de dividir, pasa todo a la unidad base: los kΩ se multiplican por 1000.'
    formula: 'I = \frac{V}{R}'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "0.5 V" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "4.7 kΩ" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }
    ejemplo:
      enunciado: 'Una fuente de 0.5 V alimenta un resistor de 4.7 kΩ. ¿Cuánta corriente circula?'
      pasos:
        - 'Pasa la resistencia a ohms: $R = 4.7 \text{ kΩ} = 4700 \text{ Ω}$'
        - '$I = \frac{V}{R} = \frac{0.5}{4700} = 0.000106 \text{ A}$'
        - 'Con prefijo queda más claro: $I = 106 \text{ µA}$'

  - titulo: Calcular la resistencia
    texto: 'Si conoces el voltaje de la fuente y lo que marca el amperímetro, despejas R. Los mA se dividen entre 1000 para pasarlos a amperes.'
    formula: 'R = \frac{V}{I}'
    ejemplo:
      enunciado: 'Una fuente de 20 V hace circular 35 mA por un resistor. ¿Cuánto vale la resistencia?'
      pasos:
        - 'Pasa la corriente a amperes: $I = 35 \text{ mA} = 0.035 \text{ A}$'
        - '$R = \frac{V}{I} = \frac{20}{0.035} = 571.4 \text{ Ω}$'
ejercicios:
  - id: res-01-unidad-corriente
    tipo: multiple_choice
    enunciado: "¿En qué unidad se mide la corriente eléctrica?"
    opciones:
      - "Ohm (Ω)"
      - "Ampere (A)"
      - "Volt (V)"
      - "Watt (W)"
    correcta: 1
    explicacion: "La corriente se mide en amperes (A): un ampere es un coulomb de carga por segundo."
    pistas:
      - "La resistencia se mide en ohms y el voltaje en volts."
      - "Su símbolo es la letra A."

  - id: res-01-mas-resistencia
    tipo: multiple_choice
    enunciado: "Una fuente fija de 12 V alimenta un resistor. Si se cambia el resistor por uno con el doble de resistencia, ¿qué pasa con la corriente?"
    opciones:
      - "Se duplica"
      - "Se reduce a la mitad"
      - "No cambia"
      - "Se hace cero"
    correcta: 1
    explicacion: "Con V fijo, I = V / R: si R se duplica, la corriente queda en la mitad."
    pistas:
      - "Escribe la Ley de Ohm despejando la corriente."
      - "La resistencia está en el denominador."

  - id: res-01-ley-ohm
    tipo: fill_pattern
    enunciado: "Completa la Ley de Ohm: V = R · ___"
    respuestas_aceptadas: ["I", "corriente"]
    explicacion: "La Ley de Ohm dice que el voltaje de un resistor es su resistencia por la corriente que lo atraviesa: V = R · I."
    pistas:
      - "Falta la magnitud que se mide en amperes."
      - "Es la letra que se usa para la carga que pasa por segundo."

  - id: res-01-corriente
    tipo: numeric
    enunciado: "Una fuente de {V} V alimenta un resistor de {R} Ω. ¿Cuánta corriente circula?"
    parametros:
      V: { min: 2, max: 24, paso: 2 }
      R: { min: 2, max: 12, paso: 1 }
    solucion: "V / R"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La corriente es el voltaje entre la resistencia: I = V / R."
    pistas:
      - "¿Qué ley relaciona voltaje, corriente y resistencia?"
      - "Despeja I de V = R · I."
    pasos:
      - '$I = \frac{V}{R} = \frac{[[V]]}{[[R]]} = [[= V / R | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "[[R | Ω]]" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }

  - id: res-01-voltaje-fuente-corriente
    tipo: numeric
    enunciado: "Una fuente de corriente de {I} A alimenta un resistor de {R} Ω. ¿Qué voltaje aparece en el resistor?"
    parametros:
      I: { min: 1, max: 8, paso: 1 }
      R: { min: 2, max: 10, paso: 1 }
    solucion: "R * I"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.01 }
    explicacion: "Toda la corriente de la fuente pasa por el resistor, así que su voltaje es V = R · I."
    pistas:
      - "¿Cuánta corriente pasa por el resistor si es el único camino?"
      - "Usa la Ley de Ohm en su forma directa."
    pasos:
      - 'Toda la corriente pasa por el resistor: $I_R = [[I | A]]$'
      - '$V = R \cdot I = [[R]] \cdot [[I]] = [[= R * I | V]]$'
    diagrama:
      elementos:
        - { id: i1, tipo: fuente_corriente, desde: [0, 2], hasta: [0, 0], etiqueta: "[[I | A]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "[[R | Ω]]" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }

  - id: res-01-corriente-kohm
    tipo: numeric
    enunciado: "Una fuente de {V} V alimenta un resistor de {R} kΩ. ¿Cuánta corriente circula?"
    parametros:
      V: { min: 1, max: 12, paso: 1 }
      R: { min: 1, max: 10, paso: 0.5 }
    solucion: "V / (R * 1000)"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Primero se pasa la resistencia a ohms (1 kΩ = 1000 Ω) y después se divide: I = V / R. El resultado sale en miliamperes."
    pistas:
      - "Pasa los kΩ a Ω antes de dividir."
      - "Puedes responder en mA: la app entiende el prefijo."
    pasos:
      - '$R = [[R]] \text{ kΩ} = [[= R * 1000 | Ω]]$'
      - '$I = \frac{V}{R} = \frac{[[V]]}{[[= R * 1000]]} = [[= V / (R * 1000) | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "[[R]] kΩ" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }

  - id: res-01-resistencia-ma
    tipo: numeric
    enunciado: "Una fuente de {V} V hace circular {I} mA por un resistor. ¿Cuánto vale la resistencia?"
    parametros:
      V: { min: 5, max: 30, paso: 5 }
      I: { min: 5, max: 50, paso: 5 }
    solucion: "V / (I / 1000)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Se despeja R = V / I con la corriente en amperes: los mA se dividen entre 1000."
    pistas:
      - "Despeja R de la Ley de Ohm."
      - "Pasa la corriente a amperes antes de dividir."
    pasos:
      - '$I = [[I]] \text{ mA} = [[= I / 1000 | A]]$'
      - '$R = \frac{V}{I} = \frac{[[V]]}{[[= I / 1000]]} = [[= V / (I / 1000) | Ω]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: a1, tipo: amperimetro, desde: [0, 0], hasta: [3, 0], etiqueta: "[[I]] mA" }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "R = ?" }
        - { id: w1, tipo: cable, desde: [3, 2], hasta: [0, 2] }
---

La **corriente** (I) es la carga que pasa por un punto cada segundo. Se mide en **amperes** (A). En un circuito de una sola malla, la misma corriente pasa por todos los elementos.

La **Ley de Ohm** (Georg Simon Ohm, 1827) dice que el voltaje de un resistor es su resistencia por la corriente: $V = R \cdot I$. Se despeja según lo que pidan: $I = \frac{V}{R}$ o $R = \frac{V}{I}$.

Con una **fuente de voltaje** y un resistor, la corriente es $I = \frac{V}{R}$. Por ejemplo, 0.5 V sobre 4.7 kΩ (4700 Ω) dan 0.000106 A, es decir, 106 µA.

Con una **fuente de corriente** y un resistor, toda la corriente pasa por el resistor y su voltaje es $V = R \cdot I$.

Antes de calcular, todo va en la unidad base: los **kΩ** se multiplican por 1000 y los **mA** se dividen entre 1000. Por ejemplo, 20 V con 35 mA (0.035 A) dan $R = \frac{20}{0.035} = 571.4$ Ω.
