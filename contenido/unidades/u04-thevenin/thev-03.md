---
id: thev-03
unidad: u04-thevenin
titulo: Thévenin con fuentes dependientes
objetivos:
  - Calcular el equivalente de Thévenin de un circuito con una fuente dependiente.
  - Obtener Rth como Vth / IN sin apagar la fuente dependiente.
conceptos:
  - Thévenin con fuentes dependientes
  - Corriente de corto circuito
aprende:
  - titulo: Thévenin con fuentes dependientes
    texto: 'El equivalente sigue siendo Vth en serie con Rth. Vth se calcula igual, en circuito abierto, incluyendo la fuente dependiente. Lo que cambia es Rth.'

  - titulo: Método del abierto y el corto
    texto: 'Las dependientes no se apagan. Calcula la corriente de corto IN (a y b unidas con un cable) y divide.'
    formula: 'R_{th} = \frac{V_{th}}{I_N}'
    ejemplo:
      enunciado: 'En circuito abierto mides 10 V y en corto 2 A.'
      pasos:
        - '$R_{th} = \frac{10}{2} = 5 \text{ Ω}$'

  - titulo: Método de la fuente de prueba
    texto: 'Apaga solo las independientes, conecta entre a y b una fuente de prueba (por ejemplo 1 A) y mide el voltaje que aparece.'
    formula: 'R_{th} = \frac{V_{prueba}}{I_{prueba}}'
    ejemplo:
      enunciado: 'Con una fuente de prueba de 1 A aparecen 4 V entre a y b.'
      pasos:
        - '$R_{th} = \frac{4}{1} = 4 \text{ Ω}$'

  - titulo: Resultados raros
    texto: 'Con fuentes dependientes, Rth puede salir menor que los resistores del circuito, o incluso negativa en circuitos activos.'

