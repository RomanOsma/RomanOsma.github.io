window.CURSO_TOPICS.push({
  id: "tema-06",
  shortNum: "06",
  badge: "Tema 6 · Funciones",
  title: "Dominio, Recorrido, Simetría, Composición e Inversa",
  navTitle: "Dominio y Funciones",
  navSub: "7 casos, cortes, simetría, f⁻¹",
  subtitle: "Cálculo sistemático del dominio de cualquier función (polinómicas, racionales, raíces, logaritmos, exponenciales, trigonométricas y a trozos), lectura de gráficas, composición y función inversa.",
  playlistKey: "DOMINIO",
  unedLink: "Antes de estudiar límites, derivadas o representación gráfica en Cálculo (Temas 7 y 8), hay que acotar el dominio. Además, en IA conocer las gráficas elementales ($e^x, \\ln x, \\text{sigmoide}, |x|$) te da intuición inmediata de optimización.",
  sections: [
    { id: "t06-tabla", label: "Tabla maestra de los 7 tipos de dominio" },
    { id: "t06-galeria", label: "Galería de funciones y cónicas" },
    { id: "t06-prop", label: "Cortes, simetría y lectura gráfica" },
    { id: "t06-comp", label: "Composición y función inversa" },
    { id: "t06-ejercicios", label: "Ejercicios resueltos paso a paso" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t06-tabla">1. Tabla Maestra de Dominios (Los 7 Casos)</h3>
    <p class="prose-only">El <strong>dominio</strong> $\mathrm{Dom}(f)$ es el conjunto de valores reales $x$ para los que existe $f(x) \in \mathbb{R}$. Si una función combina varias operaciones (por ejemplo, una raíz dentro de un denominador y un logaritmo), su dominio es la <strong>intersección ($\cap$)</strong> de todas las restricciones.</p>

    <div class="table-wrap">
      <table class="math-table">
        <thead>
          <tr><th>Tipo de función</th><th>Expresión</th><th>Condición para existir en $\mathbb{R}$</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>1. Polinómica</strong></td><td>$P(x)$</td><td>$\mathrm{Dom}(f) = \mathbb{R}$ (nunca da problemas)</td></tr>
          <tr><td><strong>2. Racional</strong></td><td>$\dfrac{P(x)}{Q(x)}$</td><td>$Q(x) \neq 0$ &nbsp;(quitas las raíces del denominador)</td></tr>
          <tr><td><strong>3. Irracional par</strong></td><td>$\sqrt[2n]{g(x)}$</td><td>$g(x) \ge 0$ &nbsp;(¡si está en el denominador, estrictamente $g(x) > 0$!)</td></tr>
          <tr><td><strong>4. Irracional impar</strong></td><td>$\sqrt[2n+1]{g(x)}$</td><td>$\mathrm{Dom}(g)$ (acepta negativos; cuidado solo si $g$ tiene fracción/log)</td></tr>
          <tr><td><strong>5. Logarítmica</strong></td><td>$\log_a(g(x))$</td><td>$g(x) > 0$ &nbsp;(estricto: ni $0$ ni negativos)</td></tr>
          <tr><td><strong>6. Exponencial</strong></td><td>$a^{g(x)}$</td><td>$\mathrm{Dom}(g)$ (la exponencial no restringe; solo su exponente)</td></tr>
          <tr><td><strong>7. Trigonométricas</strong></td><td>$\sin g, \cos g$<br>$\tan g$<br>$\arcsin g, \arccos g$</td><td>$\mathrm{Dom}(g)$<br>$\cos(g(x)) \neq 0 \;\big(g(x) \neq \frac{\pi}{2}+k\pi\big)$<br>$-1 \le g(x) \le 1$</td></tr>
        </tbody>
      </table>
    </div>

    <div class="warn-box">
      <div class="box-lbl">Dos trampas clásicas en dominios</div>
      <ul>
        <li><strong>Raíz en el denominador $\dfrac{1}{\sqrt{g(x)}}$:</strong> exige <strong>$g(x) > 0$ estricto</strong>, porque $g(x)=0$ haría dividir por cero.</li>
        <li><strong>Funciones definidas a trozos:</strong> para cada rama, interseca su dominio natural con el intervalo donde está definida. ¡Un punto frontera puede estar sin definir si ambos trozos tienen $<$ y $>$!</li>
      </ul>
    </div>

    <h3 class="sec-title" id="t06-galeria">2. Galería Visual de Funciones Elementales y Cónicas</h3>
    <figure class="diagram-card">
      <img src="assets/diagrams/09_galeria_funciones_y_conicas.svg" alt="Galería de funciones elementales y secciones cónicas básicas">
      <figcaption>Gráficas que debes reconocer al instante en 1.º de Ingeniería en IA: parábola, cúbica, valor absoluto, raíz, hipérbola, circunferencia, elipse e hipérbola cónica.</figcaption>
    </figure>

    <h3 class="sec-title" id="t06-prop">3. Puntos de Corte, Simetría y Lectura Gráfica</h3>
    <div class="grid-3">
      <div class="formula-box">
        <div class="box-lbl">Puntos de corte</div>
        <ul>
          <li><strong>Con eje $OY$ ($x = 0$):</strong> calcula $(0, f(0))$ si $0 \in \mathrm{Dom}(f)$. Como máximo hay 1 corte.</li>
          <li><strong>Con eje $OX$ ($y = 0$):</strong> resuelve $f(x) = 0$. En fracciones $\frac{P}{Q}=0$, iguala solo $P(x)=0$ y verifica que no anula $Q(x)$.</li>
        </ul>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Simetría (Par / Impar)</div>
        <p>Calcula siempre $f(-x)$:</p>
        <ul>
          <li><strong>Par</strong> (simétrica respecto eje $OY$): $f(-x) = f(x)$ (ej. $x^2, \cos x$).</li>
          <li><strong>Impar</strong> (simétrica respecto $(0,0)$): $f(-x) = -f(x)$ (ej. $x^3, \sin x, 1/x$).</li>
          <li>Si no coincide con ninguna, <strong>no es simétrica</strong>.</li>
        </ul>
      </div>
      <div class="tip-box">
        <div class="box-lbl">Dominio vs Recorrido en gráfica</div>
        <ul>
          <li><strong>Dominio:</strong> «aplasta» la gráfica verticalmente sobre el <strong>eje $OX$</strong> (de izquierda a derecha).</li>
          <li><strong>Recorrido / Imagen $\mathrm{Im}(f)$:</strong> «aplasta» la gráfica horizontalmente sobre el <strong>eje $OY$</strong> (de abajo arriba).</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t06-comp">4. Composición y Función Inversa</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Composición de funciones</div>
        <p>$$(g \circ f)(x) = g\big(f(x)\big) \quad \text{(se aplica primero } f\text{, luego } g\text{)}$$</p>
        <p><strong>¡NO es conmutativa!</strong> En general $(g \circ f)(x) \neq (f \circ g)(x)$. Su dominio exige dos condiciones: $x \in \mathrm{Dom}(f)$ y $f(x) \in \mathrm{Dom}(g)$.</p>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Función Inversa $f^{-1}(x)$ (en 3 pasos)</div>
        <ol>
          <li>Escribe $y = f(x)$.</li>
          <li>Despeja $x$ en función de $y$.</li>
          <li>Intercambia las letras $x \leftrightarrow y$: el resultado es $y = f^{-1}(x)$.</li>
        </ol>
        <p style="font-size:.86rem">Propiedad clave: $(f^{-1}\circ f)(x) = x$, $\mathrm{Dom}(f^{-1}) = \mathrm{Im}(f)$ y sus gráficas son simétricas respecto a $y=x$.</p>
      </div>
    </div>

    <h3 class="sec-title" id="t06-ejercicios">5. Ejercicios Resueltos Paso a Paso</h3>
    <div class="ex-toolbar">
      <span><strong>A por ello:</strong> plantea primero la condición de dominio antes de mirar el desarrollo.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-ex-all="show">Mostrar todas</button>
        <button type="button" class="btn" data-ex-all="hide">Ocultar todas</button>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 1 · Dominio con raíz par + denominador</span>
          <div class="ex-stmt">Halla el dominio de: $$f(x) = \frac{x + 1}{\sqrt{x^2 - 5x + 6}}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>La raíz cuadrada está en el denominador, por lo que exigimos radicando <strong>estrictamente positivo</strong>: $x^2 - 5x + 6 > 0$.</li>
          <li>Raíces: $x^2 - 5x + 6 = 0 \implies x = 2,\; x = 3$ (ambas abiertas por ser $>$ estricto).</li>
          <li>Al ser parábola convexa ($\cup$), es positiva fuera de las raíces: $(-\infty, 2) \cup (3, +\infty)$.</li>
        </ol>
        <div class="final-ans">$\mathrm{Dom}(f) = (-\infty, 2) \cup (3, +\infty)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 2 · Dominio de logaritmo racional</span>
          <div class="ex-stmt">Halla el dominio de: $$f(x) = \ln\left(\frac{x + 3}{x - 2}\right)$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>El argumento del logaritmo debe ser $> 0$: $\dfrac{x+3}{x-2} > 0$.</li>
          <li>Raíz numerador: $x = -3$ (abierta). Raíz denominador: $x = 2$ (abierta).</li>
          <li>Signos por tramos: para $x=-4$ da $\frac{-}{-}=+$; para $x=0$ da $\frac{+}{-}=-$; para $x=3$ da $\frac{+}{+}=+$.</li>
        </ol>
        <div class="final-ans">$\mathrm{Dom}(f) = (-\infty, -3) \cup (2, +\infty)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 3 · Dominio de función a trozos</span>
          <div class="ex-stmt">Halla el dominio de: $$f(x) = \begin{cases} \dfrac{1}{x + 2} & \text{si } x \le 0 \\ \sqrt{x - 1} & \text{si } x > 0 \end{cases}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>Trozo 1 ($x \le 0$):</strong> $\frac{1}{x+2}$ falla en $x = -2$, y $-2 \le 0$ está en este tramo. Dominio del trozo 1: $(-\infty, -2) \cup (-2, 0]$.</li>
          <li><strong>Trozo 2 ($x > 0$):</strong> $\sqrt{x-1}$ exige $x - 1 \ge 0 \iff x \ge 1$. Intersecando con $x > 0$ queda $[1, +\infty)$.</li>
          <li>¡Fíjate! Entre $0$ y $1$ ($0 < x < 1$) no vale el trozo 2 porque la raíz sería negativa. Unimos los dos dominios parciales.</li>
        </ol>
        <div class="final-ans">$\mathrm{Dom}(f) = (-\infty, -2) \cup (-2, 0] \cup [1, +\infty)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 4 · Simetría y cortes con los ejes</span>
          <div class="ex-stmt">Estudia la simetría y los cortes con los ejes de: $$f(x) = \frac{x^3 - 4x}{x^2 + 1}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>Dominio:</strong> $x^2 + 1 > 0 \;\forall x \in \mathbb{R} \implies \mathrm{Dom}(f) = \mathbb{R}$.</li>
          <li><strong>Simetría:</strong> $f(-x) = \frac{(-x)^3 - 4(-x)}{(-x)^2 + 1} = \frac{-x^3 + 4x}{x^2 + 1} = -\frac{x^3 - 4x}{x^2 + 1} = -f(x)$. Es <strong>impar</strong> (simétrica respecto al origen).</li>
          <li><strong>Corte eje $OY$:</strong> $f(0) = 0 \implies (0,0)$.</li>
          <li><strong>Cortes eje $OX$:</strong> $f(x)=0 \implies x^3 - 4x = 0 \implies x(x-2)(x+2)=0 \implies (-2,0), (0,0), (2,0)$.</li>
        </ol>
        <div class="final-ans">Impar; cortes en $(-2,0),\; (0,0),\; (2,0)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 5 · Composición de funciones</span>
          <div class="ex-stmt">Dadas $f(x) = \dfrac{1}{x - 2}$ y $g(x) = \sqrt{x + 1}$, calcula $(g \circ f)(x)$ y $(f \circ g)(x)$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>$(g \circ f)(x) = g(f(x)) = \sqrt{f(x) + 1} = \sqrt{\dfrac{1}{x-2} + 1} = \sqrt{\dfrac{x - 1}{x - 2}}$.</li>
          <li>$(f \circ g)(x) = f(g(x)) = \dfrac{1}{g(x) - 2} = \dfrac{1}{\sqrt{x+1} - 2}$.</li>
        </ol>
        <div class="final-ans">$(g\circ f)(x) = \sqrt{\dfrac{x-1}{x-2}}, \qquad (f\circ g)(x) = \dfrac{1}{\sqrt{x+1}-2}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 6 · Cálculo de la función inversa</span>
          <div class="ex-stmt">Calcula la función inversa $f^{-1}(x)$ de la función homográfica $$f(x) = \frac{2x + 1}{x - 3}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Escribimos $y = \dfrac{2x + 1}{x - 3}$ y despejamos $x$:
            $$y(x - 3) = 2x + 1 \implies xy - 3y = 2x + 1$$</li>
          <li>Agrupamos las $x$ a un lado y sacamos factor común:
            $$xy - 2x = 3y + 1 \implies x(y - 2) = 3y + 1 \implies x = \frac{3y + 1}{y - 2}$$</li>
          <li>Intercambiamos $x \leftrightarrow y$ para escribir la inversa: $f^{-1}(x) = \dfrac{3x + 1}{x - 2}$. (Observa que $\mathrm{Dom}(f^{-1}) = \mathbb{R}\setminus\{2\} = \mathrm{Im}(f)$).</li>
        </ol>
        <div class="final-ans">$f^{-1}(x) = \dfrac{3x + 1}{x - 2}$</div>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`¿Cuál es el dominio de $f(x) = \sqrt[3]{x - 4} + \dfrac{1}{x + 1}$?`,
      options: [
        String.raw`$[4, +\infty)$`,
        String.raw`$\mathbb{R} \setminus \{-1\}$`,
        String.raw`$(4, +\infty)$`,
        String.raw`$\mathbb{R} \setminus \{-1, 4\}$`
      ],
      answer: 1,
      explanation: String.raw`La raíz cúbica (índice impar) existe para TODO número real, incluidos negativos. Solo falla el denominador en $x = -1$.`
    },
    {
      question: String.raw`Si $f(x) = \ln(x^2 - 9)$, ¿qué valores pertenecen a $\mathrm{Dom}(f)$?`,
      options: [
        String.raw`$[-3, 3]$`,
        String.raw`$(-\infty, -3] \cup [3, +\infty)$`,
        String.raw`$(-\infty, -3) \cup (3, +\infty)$`,
        String.raw`$(3, +\infty)$`
      ],
      answer: 2,
      explanation: String.raw`El logaritmo exige argumento estrictamente positivo: $x^2 - 9 > 0 \iff x \in (-\infty, -3) \cup (3, +\infty)$.`
    }
  ]
});
