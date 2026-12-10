window.CURSO_TOPICS.push({
  id: "tema-01",
  shortNum: "01",
  badge: "Tema 1 · Álgebra Base",
  title: "Polinomios, Factorización y Fracciones Algebraicas",
  navTitle: "Polinomios y Factorización",
  navSub: "Ruffini, raíces y fracc. simples",
  subtitle: "Monomios, operaciones, identidades notables en ambos sentidos, división euclídea y por Ruffini, teoremas del resto y del factor, factorización completa y descomposición en fracciones simples.",
  playlistKey: "POLINOMIOS",
  unedLink: "Imprescindible para factorizar denominadores en límites $0/0$ (Tema 7), hallar raíces de polinomios característicos en Álgebra Lineal y descomponer integrales racionales en fracciones simples (Tema 9).",
  sections: [
    { id: "t01-conceptos", label: "Conceptos, operaciones e identidades" },
    { id: "t01-division", label: "División larga, Ruffini y teoremas" },
    { id: "t01-factor", label: "Algoritmo maestro de factorización" },
    { id: "t01-fracciones", label: "Fracciones algebraicas y simples" },
    { id: "t01-ejercicios", label: "Ejercicios resueltos paso a paso" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t01-conceptos">1. Conceptos Clave, Operaciones e Identidades Notables</h3>
    <p class="prose-only">Un <strong>polinomio</strong> en una variable $x$ es una expresión de la forma $P(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0$ con $n \in \mathbb{N}\cup\{0\}$. Si $a_n \neq 0$, decimos que el <strong>grado</strong> es $n$, $a_n$ es el <strong>coeficiente principal</strong> y $a_0$ es el <strong>término independiente</strong>. El <strong>valor numérico</strong> en $x=c$ es $P(c)$.</p>

    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Identidades Notables (¡Úsalas en ambos sentidos!)</div>
        <ul>
          <li><strong>Cuadrado de una suma:</strong> $(a + b)^2 = a^2 + 2ab + b^2$</li>
          <li><strong>Cuadrado de una resta:</strong> $(a - b)^2 = a^2 - 2ab + b^2$</li>
          <li><strong>Suma por diferencia:</strong> $(a + b)(a - b) = a^2 - b^2$</li>
          <li><strong>Cubo de un binomio:</strong> $(a \pm b)^3 = a^3 \pm 3a^2b + 3ab^2 \pm b^3$</li>
          <li><strong>Suma/dif. de cubos:</strong> $a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)$</li>
        </ul>
      </div>
      <div class="tip-box">
        <div class="box-lbl">Truco de examen · Identidad «al revés»</div>
        <p>En factorización y límites verás expresiones desarrolladas como $9x^2 - 25$ o $4x^2 - 12x + 9$. Reconócelas de inmediato:</p>
        <ul>
          <li>Dos cuadrados restándose: $9x^2 - 25 = (3x)^2 - 5^2 = (3x+5)(3x-5)$.</li>
          <li>Tres términos con dos cuadrados positivos: comprueba si el término central es $\pm 2ab$. En $4x^2 - 12x + 9$: $a=2x, b=3, 2ab = 12x \implies (2x-3)^2$.</li>
        </ul>
      </div>
    </div>

    <div class="warn-box">
      <div class="box-lbl">¡Atención al signo en restas y potencias!</div>
      <p>Al calcular $P(x) - Q(x)$, el signo menos cambia el signo de <strong>todos</strong> los términos de $Q(x)$. Y al sumar o restar monomios, solo se operan <strong>términos semejantes</strong> (misma parte literal): $3x^2 + 2x^2 = 5x^2$, pero $3x^2 + 2x$ queda igual.</p>
    </div>

    <h3 class="sec-title" id="t01-division">2. División de Polinomios, Regla de Ruffini y Teoremas</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Algoritmo de la División Euclídea</div>
        <p>$$D(x) = d(x)\cdot C(x) + R(x), \qquad \deg(R) < \deg(d)$$</p>
        <p class="prose-only">Si un divisor tiene grado $\ge 2$ (o coeficiente principal $\neq 1$), debes usar la <strong>división en caja</strong>: ordena $D(x)$ y $d(x)$ de mayor a menor grado dejando <strong>huecos (o $0x^k$)</strong> para los grados que falten. Si aparecen coeficientes fraccionarios en el cociente, opera con fracciones exactas sin redondear.</p>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Teoremas del Resto y del Factor</div>
        <ul>
          <li><strong>Regla de Ruffini:</strong> método rápido para dividir $P(x)$ entre $(x - a)$ (si divides entre $(x+3)$, pones $a = -3$).</li>
          <li><strong>Teorema del Resto:</strong> El resto de dividir $P(x)$ entre $(x - a)$ vale exactamente $R = P(a)$.</li>
          <li><strong>Teorema del Factor:</strong> $(x - a)$ es factor (divisor exacto) de $P(x) \iff P(a) = 0 \iff a$ es raíz de $P(x)$.</li>
        </ul>
      </div>
    </div>

    <div class="amber-box">
      <div class="box-lbl">Nota UNED · División entre $(kx - a)$</div>
      <p>Ruffini sirve directamente para $(x - a)$. Si te piden dividir $P(x)$ entre $(2x - 6) = 2(x - 3)$, puedes dividir por Ruffini con $a=3$ obteniendo $C_1(x)$ y $R$: el cociente verdadero será $C(x) = \frac{C_1(x)}{2}$ y el resto $R$ <strong>no cambia</strong>.</p>
    </div>

    <h3 class="sec-title" id="t01-factor">3. Algoritmo Maestro de Factorización de Polinomios</h3>
    <figure class="diagram-card">
      <img src="assets/diagrams/11_polinomios_factorizacion.svg" alt="Algoritmo paso a paso para factorizar cualquier polinomio">
      <figcaption>Orden estricto para factorizar cualquier polinomio sin olvidar raíces ni el coeficiente director.</figcaption>
    </figure>

    <div class="card">
      <ol>
        <li><strong>Sacar factor común siempre primero:</strong> Si no hay término independiente ($a_0 = 0$), puedes sacar $x^k$ y $x=0$ es raíz múltiple de multiplicidad $k$.</li>
        <li><strong>Buscar identidades notables:</strong> $(a\pm b)^2$ o $a^2 - b^2$.</li>
        <li><strong>Grado 2 o bicuadrada:</strong> Para $ax^2 + bx + c = 0$, si tiene raíces $r_1, r_2$, recuerda escribir el coeficiente principal:
          $$ax^2 + bx + c = a(x - r_1)(x - r_2)$$
          Si el discriminante $\Delta = b^2 - 4ac < 0$, el polinomio es <strong>irreducible en $\mathbb{R}$</strong>. En bicuadradas $ax^4 + bx^2 + c$, haz $t = x^2$.</li>
        <li><strong>Grado $\ge 3$: Ruffini.</strong> Prueba los divisores enteros del término independiente $a_0$. Si $a_n \neq 1$, las posibles raíces racionales son $\pm\frac{\text{divisores de }a_0}{\text{divisores de }a_n}$.</li>
      </ol>
    </div>

    <div class="warn-box">
      <div class="box-lbl">Error mortal en factorización</div>
      <p>Factorizar $2x^2 - 2x - 12$: sus raíces son $x_1 = 3$ y $x_2 = -2$, pero escribir $(x-3)(x+2)$ es <strong>INCORRECTO</strong> porque da $x^2 - x - 6$. ¡Falta el $2$ delante!: $2(x-3)(x+2)$.</p>
    </div>

    <h3 class="sec-title" id="t01-fracciones">4. Fracciones Algebraicas y Descomposición en Fracciones Simples</h3>
    <div class="grid-2">
      <div class="card">
        <h4>Operaciones con fracciones algebraicas</h4>
        <ul>
          <li><strong>Simplificar:</strong> factoriza numerador y denominador por completo; solo tacha factores idénticos multiplicando.</li>
          <li><strong>Sumar / restar:</strong> calcula el $\mathrm{m.c.m.}$ de los denominadores factorizados (factores comunes y no comunes con el <strong>mayor exponente</strong>).</li>
          <li><strong>Multiplicar / dividir:</strong> multiplica en línea o en cruz, ¡pero simplifica factores antes de desarrollar productos enormes!</li>
        </ul>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Fracciones Simples (si $\deg(P) < \deg(Q)$)</div>
        <ul>
          <li>Factor simple $(x - r)$: aporta $\dfrac{A}{x - r}$.</li>
          <li>Factor múltiple $(x - r)^k$: aporta $\dfrac{B_1}{x - r} + \dfrac{B_2}{(x - r)^2} + \dots + \dfrac{B_k}{(x - r)^k}$.</li>
          <li>Cuadrático irreducible $(ax^2 + bx + c)$: aporta $\dfrac{Mx + N}{ax^2 + bx + c}$.</li>
        </ul>
        <p style="font-size:.86rem;margin-top:6px"><em>Si $\deg(P) \ge \deg(Q)$, ¡divide primero $P(x):Q(x)$!</em></p>
      </div>
    </div>

    <h3 class="sec-title" id="t01-ejercicios">5. Ejercicios Resueltos Paso a Paso</h3>
    <div class="ex-toolbar">
      <span><strong>Practica primero:</strong> intenta resolver cada apartado en papel antes de abrir la solución.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-ex-all="show">Mostrar todas</button>
        <button type="button" class="btn" data-ex-all="hide">Ocultar todas</button>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 1 · División con fracciones</span>
          <div class="ex-stmt">Divide $D(x) = 3x^3 - 2x^2 + x - 5$ entre $d(x) = 2x - 1$ y comprueba que $D(x) = d(x)C(x) + R$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Dividimos el término líder $3x^3$ entre $2x$: da $\frac{3}{2}x^2$. Multiplicamos $\frac{3}{2}x^2(2x - 1) = 3x^3 - \frac{3}{2}x^2$ y restamos a $D(x)$:
            $$(-2 + \tfrac{3}{2})x^2 + x - 5 = -\tfrac{1}{2}x^2 + x - 5$$</li>
          <li>Dividimos $-\frac{1}{2}x^2$ entre $2x$: da $-\frac{1}{4}x$. Multiplicamos $-\frac{1}{4}x(2x-1) = -\frac{1}{2}x^2 + \frac{1}{4}x$ y restamos:
            $$(1 - \tfrac{1}{4})x - 5 = \tfrac{3}{4}x - 5$$</li>
          <li>Dividimos $\frac{3}{4}x$ entre $2x$: da $\frac{3}{8}$. Multiplicamos $\frac{3}{8}(2x-1) = \frac{3}{4}x - \frac{3}{8}$ y restamos:
            $$-5 - (-\tfrac{3}{8}) = -\tfrac{37}{8}$$</li>
          <li>Comprobación por Teorema del Resto: la raíz de $2x-1=0$ es $x=\frac{1}{2}$, y $D(\frac{1}{2}) = \frac{3}{8} - \frac{2}{4} + \frac{1}{2} - 5 = \frac{3}{8} - 5 = -\frac{37}{8}$. ¡Exacto!</li>
        </ol>
        <div class="final-ans">$C(x) = \frac{3}{2}x^2 - \frac{1}{4}x + \frac{3}{8}, \qquad R = -\frac{37}{8}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 2 · Teorema del Resto y parámetro $m$</span>
          <div class="ex-stmt">Calcula $m$ para que $P(x) = 5x^3 - 12x^2 + 4x + m$ sea divisible entre $(x - 2)$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Por el Teorema del Factor, $(x - 2)$ divide a $P(x)$ si y solo si el resto es $0$, es decir, $P(2) = 0$.</li>
          <li>Sustituimos $x = 2$:
            $$P(2) = 5(2)^3 - 12(2)^2 + 4(2) + m = 5(8) - 12(4) + 8 + m = 40 - 48 + 8 + m = m$$</li>
          <li>Igualamos el resto a $0$: $m = 0$.</li>
        </ol>
        <div class="final-ans">$m = 0$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 3 · Factorización completa</span>
          <div class="ex-stmt">Factoriza completamente $P(x) = 2x^4 + 2x^3 - 10x^2 + 6x$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>Paso 1 (Factor común):</strong> Todos los términos son divisibles por $2x$:
            $$P(x) = 2x(x^3 + x^2 - 5x + 3)$$</li>
          <li><strong>Paso 2 (Ruffini sobre el polinomio cúbico):</strong> Divisores de $3$: $\pm 1, \pm 3$. Probamos $x = 1$: $1^3 + 1^2 - 5(1) + 3 = 0$. ¡Sirve!
            Aplicamos Ruffini con $[1, 1, -5, 3]$ y $a=1$: da cociente $x^2 + 2x - 3$ y resto $0$.</li>
          <li><strong>Paso 3 (Grado 2):</strong> Resolvemos $x^2 + 2x - 3 = 0$:
            $$x = \frac{-2 \pm \sqrt{4 + 12}}{2} = \frac{-2 \pm 4}{2} \implies x = 1, \quad x = -3$$</li>
          <li>Reunimos todos los factores con el coeficiente principal $2$: la raíz $x=1$ aparece dos veces.</li>
        </ol>
        <div class="final-ans">$P(x) = 2x(x - 1)^2(x + 3)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 4 · Factorización con raíz racional</span>
          <div class="ex-stmt">Factoriza $Q(x) = 3x^3 - 7x^2 - 2x + 8$ (con coeficiente principal $a_n = 3 \neq 1$).</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Divisores de $8$: $\pm 1, \pm 2, \pm 4, \pm 8$. Probamos primero enteros: para $x = 2$, $3(8) - 7(4) - 4 + 8 = 24 - 28 - 4 + 8 = 0$.</li>
          <li>Por Ruffini con $a=2$ sobre $[3, -7, -2, 8]$ obtenemos el cociente $3x^2 - x - 4$.</li>
          <li>Resolvemos $3x^2 - x - 4 = 0$:
            $$x = \frac{1 \pm \sqrt{1 + 48}}{6} = \frac{1 \pm 7}{6} \implies x_1 = \frac{4}{3}, \quad x_2 = -1$$</li>
          <li>No olvidamos el coeficiente principal $3$:
            $$Q(x) = 3(x - 2)\left(x - \frac{4}{3}\right)(x + 1) = (x - 2)(3x - 4)(x + 1)$$</li>
        </ol>
        <div class="final-ans">$Q(x) = (x - 2)(3x - 4)(x + 1)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 5 · Operaciones combinadas con fracciones algebraicas</span>
          <div class="ex-stmt">Simplifica al máximo la expresión: $$\left(\frac{x}{x - 2} - \frac{x + 2}{x^2 - 4}\right) : \frac{x + 1}{x + 2}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Factorizamos $x^2 - 4 = (x-2)(x+2)$. El $\mathrm{m.c.m.}$ dentro del paréntesis es $(x-2)(x+2)$ (de hecho, $\frac{x+2}{(x-2)(x+2)} = \frac{1}{x-2}$ si $x \neq -2$):
            $$\frac{x(x+2) - (x+2)}{(x-2)(x+2)} = \frac{(x+2)(x - 1)}{(x-2)(x+2)} = \frac{x - 1}{x - 2}$$</li>
          <li>Dividimos multiplicando por la fracción inversa:
            $$\frac{x - 1}{x - 2} \cdot \frac{x + 2}{x + 1}$$</li>
          <li>Como no hay factores comunes entre numerador y denominador, dejamos la expresión factorizada (válida para $x \neq 2, -2, -1$).</li>
        </ol>
        <div class="final-ans">$\dfrac{(x - 1)(x + 2)}{(x - 2)(x + 1)}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 6 · Descomposición en fracciones simples</span>
          <div class="ex-stmt">Descompón en suma de fracciones simples: $$\frac{5x - 1}{x^2 - x - 6}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>El grado del numerador ($1$) es menor que el del denominador ($2$). Factorizamos el denominador: $x^2 - x - 6 = 0 \implies x = 3,\; x = -2$. Así $x^2-x-6 = (x-3)(x+2)$.</li>
          <li>Planteamos la descomposición:
            $$\frac{5x - 1}{(x - 3)(x + 2)} = \frac{A}{x - 3} + \frac{B}{x + 2} = \frac{A(x + 2) + B(x - 3)}{(x - 3)(x + 2)}$$</li>
          <li>Igualamos numeradores: $5x - 1 = A(x + 2) + B(x - 3)$. Damos los valores de las raíces:
            <ul>
              <li>Si $x = 3$: $5(3) - 1 = 5A \implies 14 = 5A \implies A = \frac{14}{5}$.</li>
              <li>Si $x = -2$: $5(-2) - 1 = -5B \implies -11 = -5B \implies B = \frac{11}{5}$.</li>
            </ul>
          </li>
        </ol>
        <div class="final-ans">$\dfrac{5x - 1}{x^2 - x - 6} = \dfrac{14/5}{x - 3} + \dfrac{11/5}{x + 2}$</div>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`¿Cuál es el resto de dividir $P(x) = x^4 - 3x^2 + 2x - 5$ entre $(x + 1)$?`,
      options: [String.raw`$-9$`, String.raw`$-5$`, String.raw`$-3$`, String.raw`$1$`],
      answer: 0,
      explanation: String.raw`Por el Teorema del Resto, evaluamos en la raíz de $x+1=0$, es decir $x = -1$: $P(-1) = (-1)^4 - 3(-1)^2 + 2(-1) - 5 = 1 - 3 - 2 - 5 = -9$.`
    },
    {
      question: String.raw`Al factorizar $3x^2 - 12$, ¿cuál es la expresión correcta?`,
      options: [
        String.raw`$(x - 2)(x + 2)$`,
        String.raw`$3(x - 2)^2$`,
        String.raw`$3(x - 2)(x + 2)$`,
        String.raw`$(3x - 2)(3x + 2)$`
      ],
      answer: 2,
      explanation: String.raw`Primero factor común: $3(x^2 - 4)$. Luego diferencia de cuadrados: $3(x-2)(x+2)$.`
    },
    {
      question: String.raw`¿Qué plantilla debes usar para descomponer $\dfrac{2x+1}{x(x-1)^2}$ en fracciones simples?`,
      options: [
        String.raw`$\frac{A}{x} + \frac{B}{x-1}$`,
        String.raw`$\frac{A}{x} + \frac{B}{x-1} + \frac{C}{(x-1)^2}$`,
        String.raw`$\frac{A}{x} + \frac{Bx+C}{(x-1)^2}$`,
        String.raw`$\frac{Ax+B}{x} + \frac{C}{x-1}$`
      ],
      answer: 1,
      explanation: String.raw`Una raíz real doble $(x-1)^2$ aporta dos fracciones: una con exponente $1$ y otra con exponente $2$.`
    }
  ]
});
