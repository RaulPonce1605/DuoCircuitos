---
id: res-01
unidad: u01-ley-de-ohm
titulo: La resistencia y los resistores
objetivos:
  - Explicar de qué depende la resistencia de un conductor.
  - Calcular la conductancia de un resistor.
  - Usar la tolerancia para saber entre qué valores está un resistor real.
conceptos:
  - Resistencia
  - Conductancia
  - Tolerancia de un resistor
ejercicios:
  - id: res-01-longitud
    tipo: multiple_choice
    enunciado: "Un alambre tiene cierta resistencia. Si se usa un alambre igual, pero del doble de largo, ¿qué pasa con su resistencia?"
    opciones:
      - "Queda en la mitad"
      - "Llega al doble"
      - "No cambia"
      - "Llega al cuádruple"
    correcta: 1
    explicacion: "La resistencia es proporcional a la longitud: R = ρL / A. Si L se duplica y lo demás no cambia, R también se duplica."
    pistas:
      - "Piensa en la fórmula de la resistividad: ¿la longitud está arriba o abajo?"
      - "Un camino más largo opone más resistencia al paso de la carga."
    pasos:
      - 'La resistencia de un alambre es $R = \frac{\rho L}{A}$'
      - 'Con el doble de largo: $R'' = \frac{\rho (2L)}{A} = 2R$'

  - id: res-01-conductancia
    tipo: numeric
    enunciado: "Un resistor de {R} Ω está entre las terminales a y b. ¿Cuál es su conductancia?"
    parametros:
      R: { min: 10, max: 500, paso: 10 }
    solucion: "1 / R"
    unidad: S
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La conductancia es el inverso de la resistencia: G = 1 / R. Se mide en siemens (S). Mientras más resistencia, menos conductancia."
    pistas:
      - "La conductancia mide qué tan fácil pasa la corriente."
      - "Es el inverso de la resistencia."
    pasos:
      - 'Conductancia: $G = \frac{1}{R}$'
      - '$G = \frac{1}{[[R]]} = [[= 1 / R | S]]$'
    diagrama:
      elementos:
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [1, 0] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "R = [[R | Ω]]" }
        - { id: w2, tipo: cable, desde: [3, 0], hasta: [4, 0] }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [4, 0], etiqueta: "b" }

  - id: res-01-cortar-alambre
    tipo: numeric
    enunciado: "Un alambre de {R} Ω se corta en {n} pedazos del mismo largo. ¿Cuál es la resistencia de cada pedazo?"
    parametros:
      R: { min: 12, max: 120, paso: 6 }
      n: { min: 2, max: 6, paso: 1 }
    solucion: "R / n"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.02 }
    explicacion: "La resistencia es proporcional a la longitud. Cada pedazo mide 1/n del alambre, así que su resistencia es R / n."
    pistas:
      - "La resistencia crece en proporción a la longitud."
      - "Cada pedazo es una fracción del largo original."
    pasos:
      - 'Cada pedazo mide $\frac{L}{n}$, así que su resistencia es $\frac{R}{n}$'
      - '$R_{pedazo} = \frac{[[R]]}{[[n]]} = [[= R / n | Ω]]$'
    diagrama:
      elementos:
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [1, 0] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [5, 0], etiqueta: "Alambre de [[R | Ω]]" }
        - { id: w2, tipo: cable, desde: [5, 0], hasta: [6, 0] }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [6, 0], etiqueta: "b" }

  - id: res-01-tolerancia
    tipo: numeric
    enunciado: "Un resistor marcado de {R} Ω tiene una tolerancia de ±{p} %. ¿Cuál es el valor más alto que puede tener?"
    parametros:
      R: { min: 100, max: 1000, paso: 50 }
      p: { min: 1, max: 10, paso: 1 }
    solucion: "R * (1 + p / 100)"
    unidad: Ω
    tolerancia: { tipo: relativa, valor: 0.005 }
    explicacion: "La tolerancia dice cuánto puede alejarse el valor real del marcado. El máximo es R más el p % de R: R · (1 + p / 100)."
    pistas:
      - "La tolerancia es un porcentaje del valor marcado."
      - "Al valor marcado súmale su porcentaje de tolerancia."
    pasos:
      - 'El p % de R es $\frac{[[p]]}{100} \cdot [[R]] = [[= R * p / 100 | Ω]]$'
      - '$R_{max} = R (1 + \frac{p}{100}) = [[= R * (1 + p / 100) | Ω]]$'
    diagrama:
      elementos:
        - { id: w1, tipo: cable, desde: [0, 0], hasta: [1, 0] }
        - { id: r1, tipo: resistor, desde: [1, 0], hasta: [3, 0], etiqueta: "[[R | Ω]] ±[[p]] %" }
        - { id: w2, tipo: cable, desde: [3, 0], hasta: [4, 0] }
      nodos:
        - { punto: [0, 0], etiqueta: "a" }
        - { punto: [4, 0], etiqueta: "b" }

  - id: res-01-seccion
    tipo: fill_pattern
    enunciado: "La resistencia de un alambre crece con su longitud y baja cuando aumenta su ___ (lo grueso que es)."
    respuestas_aceptadas: ["sección", "área", "sección transversal", "grosor"]
    explicacion: "En R = ρL / A, el área de la sección transversal (A) está abajo: un alambre más grueso deja más espacio a la carga y tiene menos resistencia."
    pistas:
      - "En la fórmula de la resistividad hay una magnitud en el denominador."
      - "Es la letra A de la fórmula."
    pasos:
      - 'En $R = \frac{\rho L}{A}$, A está en el denominador: si A crece, R baja.'

---

La **resistencia** (R) mide cuánto se opone un material al paso de la corriente. Se mide en **ohms** (Ω). Un **resistor** es un componente hecho para tener una resistencia fija.

La resistencia de un alambre depende de tres cosas:

$$R = \frac{\rho L}{A}$$

- **ρ (resistividad):** depende del material. El cobre conduce muy bien; el nicromo, mucho peor.
- **L (longitud):** un alambre más largo opone más resistencia.
- **A (área de la sección):** un alambre más grueso opone menos resistencia.

La **conductancia** es lo contrario: qué tan fácil pasa la corriente. Es el inverso de la resistencia, $G = \frac{1}{R}$, y se mide en siemens (S).

Los resistores reales no valen exactamente lo que dicen. La **tolerancia** indica cuánto se pueden alejar del valor marcado: uno de 470 Ω con ±5 % puede valer cualquier cosa entre 446.5 Ω y 493.5 Ω.
