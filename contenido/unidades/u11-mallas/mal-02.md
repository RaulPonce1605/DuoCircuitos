---
id: mal-02
unidad: u11-mallas
titulo: Mallas con fuentes dependientes
objetivos:
  - Incluir fuentes de voltaje dependientes en las ecuaciones de malla.
  - Escribir la variable de control con las corrientes de malla.
conceptos:
  - Fuente dependiente en una malla
  - Variable de control
aprende:
  - titulo: Fuentes dependientes en mallas
    texto: 'Se incluyen como cualquier fuente: signo + si empujan a favor de la corriente de malla y − si se oponen.'

  - titulo: La variable de control
    texto: 'Escríbela con las corrientes de malla. En una rama exterior es directamente una corriente de malla; en una rama compartida es la diferencia; si es un voltaje, usa la Ley de Ohm.'
    formula: 'I_x = I_1 - I_2 \; V_x = I R'

  - titulo: Ejemplo
    texto: 'Una fuente dependiente que se opone con valor $r I$ se comporta como una resistencia extra de r ohms.'
    ejemplo:
      enunciado: 'Una sola malla: 20 V, un resistor de 4 Ω y una fuente dependiente de $6 I$ V que se opone a la corriente.'
      pasos:
        - 'LVK: $20 - 4I - 6I = 0$'
        - '$I = \frac{20}{10} = 2 \text{ A}$'
        - 'La fuente dependiente vale $6 \cdot 2 = 12 \text{ V}$'

  - titulo: Nunca se apagan
    texto: 'Como en el análisis de nodos, las fuentes dependientes se quedan siempre en el circuito.'

