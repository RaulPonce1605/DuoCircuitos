---
id: ser-01
unidad: u02-serie-y-paralelo
titulo: Dos resistores en serie
objetivos:
  - Reconocer dos resistores conectados en serie.
  - Calcular la resistencia equivalente de dos resistores en serie.
  - Despejar un resistor desconocido a partir de la equivalente.
conceptos:
  - Conexión en serie
  - Resistencia equivalente en serie
aprende:
  - titulo: ¿Qué es estar en serie?
    texto: 'Dos resistores están en serie cuando van uno detrás del otro y entre ellos no hay ninguna derivación. La corriente no tiene otro camino: la que pasa por R1 es la misma que pasa por R2.'
    diagrama:
      elementos:
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [1, 0] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "R1 = 33 Ω" }
        - { id: r2, tipo: resistor, desde: [3, 0], hasta: [5, 0], etiqueta: "R2 = 47 Ω" }
        - { id: w2, tipo: cable, desde: [5, 0], hasta: [6, 0] }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [6, 0], etiqueta: "b" }

  - titulo: La resistencia equivalente
    texto: 'Como la corriente atraviesa los dos, sus oposiciones se acumulan. Los dos resistores se pueden cambiar por uno solo, la resistencia equivalente, que es la suma.'
    formula: 'R_{eq} = R_1 + R_2'
    ejemplo:
      enunciado: '¿Cuánto vale la equivalente de 33 Ω en serie con 47 Ω?'
      pasos:
        - 'Están en serie, así que se suman: $R_{eq} = 33 + 47$'
        - '$R_{eq} = 80 \text{ Ω}$'

  - titulo: Primero, la misma unidad
    texto: 'Solo se pueden sumar valores que estén en la misma unidad. Si uno está en kΩ y el otro en Ω, primero pasa todo a ohms: 1 kΩ = 1000 Ω.'
    ejemplo:
      enunciado: 'Un resistor de 1.5 kΩ en serie con uno de 330 Ω.'
      pasos:
        - 'Pasa a ohms: $1.5 \text{ kΩ} = 1500 \text{ Ω}$'
        - 'Suma: $R_{eq} = 1500 + 330 = 1830 \text{ Ω}$'

  - titulo: Despejar el resistor que falta
    texto: 'Si conoces la equivalente y uno de los dos resistores, el otro es la diferencia.'
    formula: 'R_2 = R_{eq} - R_1'
    ejemplo:
      enunciado: 'Dos resistores en serie dan 800 Ω. Uno es de 350 Ω. ¿Cuánto vale el otro?'
      pasos:
        - '$R_2 = 800 - 350 = 450 \text{ Ω}$'

