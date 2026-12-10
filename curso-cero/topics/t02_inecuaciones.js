window.CURSO_TOPICS.push({
  id: "tema-02",
  shortNum: "02",
  badge: "Tema 2 · Desigualdades",
  title: "Inecuaciones y Sistemas de Inecuaciones",
  navTitle: "Inecuaciones y Sistemas",
  navSub: "Signos, racionales y regiones",
  subtitle: "Inecuaciones de primer grado, polinómicas, racionales (y por qué falla alternar signos), sistemas con una o dos incógnitas e inecuaciones con valor absoluto.",
  playlistKey: "INECUACIONES",
  unedLink: "Cada dominio de raíces pares y logaritmos (Tema 6) exige resolver una inecuación. Además, los entornos $|x - a| < \delta$ son el lenguaje de los límites y cotas en Fundamentos de Cálculo.",
  sections: [
    { id: "t02-reglas", label: "Reglas e inecuaciones de 1.º grado" },
    { id: "t02-polinomicas", label: "Inecuaciones polinómicas y racionales" },
    { id: "t02-sistemas", label: "Sistemas con 1 y 2 incógnitas" },
    { id: "t02-abs", label: "Inecuaciones con valor absoluto" },
    { id: "t02-ejercicios", label: "Ejercicios resueltos paso a paso" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t02-reglas">1. Reglas de Oro y Primer Grado</h3>
    <p class="prose-only">Resolver una inecuación es encontrar el conjunto de valores reales (normalmente intervalos o uniones de intervalos) que hacen verdadera la desigualdad.</p>

    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Reglas de Despeje</div>
        <ul>
          <li>Sumar o restar el mismo número <strong>mantiene</strong> el sentido.</li>
          <li>Multiplicar o dividir por un número <strong>positivo ($>0$) mantiene</strong> el sentido.</li>
          <li>Multiplicar o dividir por un número <strong>negativo ($<0$) INVIERTE</strong> el sentido:
            $$-2x \le 6 \implies x \ge \frac{6}{-2} \implies x \ge -3 \iff x \in [-3, +\infty)$$</li>
        </ul>
      </div>
      <div class="card">
        <div class="box-lbl" style="color:var(--c-green)">Notación de Intervalos</div>
        <ul>
          <li>$<$ o $>$ $\longrightarrow$ intervalo <strong>abierto</strong> $(a,b)$ (punto hueco $\circ$, el extremo NO entra).</li>
          <li>$\le$ o $\ge$ $\longrightarrow$ intervalo <strong>cerrado</strong> $[a,b]$ (punto relleno $\bullet$, el extremo SÍ entra).</li>
          <li>$-\infty$ y $+\infty$ llevan <strong>siempre paréntesis</strong>.</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t02-polinomicas">2. Inecuaciones Polinómicas y Racionales</h3>
    <figure class="diagram-card">
      <img src="assets/diagrams/01_inecuaciones_y_region.svg" alt="Recta real con signos en inecuación racional y región factible con 2 incógnitas">
      <figcaption>Izquierda: método de tramos en recta real (denominador siempre abierto). Derecha: región factible de un sistema en el plano.</figcaption>
    </figure>

    <div class="card">
      <h4>Método infalible en 4 pasos para $P(x) \gtrless 0$ o $\dfrac{P(x)}{Q(x)} \gtrless 0$</h4>
      <ol>
        <li><strong>Lleva todo a un miembro</strong> dejando $0$ en el otro. Si es una resta de fracciones, haz común denominador en una sola fracción $\frac{P(x)}{Q(x)}$.</li>
        <li><strong>Halla las raíces del numerador</strong> ($P(x)=0$) y <strong>del denominador</strong> ($Q(x)=0$).</li>
        <li><strong>Colócalas en la recta real:</strong>
          <ul>
            <li>Raíces del <strong>numerador</strong>: cerradas $\bullet$ si hay $\le,\ge$; abiertas $\circ$ si hay $<,>$.</li>
            <li>Raíces del <strong>denominador</strong>: <strong>SIEMPRE ABIERTAS $\circ$</strong> (aunque el signo sea $\le$ o $\ge$, ¡no se puede dividir por $0$!).</li>
          </ul>
        </li>
        <li><strong>Prueba un valor de prueba en cada tramo</strong> (por ejemplo $x=0$ si no es raíz, o sustituye en la forma factorizada mirando solo el signo de cada paréntesis).</li>
      </ol>
    </div>

    <div class="warn-box">
      <div class="box-lbl">Desmontando la «leyenda urbana» de los signos alternos</div>
      <p><strong>¡NUNCA asumas que los signos siempre van $+, -, +, -$!</strong> Si un factor tiene <strong>multiplicidad par</strong> (como $(x - 2)^2 \ge 0$), al cruzar $x = 2$ el signo <strong>NO cambia</strong> (rebota: por ejemplo $+, -, -$). Prueba siempre cada intervalo o cuenta multiplicidades.</p>
      <p style="margin-top:6px">Tampoco multipliques en cruz por $Q(x)$ para quitar el denominador: como no sabes si $Q(x)$ es positivo o negativo, perderías o falsearías tramos.</p>
    </div>

    <h3 class="sec-title" id="t02-sistemas">3. Sistemas con 1 y 2 Incógnitas</h3>
    <div class="grid-2">
      <div class="tip-box">
        <div class="box-lbl">Sistemas con 1 incógnita</div>
        <p>Resuelve cada inecuación por separado en su propia recta real y haz la <strong>intersección ($\cap$)</strong>: solo valen los tramos que cumplen <strong>todas</strong> las inecuaciones a la vez. Si no coinciden en ningún punto, la solución es $\emptyset$.</p>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Inecuaciones y sistemas con 2 incógnitas ($x, y$)</div>
        <ol>
          <li>Dibuja la recta frontera cambiando el signo por $=$. Usa trazo <strong>continuo</strong> si es $\le, \ge$ y <strong>discontinuo</strong> si es $<, >$.</li>
          <li>Toma un punto fuera de la recta, normalmente el $(0,0)$. Si cumple la desigualdad, sombrea ese semiplano; si no, el contrario.</li>
          <li>La solución del sistema es la <strong>región intersección</strong> (región factible).</li>
        </ol>
      </div>
    </div>

    <h3 class="sec-title" id="t02-abs">4. Inecuaciones con Valor Absoluto (Clave UNED)</h3>
    <div class="formula-box">
      <div class="box-lbl">Equivalencias Fundamentales ($k > 0$)</div>
      <ul>
        <li>$|u| < k \iff -k < u < k$ &nbsp;(un solo intervalo central: distancia menor que $k$).</li>
        <li>$|u| \le k \iff -k \le u \le k$.</li>
        <li>$|u| > k \iff u < -k \;\text{ ó }\; u > k$ &nbsp;(dos colas exteriores: unión $(-\infty,-k)\cup(k,+\infty)$).</li>
      </ul>
    </div>

    <h3 class="sec-title" id="t02-ejercicios">5. Ejercicios Resueltos Paso a Paso</h3>
    <div class="ex-toolbar">
      <span><strong>Modo entrenamiento:</strong> resuelve primero en tu cuaderno y luego despliega la solución.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-ex-all="show">Mostrar todas</button>
        <button type="button" class="btn" data-ex-all="hide">Ocultar todas</button>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 1 · Primer grado con fracciones</span>
          <div class="ex-stmt">Resuelve: $$\frac{2x - 1}{3} - \frac{x - 3}{2} \le \frac{1}{6}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Multiplicamos toda la inecuación por el $\mathrm{m.c.m.}(3, 2, 6) = 6 > 0$ (no cambia el sentido):
            $$2(2x - 1) - 3(x - 3) \le 1$$</li>
          <li>¡Cuidado con el menos delante de $3(x-3)$!:
            $$4x - 2 - 3x + 9 \le 1 \implies x + 7 \le 1 \implies x \le -6$$</li>
        </ol>
        <div class="final-ans">$x \in (-\infty, -6]$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 2 · Racional (Denominador abierto)</span>
          <div class="ex-stmt">Resuelve: $$\frac{x^2 - 4}{x - 1} \ge 0$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Raíces del numerador: $x^2 - 4 = 0 \implies x = -2,\; x = 2$. Como hay $\ge$, van <strong>cerradas</strong> ($-2\bullet, 2\bullet$).</li>
          <li>Raíz del denominador: $x - 1 = 0 \implies x = 1$. Va <strong>siempre abierta</strong> ($1\circ$).</li>
          <li>Estudiamos el signo de $\dfrac{(x-2)(x+2)}{x-1}$ en los 4 tramos:
            <ul>
              <li>$(-\infty, -2)$, ej. $x=-3$: $\frac{(-)(-)}{(-)} = -$. (No)</li>
              <li>$(-2, 1)$, ej. $x=0$: $\frac{(-)(+)}{(-)} = +$. (Sí)</li>
              <li>$(1, 2)$, ej. $x=1{,}5$: $\frac{(-)(+)}{(+)} = -$. (No)</li>
              <li>$(2, +\infty)$, ej. $x=3$: $\frac{(+)(+)}{(+)} = +$. (Sí)</li>
            </ul>
          </li>
        </ol>
        <div class="final-ans">$x \in [-2, 1) \cup [2, +\infty)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 3 · Trampa de multiplicidad par (¡no alterna!)</span>
          <div class="ex-stmt">Resuelve: $$\frac{(x - 2)^2}{x + 1} \le 0$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Raíz del numerador: $x = 2$ (doble, <strong>cerrada</strong> porque pide $\le 0$: en $x=2$ la fracción vale $0 \le 0$).</li>
          <li>Raíz del denominador: $x = -1$ (<strong>abierta</strong>).</li>
          <li>Probamos los 3 tramos:
            <ul>
              <li>$x=-2 \in (-\infty,-1)$: $\frac{(-4)^2}{-1} = -16 < 0 \implies$ <strong>SÍ</strong>.</li>
              <li>$x=0 \in (-1, 2)$: $\frac{(-2)^2}{1} = +4 > 0 \implies$ <strong>NO</strong>.</li>
              <li>$x=3 \in (2, +\infty)$: $\frac{(1)^2}{4} = +1/4 > 0 \implies$ <strong>NO</strong> (¡no cambió de signo al pasar $x=2$!).</li>
            </ul>
          </li>
          <li>¡OJO!: $x = 2$ es un punto aislado que cumple $= 0$, así que debemos incluir $\{2\}$ en la solución.</li>
        </ol>
        <div class="final-ans">$x \in (-\infty, -1) \cup \{2\}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 4 · Racional sin cero en el segundo miembro</span>
          <div class="ex-stmt">Resuelve: $$\frac{2}{x - 1} < 1$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>Prohibido</strong> pasar $(x-1)$ multiplicando. Pasamos el $1$ restando:
            $$\frac{2}{x - 1} - 1 < 0 \implies \frac{2 - (x - 1)}{x - 1} < 0 \implies \frac{3 - x}{x - 1} < 0$$</li>
          <li>Raíz numerador: $x = 3$ (abierta). Raíz denominador: $x = 1$ (abierta).</li>
          <li>Probamos signos en $(-\infty,1)$, $(1,3)$ y $(3,+\infty)$:
            <ul>
              <li>$x=0$: $\frac{3}{-1} = -3 < 0$ (Sí)</li>
              <li>$x=2$: $\frac{1}{1} = +1 > 0$ (No)</li>
              <li>$x=4$: $\frac{-1}{3} < 0$ (Sí)</li>
            </ul>
          </li>
        </ol>
        <div class="final-ans">$x \in (-\infty, 1) \cup (3, +\infty)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 5 · Sistema con 1 incógnita</span>
          <div class="ex-stmt">Resuelve el sistema: $$\begin{cases} x^2 - 5x + 4 \le 0 \\ 2x - 5 > -1 \end{cases}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>1.ª inecuación:</strong> $x^2 - 5x + 4 = (x-1)(x-4) \le 0$. Como es parábola positiva ($\cup$), es $\le 0$ entre sus raíces: $S_1 = [1, 4]$.</li>
          <li><strong>2.ª inecuación:</strong> $2x > 4 \implies x > 2$, es decir $S_2 = (2, +\infty)$.</li>
          <li>Intersección $S_1 \cap S_2 = [1, 4] \cap (2, +\infty)$.</li>
        </ol>
        <div class="final-ans">$x \in (2, 4]$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 6 · Valor absoluto</span>
          <div class="ex-stmt">Resuelve: $$|2x - 3| \ge 5$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Aplicamos $|u| \ge k \iff u \le -k \text{ ó } u \ge k$:</li>
          <li>Caso 1: $2x - 3 \le -5 \implies 2x \le -2 \implies x \le -1$.</li>
          <li>Caso 2: $2x - 3 \ge 5 \implies 2x \ge 8 \implies x \ge 4$.</li>
        </ol>
        <div class="final-ans">$x \in (-\infty, -1] \cup [4, +\infty)$</div>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`Al resolver $\dfrac{x - 3}{x + 2} \le 0$, ¿qué ocurre en los extremos $-2$ y $3$?`,
      options: [
        String.raw`Ambos son cerrados: $[-2, 3]$.`,
        String.raw`$-2$ es abierto y $3$ cerrado: $(-2, 3]$.`,
        String.raw`$-2$ es cerrado y $3$ abierto: $[-2, 3)$.`,
        String.raw`Ambos son abiertos: $(-2, 3)$.`
      ],
      answer: 1,
      explanation: String.raw`La raíz del denominador $x = -2$ anula el denominador y SIEMPRE queda abierta. La del numerador $x = 3$ da $0 \le 0$ y entra cerrada.`
    },
    {
      question: String.raw`¿Cuál es la solución de $|x - 4| < 3$?`,
      options: [
        String.raw`$(1, 7)$`,
        String.raw`$(-\infty, 1) \cup (7, +\infty)$`,
        String.raw`$[1, 7]$`,
        String.raw`$(-7, 1)$`
      ],
      answer: 0,
      explanation: String.raw`$|x - 4| < 3 \iff -3 < x - 4 < 3$. Sumando $4$ a toda la cadena: $1 < x < 7$, es decir $(1, 7)$.`
    }
  ]
});
