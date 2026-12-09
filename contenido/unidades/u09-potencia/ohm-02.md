---
id: ohm-02
unidad: u09-potencia
titulo: Ley de Ohm y potencia
objetivos:
  - Aplicar la Ley de Ohm para calcular corriente, voltaje o resistencia.
  - Calcular la potencia que disipa un elemento con cualquiera de sus tres fórmulas.
  - Predecir cómo cambia la potencia cuando cambia el voltaje.
conceptos:
  - Ley de Ohm
  - Potencia eléctrica
  - Fórmulas de potencia
aprende:
  - titulo: La Ley de Ohm, de repaso
    texto: 'La corriente de un resistor es proporcional al voltaje: si el voltaje sube, la corriente sube igual. Si la resistencia sube con el mismo voltaje, la corriente baja.'
    formula: 'V = I \cdot R'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "12 V" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [3, 0] }
        - { id: r1, tipo: resistor, desde: [3, 0], hasta: [3, 2], etiqueta: "4 Ω" }
        - { id: w2, tipo: cable, desde: [3, 2], hasta: [0, 2] }
    ejemplo:
      enunciado: '¿Cuánta corriente pasa por el resistor de 4 Ω?'
      pasos:
        - '$I = \frac{12}{4} = 3 \text{ A}$'

  - titulo: ¿Qué es la potencia?
    texto: 'Es la rapidez con la que un elemento convierte energía eléctrica en calor, luz o movimiento. Se mide en watts (W).'
    formula: 'P = V \cdot I'
    ejemplo:
      enunciado: 'El mismo resistor, con 12 V y 3 A.'
      pasos:
        - '$P = 12 \cdot 3 = 36 \text{ W}$'

  - titulo: Tres fórmulas, la misma potencia
    texto: 'Al combinar P = V · I con la Ley de Ohm salen dos formas más. Usa la que tenga los datos que conoces: sin corriente, $\frac{V^2}{R}$; sin voltaje, $I^2 R$.'
    formula: 'P = V I = I^2 R = \frac{V^2}{R}'
    ejemplo:
      enunciado: 'Comprueba los 36 W con las otras dos fórmulas.'
      pasos:
        - '$I^2 R = 3^2 \cdot 4 = 36 \text{ W}$'
        - '$\frac{V^2}{R} = \frac{144}{4} = 36 \text{ W}$'

  - titulo: El voltaje cuenta al cuadrado
    texto: 'Con la resistencia fija, la potencia cambia con el cuadrado del voltaje: el doble de voltaje da cuatro veces la potencia, y el triple, nueve veces.'
    ejemplo:
      enunciado: 'El resistor de 4 Ω pasa de 12 V a 36 V.'
      pasos:
        - '$P = \frac{36^2}{4} = 324 \text{ W}$'
        - '$\frac{324}{36} = 9$: el triple de voltaje da nueve veces la potencia'