ejercicios:
  - id: mal-02-ecuacion-extra
    tipo: multiple_choice
    enunciado: "Al resolver por mallas un circuito con una fuente dependiente, ¿qué ecuación se agrega a las de malla?"
    opciones:
      - "Una que escribe la variable de control en términos de las corrientes de malla"
      - "Una LCK en cada nodo del circuito"
      - "Ninguna: la fuente dependiente se apaga"
      - "Una que iguala la fuente dependiente a cero"
    correcta: 0
    explicacion: "La fuente dependiente agrega una incógnita (su variable de control). Para cerrar el sistema se escribe esa variable con las corrientes de malla, por ejemplo Vx = (I1 − I2)·R."
    pistas:
      - "La fuente dependiente trae una magnitud nueva al problema."
      - "Hay que expresarla con las incógnitas que ya tienes."
    pasos:
      - 'Ejemplo: si $V_x$ es el voltaje de un resistor compartido, $V_x = (I_1 - I_2) R$'

  - id: mal-02-unidad-r
    tipo: fill_pattern
    enunciado: "En una fuente de voltaje controlada por corriente de valor r · I, la constante r se mide en ___."
    respuestas_aceptadas: ["ohms", "ohm", "ohmios", "Ω"]
    explicacion: "r · I debe dar volts. Como I está en amperes, r tiene unidades de V/A, que son ohms."
    pistas:
      - "El resultado de r · I tiene que estar en volts."
      - "¿Qué unidad resulta de dividir volts entre amperes?"
    pasos:
      - '$[r] = \frac{\text{V}}{\text{A}}$'

  - id: mal-02-una-malla
    tipo: numeric
    enunciado: "Una sola malla tiene una fuente de {Vs} V, R1 = {R1} Ω, R2 = {R2} Ω y una fuente de voltaje dependiente que se opone a la corriente con un valor de {r} · I (r en ohms), donde I es la corriente de la malla. ¿Cuánto vale I?"
    parametros:
      Vs: { min: 6, max: 30, paso: 6 }
      R1: { min: 2, max: 10, paso: 2 }
      R2: { min: 2, max: 10, paso: 2 }
      r: { min: 2, max: 10, paso: 2 }
    solucion: "Vs / (R1 + R2 + r)"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "LVK: Vs = I·R1 + I·R2 + r·I. La fuente dependiente se comporta como una resistencia extra de r ohms: I = Vs / (R1 + R2 + r)."
    pistas:
      - "Escribe la LVK con la fuente dependiente como una caída más."
      - "Su caída también es proporcional a I: agrúpala con las de los resistores."
    pasos:
      - 'LVK: $V_s = I R_1 + I R_2 + r I$'
      - '$I = \frac{V_s}{R_1 + R_2 + r} = \frac{[[Vs]]}{[[= R1 + R2 + r]]} = [[= Vs / (R1 + R2 + r) | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Vs | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: h1, tipo: fuente_voltaje_dependiente, desde: [2, 2], hasta: [0, 2], etiqueta: "[[r]] · I" }

  - id: mal-02-controlada-voltaje
    tipo: numeric
    enunciado: "Una malla tiene una fuente de {Vs} V, R1 = {R1} Ω, R2 = {R2} Ω y una fuente dependiente que se opone a la corriente con un valor de {a} · V1, donde V1 es el voltaje sobre R1. ¿Cuál es el voltaje sobre R2?"
    parametros:
      Vs: { min: 10, max: 30, paso: 5 }
      R1: { min: 5, max: 20, paso: 5 }
      R2: { min: 5, max: 20, paso: 5 }
      a: { min: 0.5, max: 2, paso: 0.5 }
    solucion: "Vs / (R1 * (1 + a) + R2) * R2"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La variable de control es V1 = I·R1. La LVK queda Vs = I·R1 + I·R2 + a·I·R1, de donde I = Vs / (R1(1 + a) + R2). El voltaje en R2 es I·R2."
    pistas:
      - "Escribe V1 con la corriente de la malla."
      - "Con la corriente, el voltaje de R2 sale de la Ley de Ohm."
    pasos:
      - 'Control: $V_1 = I R_1$'
      - 'LVK: $V_s = I R_1 + I R_2 + a I R_1 \to I = \frac{V_s}{R_1 (1 + a) + R_2} = [[= Vs / (R1 * (1 + a) + R2) | A]]$'
      - '$V_2 = I R_2 = [[= Vs / (R1 * (1 + a) + R2) * R2 | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Vs | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]] (V1)" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: e1, tipo: fuente_voltaje_dependiente, desde: [2, 2], hasta: [0, 2], etiqueta: "[[a]] · V1" }

  - id: mal-02-dos-mallas
    tipo: numeric
    enunciado: "La malla 1 tiene una fuente de {Vs} V y R1 = {R1} Ω, y comparte R2 = {R2} Ω con la malla 2. La malla 2 tiene R3 = {R3} Ω y, en su rama exterior, una fuente dependiente de {r} · I1 (r en ohms) que empuja en sentido horario. ¿Cuánto vale I1 (horaria)?"
    parametros:
      Vs: { min: 10, max: 30, paso: 5 }
      R1: { min: 10, max: 30, paso: 10 }
      R2: { min: 5, max: 15, paso: 5 }
      R3: { min: 5, max: 15, paso: 5 }
      r: { min: 2, max: 8, paso: 2 }
    solucion: "Vs / ((R1 + R2) - R2 * (r + R2) / (R2 + R3))"
    unidad: A
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Malla 2: r·I1 = I2(R2 + R3) − I1·R2, así que I2 = I1(r + R2)/(R2 + R3). Malla 1: Vs = I1(R1 + R2) − I2·R2. Al sustituir I2 se despeja I1."
    pistas:
      - "En la malla 2 la fuente dependiente empuja a favor: entra como subida."
      - "Despeja I2 en función de I1 y sustituye en la malla 1."
    pasos:
      - 'Malla 2: $r I_1 = I_2 (R_2 + R_3) - I_1 R_2 \to I_2 = I_1 \frac{r + R_2}{R_2 + R_3}$'
      - 'Malla 1: $V_s = I_1 (R_1 + R_2) - I_2 R_2$'
      - '$I_1 = \frac{V_s}{(R_1 + R_2) - R_2 \frac{r + R_2}{R_2 + R_3}} = [[= Vs / ((R1 + R2) - R2 * (r + R2) / (R2 + R3)) | A]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Vs | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "R2 = [[R2 | Ω]]" }
        - { id: r3, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R3 = [[R3 | Ω]]" }
        - { id: h1, tipo: fuente_voltaje_dependiente, desde: [4, 2], hasta: [4, 0], etiqueta: "[[r]] · I1" }
        - { id: w1, tipo: cable, desde: [4, 2], hasta: [2, 2] }
        - { id: w2, tipo: cable, desde: [2, 2], hasta: [0, 2] }
---

Las fuentes dependientes de voltaje se incluyen en las ecuaciones de malla como cualquier otra fuente: con signo positivo si empujan a favor de la corriente de malla y negativo si se oponen.

El paso extra es escribir la **variable de control** con las corrientes de malla:

- Si la fuente vale $r I_x$ y $I_x$ es la corriente de una rama exterior, $I_x$ es directamente una corriente de malla.
- Si $I_x$ pasa por una rama compartida, $I_x = I_1 - I_2$ (o al revés, según su sentido).
- Si la fuente vale $a V_x$, escribe $V_x$ con la Ley de Ohm: $V_x = I R$.

Una fuente dependiente que se opone a la corriente con valor $r I$ se comporta, en esa malla, como una resistencia extra de r ohms.

Como en el análisis de nodos, las fuentes dependientes **no se apagan nunca**.