ejercicios:
  - id: ser-01-agregar-resistor
    tipo: multiple_choice
    enunciado: "A dos resistores en serie se les agrega un tercero, también en serie. ¿Qué pasa con la resistencia equivalente?"
    opciones:
      - "Se hace más grande"
      - "Se hace más chica"
      - "Se queda igual"
      - "Se vuelve cero"
    correcta: 0
    explicacion: "En serie las resistencias se suman, así que cada resistor nuevo agrega su valor a la equivalente."
    pistas:
      - "¿Cómo se combinan las resistencias en serie?"
      - "Si sumas un número positivo, ¿qué le pasa al total?"
    pasos:
      - 'Antes: $R_{eq} = R_1 + R_2$. Después: $R_{eq} = R_1 + R_2 + R_3$, que es mayor.'

  - id: ser-01-mayor-que
    tipo: fill_pattern
    enunciado: "En serie, la resistencia equivalente siempre es ___ que cualquiera de los resistores que la forman."
    respuestas_aceptadas: ["mayor", "más grande", "mas grande"]
    explicacion: "La equivalente en serie es la suma de todas, así que siempre supera a cada una por separado."
    pistas:
      - "La equivalente en serie es una suma."
      - "Compara una suma de números positivos con cada sumando."
    pasos:
      - '$R_{eq} = R_1 + R_2 > R_1$ y también $R_{eq} > R_2$'

  - id: ser-01-dos-en-serie
    tipo: numeric
    enunciado: "Entre las terminales a y b hay un resistor de {R1} Ω seguido de otro de {R2} Ω, uno detrás del otro. ¿Cuál es la resistencia equivalente?"
    parametros:
      R1: { min: 10, max: 100, paso: 5 }
      R2: { min: 10, max: 100, paso: 5 }
    solucion: "R1 + R2"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.01 }
    explicacion: "Uno detrás del otro, sin derivaciones, es una conexión en serie. En serie las resistencias se suman: Req = R1 + R2."
    pistas:
      - "¿Hay algún punto entre los dos resistores donde la corriente se pueda desviar?"
      - "En serie, las oposiciones se acumulan."
    pasos:
      - 'En serie se suman: $R_{eq} = R_1 + R_2$'
      - '$R_{eq} = [[R1]] + [[R2]] = [[= R1 + R2 | Ω]]$'
    diagrama:
      elementos:
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R2 = [[R2 | Ω]]" }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [4, 0], etiqueta: "b" }

  - id: ser-01-kilo-mas-ohm
    tipo: numeric
    enunciado: "Se conectan en serie un resistor de {R1} kΩ y otro de {R2} Ω. ¿Cuál es la resistencia equivalente?"
    parametros:
      R1: { min: 1, max: 10, paso: 1 }
      R2: { min: 100, max: 900, paso: 100 }
    solucion: "R1 * 1000 + R2"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.01 }
    explicacion: "Antes de sumar, los dos valores tienen que estar en la misma unidad: 1 kΩ = 1000 Ω. Luego se suman como cualquier serie."
    pistas:
      - "No puedes sumar kΩ con Ω directamente."
      - "Recuerda que el prefijo k vale 1000."
    pasos:
      - 'Pasa todo a ohms: $R_1 = [[R1]] \text{ k}\Omega = [[= R1 * 1000]] \text{ }\Omega$'
      - '$R_{eq} = [[= R1 * 1000]] + [[R2]] = [[= R1 * 1000 + R2 | Ω]]$'
    diagrama:
      elementos:
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1]] kΩ" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R2 = [[R2]] Ω" }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [4, 0], etiqueta: "b" }

  - id: ser-01-resistor-faltante
    tipo: numeric
    enunciado: "Dos resistores en serie dan una resistencia equivalente de {RT} Ω. Si uno de ellos es de {R1} Ω, ¿cuánto vale el otro?"
    parametros:
      RT: { min: 500, max: 1000, paso: 50 }
      R1: { min: 100, max: 450, paso: 50 }
    solucion: "RT - R1"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.01 }
    explicacion: "En serie, Req = R1 + R2. Si ya conoces Req y R1, despejas: R2 = Req − R1."
    pistas:
      - "Escribe la fórmula de la serie con las dos resistencias."
      - "Despeja la resistencia que no conoces."
    pasos:
      - 'De $R_{eq} = R_1 + R_2$ se despeja $R_2 = R_{eq} - R_1$'
      - '$R_2 = [[RT]] - [[R1]] = [[= RT - R1 | Ω]]$'
    diagrama:
      elementos:
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [4, 0], etiqueta: "R2 = ?" }
      nodos:
        - { punto: [0, 0], etiqueta: "Req = [[RT | Ω]]" }
        - { punto: [4, 0], etiqueta: "b" }
---

Dos resistores están en **serie** cuando están uno detrás del otro y entre ellos no hay ninguna derivación: la corriente no tiene otro camino.

Por eso la **corriente es la misma** en los dos resistores, y sus oposiciones se acumulan. La **resistencia equivalente** de dos resistores en serie es la suma:

$$R_{eq} = R_1 + R_2$$

Por ejemplo, 33 Ω en serie con 47 Ω equivalen a un solo resistor de 80 Ω.

Para sumar, los valores deben estar en la **misma unidad**. Si uno está en kΩ y el otro en Ω, primero pasa todo a ohms (1 kΩ = 1000 Ω).

Si conoces la equivalente y uno de los resistores, puedes despejar el otro: $R_2 = R_{eq} - R_1$.