ejercicios:
  - id: ohm-02-potencia-doble-voltaje
    tipo: multiple_choice
    enunciado: "Si el voltaje sobre un resistor fijo se duplica, ¿qué pasa con la potencia que disipa?"
    opciones:
      - "Se queda igual"
      - "Se duplica"
      - "Se cuadruplica"
      - "Se reduce a la mitad"
    correcta: 2
    explicacion: "Con P = V² / R y R fija: con el doble de voltaje, P' = (2V)² / R = 4 · V² / R = 4P. La potencia se multiplica por 4."
    pistas:
      - "Escribe la potencia en función del voltaje y la resistencia."
      - "En P = V² / R, el voltaje está elevado al cuadrado."

  - id: ohm-02-potencia-formula
    tipo: fill_pattern
    enunciado: "Completa la fórmula de la potencia eléctrica: P = V · ___"
    respuestas_aceptadas: ["I", "corriente"]
    explicacion: "La potencia es P = V · I: voltaje en volts por corriente en amperes da watts."
    pistas:
      - "Volts por esta magnitud dan watts."
      - "Es la magnitud que se mide en amperes."

  - id: ohm-02-diagrama-foco
    tipo: circuit_diagram
    enunciado: "En este circuito, ¿qué elemento convierte la energía eléctrica en luz? Tócalo."
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "V1" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [1, 0] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "R1" }
        - { id: w2, tipo: cable, desde: [3, 0], hasta: [4, 0] }
        - { id: f1, tipo: foco, desde: [4, 0], hasta: [4, 2], etiqueta: "F1" }
        - { id: w3, tipo: cable, desde: [4, 2], hasta: [0, 2] }
    correctos: [f1]
    explicacion: "El foco convierte la energía eléctrica en luz (y algo de calor). El resistor la convierte en calor y la fuente es la que entrega la energía. La potencia de cada elemento es P = V · I."
    pistas:
      - "Piensa qué hace cada elemento con la energía que recibe."
      - "Busca el símbolo de un círculo con una cruz adentro."

  - id: ohm-02-corriente
    tipo: numeric
    enunciado: "Un resistor de {R} Ω se conecta a una fuente de {V} V. ¿Qué corriente circula?"
    parametros:
      V: { min: 3, max: 24, paso: 1 }
      R: { min: 100, max: 2200, paso: 100 }
    solucion: "V / R"
    pasos:
      - 'Ley de Ohm: $I = \frac{V}{R} = \frac{[[V | V]]}{[[R | Ω]]} = [[= V / R | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [2, 0] }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "[[R | Ω]]" }
        - { id: w2, tipo: cable, desde: [2, 2], hasta: [0, 2] }
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "De la Ley de Ohm, V = I · R, se despeja I = V / R: se divide el voltaje entre la resistencia. El resultado suele quedar en miliamperes (1 mA = 0.001 A)."
    pistas:
      - "¿Qué ley relaciona voltaje, corriente y resistencia?"
      - "Despeja la corriente de V = I · R."

  - id: ohm-02-resistencia-foco
    tipo: numeric
    enunciado: "Un foco consume {P} W cuando se conecta a {V} V. ¿Cuál es su resistencia en operación?"
    parametros:
      P: { min: 20, max: 100, paso: 5 }
      V: { min: 100, max: 130, paso: 10 }
    solucion: "V^2 / P"
    pasos:
      - 'De $P = \frac{V^2}{R}$ se despeja $R = \frac{V^2}{P}$'
      - '$R = \frac{([[V]])^2}{[[P]]} = [[= V^2 / P | Ω]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[V | V]]" }
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [2, 0] }
        - { id: f1, tipo: foco, desde: [2, 0], hasta: [2, 2], etiqueta: "[[P | W]]" }
        - { id: w2, tipo: cable, desde: [2, 2], hasta: [0, 2] }
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La forma de la potencia que no usa la corriente es P = V² / R. Despejando, R = V² / P: se eleva el voltaje al cuadrado y se divide entre la potencia."
    pistas:
      - "Conoces la potencia y el voltaje, pero no la corriente."
      - "Usa la fórmula de potencia que relaciona P, V y R, y despeja R."

  - id: ohm-02-potencia-corriente
    tipo: numeric
    enunciado: "Por un resistor de {R} kΩ circula una corriente de {I} mA. ¿Qué potencia disipa?"
    parametros:
      R: { min: 1, max: 10, paso: 1 }
      I: { min: 1, max: 20, paso: 1 }
    solucion: "(I / 1000)^2 * (R * 1000)"
    pasos:
      - 'Pasa a unidades base: $I = [[= I / 1000]] \text{ A}$ y $R = [[= R * 1000]] \text{ }\Omega$'
      - '$P = I^2 R = ([[= I / 1000]])^2 \cdot [[= R * 1000]] = [[= (I / 1000)^2 * (R * 1000) | W]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_corriente, desde: [0, 2], hasta: [0, 0], etiqueta: "[[= I / 1000 | A]]" }
        - { id: w0, tipo: cable, desde: [0, 0], hasta: [2, 0] }
        - { id: r1, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "[[= R * 1000 | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 2], hasta: [0, 2] }
    unidad: W
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Se convierten los datos a unidades base (mA → A dividiendo entre 1000, kΩ → Ω multiplicando por 1000) y se usa P = I² · R."
    pistas:
      - "Antes de calcular, pasa la corriente a amperes y la resistencia a ohms."
      - "Conoces la corriente y la resistencia: usa la forma de la potencia que solo tiene I y R."
---

La **Ley de Ohm** dice que la corriente en un resistor es proporcional al voltaje aplicado: V = I · R. Si el voltaje sube, la corriente sube en la misma proporción; si la resistencia sube con el mismo voltaje, la corriente baja.

De esa ecuación se despeja la magnitud que falte: I = V / R o R = V / I. Por ejemplo, un resistor de 4 Ω conectado a 12 V deja pasar I = 12 V / 4 Ω = 3 A.

La **potencia** (P) es la rapidez con que un elemento convierte energía eléctrica en calor, luz o movimiento. Se mide en **watts** (W) y vale P = V · I. En el ejemplo anterior, P = 12 V · 3 A = 36 W.

Combinando la potencia con la Ley de Ohm se obtienen tres **fórmulas de potencia** equivalentes: P = V · I = I² · R = V² / R. Se elige la que use los datos que se conocen: si no se conoce la corriente, P = V² / R; si no se conoce el voltaje, P = I² · R.

Como el voltaje aparece al cuadrado en P = V² / R, con una resistencia fija la potencia cambia con el cuadrado del voltaje: con el triple de voltaje, la potencia se multiplica por nueve.