ejercicios:
  - id: thev-03-metodo
    tipo: multiple_choice
    enunciado: "Un circuito tiene una fuente dependiente y una independiente. ¿Cómo se obtiene su resistencia de Thévenin?"
    opciones:
      - "Apagando las dos fuentes y reduciendo resistores"
      - "Apagando solo la dependiente"
      - "Dividiendo el voltaje en abierto entre la corriente en corto, sin apagar la dependiente"
      - "Sumando todas las resistencias del circuito"
    correcta: 2
    explicacion: "La fuente dependiente depende del propio circuito, así que no se puede apagar. Se usa Rth = Vth / IN, o se apagan solo las independientes y se conecta una fuente de prueba entre a y b."
    pistas:
      - "Las fuentes dependientes nunca se apagan."
      - "Piensa en el voltaje en abierto y la corriente en corto."
    pasos:
      - '$R_{th} = \frac{V_{oc}}{I_{sc}}$'

  - id: thev-03-no-apagar
    tipo: fill_pattern
    enunciado: "Al calcular la resistencia de Thévenin, las fuentes dependientes nunca se ___."
    respuestas_aceptadas: ["apagan", "anulan", "eliminan", "quitan"]
    explicacion: "Su valor lo fija una variable del circuito; si se quitaran, el circuito cambiaría. Solo las fuentes independientes se pueden apagar."
    pistas:
      - "A las fuentes independientes sí se les hace esto para calcular Rth."
      - "Es lo contrario de encenderlas."
    pasos:
      - 'Independientes: se apagan. Dependientes: se quedan.'

  - id: thev-03-vth
    tipo: numeric
    enunciado: "Una fuente de {Vs} V alimenta la terminal a por R1 = {R1} Ω. Entre a y b hay una fuente de corriente dependiente que lleva {g} · Vab de a hacia b (g en A/V). ¿Cuánto vale el voltaje de Thévenin entre a y b?"
    parametros:
      Vs: { min: 6, max: 30, paso: 6 }
      R1: { min: 10, max: 50, paso: 10 }
      g: { min: 0.01, max: 0.1, paso: 0.01 }
    solucion: "Vs / (1 + g * R1)"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Sin carga, toda la corriente de R1 entra a la fuente dependiente: (Vs − Vab)/R1 = g·Vab. Al despejar: Vth = Vab = Vs / (1 + g·R1)."
    pistas:
      - "Con las terminales abiertas, ¿por dónde se va la corriente de R1?"
      - "Iguala la corriente de R1 con la de la fuente dependiente."
    pasos:
      - 'LCK en a: $\frac{V_s - V_{ab}}{R_1} = g V_{ab}$'
      - '$V_{th} = \frac{V_s}{1 + g R_1} = \frac{[[Vs]]}{[[= 1 + g * R1]]} = [[= Vs / (1 + g * R1) | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Vs | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: g1, tipo: fuente_corriente_dependiente, desde: [2, 0], hasta: [2, 2], etiqueta: "[[g]] · Vab" }
        - { id: w1, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: w2, tipo: cable, desde: [2, 2], hasta: [4, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }
      nodos:
        - { punto: [4, 0], etiqueta: "a" }
        - { punto: [4, 2], etiqueta: "b" }

  - id: thev-03-rth
    tipo: numeric
    enunciado: "En el mismo circuito, una fuente de {Vs} V alimenta la terminal a por R1 = {R1} Ω y entre a y b hay una fuente de corriente dependiente de {g} · Vab que va de a hacia b. ¿Cuánto vale la resistencia de Thévenin?"
    parametros:
      Vs: { min: 6, max: 30, paso: 6 }
      R1: { min: 10, max: 50, paso: 10 }
      g: { min: 0.01, max: 0.1, paso: 0.01 }
    solucion: "R1 / (1 + g * R1)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Con una fuente dependiente no se apaga nada: Rth = Vth / IN. En corto, Vab = 0, la fuente dependiente vale 0 y IN = Vs / R1. Entonces Rth = [Vs / (1 + g·R1)] / (Vs / R1) = R1 / (1 + g·R1)."
    pistas:
      - "Calcula la corriente con a y b en corto: ¿cuánto vale la fuente dependiente si Vab = 0?"
      - "Rth es el cociente entre el voltaje en abierto y la corriente en corto."
    pasos:
      - 'En corto: $V_{ab} = 0 \to g V_{ab} = 0 \to I_N = \frac{V_s}{R_1} = [[= Vs / R1 | A]]$'
      - '$V_{th} = [[= Vs / (1 + g * R1) | V]]$'
      - '$R_{th} = \frac{V_{th}}{I_N} = \frac{R_1}{1 + g R_1} = [[= R1 / (1 + g * R1) | Ω]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "[[Vs | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "R1 = [[R1 | Ω]]" }
        - { id: g1, tipo: fuente_corriente_dependiente, desde: [2, 0], hasta: [2, 2], etiqueta: "[[g]] · Vab" }
        - { id: w1, tipo: cable, desde: [2, 0], hasta: [4, 0] }
        - { id: w2, tipo: cable, desde: [2, 2], hasta: [4, 2] }
        - { id: w3, tipo: cable, desde: [2, 2], hasta: [0, 2] }
      nodos:
        - { punto: [4, 0], etiqueta: "a" }
        - { punto: [4, 2], etiqueta: "b" }

  - id: thev-03-carga
    tipo: numeric
    enunciado: "Un circuito con una fuente dependiente tiene, entre a y b, Vth = {Vth} V y una resistencia de Thévenin de {Rth} Ω. Si se conecta una carga de {RL} Ω, ¿qué voltaje queda en la carga?"
    parametros:
      Vth: { min: 4, max: 20, paso: 2 }
      Rth: { min: 2, max: 10, paso: 1 }
      RL: { min: 2, max: 20, paso: 2 }
    solucion: "Vth * RL / (Rth + RL)"
    unidad: V
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "Una vez obtenido el equivalente, la fuente dependiente ya no importa: la carga ve Vth en serie con Rth, que forman un divisor de voltaje con RL."
    pistas:
      - "Con el equivalente listo, el circuito original ya no hace falta."
      - "Rth y RL forman un divisor de voltaje."
    pasos:
      - '$V_L = V_{th} \frac{R_L}{R_{th} + R_L} = [[Vth]] \cdot \frac{[[RL]]}{[[= Rth + RL]]} = [[= Vth * RL / (Rth + RL) | V]]$'
    diagrama:
      elementos:
        - { id: v1, tipo: fuente_voltaje, desde: [0, 2], hasta: [0, 0], etiqueta: "Vth = [[Vth | V]]" }
        - { id: r1, tipo: resistor, desde: [0, 0], hasta: [2, 0], etiqueta: "Rth = [[Rth | Ω]]" }
        - { id: r2, tipo: resistor, desde: [2, 0], hasta: [2, 2], etiqueta: "RL = [[RL | Ω]]" }
        - { id: w1, tipo: cable, desde: [2, 2], hasta: [0, 2] }
---

Cuando el circuito tiene **fuentes dependientes**, el equivalente de Thévenin sigue siendo una fuente $V_{th}$ en serie con $R_{th}$, pero la forma de calcular $R_{th}$ cambia.

**Voltaje de Thévenin:** igual que siempre, el voltaje entre a y b en circuito abierto. Se resuelve con nodos o mallas, incluyendo la fuente dependiente.

**Resistencia de Thévenin:** las fuentes dependientes no se pueden apagar. Hay dos métodos:

1. **Abierto y corto:** calcula la corriente de corto circuito $I_N$ (a y b unidas con un cable) y usa $R_{th} = \frac{V_{th}}{I_N}$.
2. **Fuente de prueba:** apaga solo las independientes, conecta entre a y b una fuente de prueba (por ejemplo 1 A) y mide el voltaje que aparece: $R_{th} = \frac{V_{prueba}}{I_{prueba}}$.

Con fuentes dependientes, $R_{th}$ puede salir menor que los resistores del circuito, o incluso negativa en circuitos activos.
