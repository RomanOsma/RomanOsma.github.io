window.CURSO_TOPICS.push({
  id: "tema-03",
  shortNum: "03",
  badge: "Tema 3 · Logaritmos",
  title: "Logaritmos: Definición, Propiedades y Cambio de Base",
  navTitle: "Logaritmos y Propiedades",
  navSub: "Definición, Napier y cambio de base",
  subtitle: "Qué mide exactamente un logaritmo, logaritmo decimal y neperiano, propiedades operativas sin errores, cambio de base y gráficas de exponenciales vs logaritmos.",
  playlistKey: "LOGARITMOS",
  unedLink: "En IA y Ciencia de Datos, los logaritmos transforman productos de probabilidades en sumas (log-verosimilitud, entropía cruzada) y miden la complejidad $O(n\\log n)$ en Estructuras de Datos y Algoritmia.",
  sections: [
    { id: "t03-def", label: "Definición y tipos de logaritmo" },
    { id: "t03-props", label: "Propiedades fundamentales y cambio de base" },
    { id: "t03-graf", label: "Gráficas exponencial y logarítmica" },
    { id: "t03-ejercicios", label: "Ejercicios resueltos paso a paso" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t03-def">1. Definición y Tipos de Logaritmo</h3>
    <div class="formula-box">
      <div class="box-lbl">Definición Fundamental</div>
      <p>$$\log_a b = x \iff a^x = b \qquad (a > 0,\; a \neq 1,\; b > 0)$$</p>
      <p>Preguntarse cuánto vale $\log_a b$ es literalmente preguntar: <strong>«¿A qué exponente $x$ tengo que elevar la base $a$ para obtener $b$?»</strong>.</p>
    </div>

    <div class="grid-3">
      <div class="card">
        <h4>Logaritmo decimal ($\log$)</h4>
        <p>Si no aparece base escrita, en bachillerato y calculadoras españolas suele ser base $10$:</p>
        <p>$$\log b = \log_{10} b$$</p>
        <p style="font-size:.85rem;color:var(--muted)">Ej.: $\log 1000 = 3$ porque $10^3 = 1000$; $\log 0{,}01 = -2$ porque $10^{-2} = 0{,}01$.</p>
      </div>
      <div class="card">
        <h4>Logaritmo neperiano ($\ln$)</h4>
        <p>Tiene como base el número $e \approx 2{,}7182818\dots$ (¡ojo: en Python/IA muchas veces <code>log</code> significa $\ln$!):</p>
        <p>$$\ln b = \log_e b$$</p>
        <p style="font-size:.85rem;color:var(--muted)">Ej.: $\ln e = 1$, $\ln(e^5) = 5$, $\ln 1 = 0$, $\ln(1/e^2) = -2$.</p>
      </div>
      <div class="card">
        <h4>Logaritmo binario ($\log_2$)</h4>
        <p>Vital en Informática e IA (bits de información, altura de árboles binarios):</p>
        <p>$$\log_2(2^n) = n$$</p>
        <p style="font-size:.85rem;color:var(--muted)">Ej.: $\log_2 1024 = 10$ bits porque $2^{10} = 1024$.</p>
      </div>
    </div>

    <div class="warn-box">
      <div class="box-lbl">¡No existen en $\mathbb{R}$ los logaritmos de $0$ ni de negativos!</div>
      <p>Dado $a > 0$, cualquier potencia $a^x$ es siempre <strong>estrictamente positiva</strong>. Por tanto, $\log_a(0)$ y $\log_a(-5)$ <strong>NO existen</strong> en $\mathbb{R}$. Tampoco tiene sentido base $1$ ni base negativa.</p>
    </div>

    <h3 class="sec-title" id="t03-props">2. Propiedades de los Logaritmos y Cambio de Base</h3>
    <div class="table-wrap">
      <table class="math-table">
        <thead>
          <tr><th>Nombre</th><th>Fórmula</th><th>Ejemplo rápido</th></tr>
        </thead>
        <tbody>
          <tr><td>Logaritmo de $1$ y de la base</td><td>$\log_a 1 = 0, \qquad \log_a a = 1$</td><td>$\log_5 1 = 0,\; \ln e = 1$</td></tr>
          <tr><td>Logaritmo de un producto</td><td>$\log_a(A\cdot B) = \log_a A + \log_a B$</td><td>$\log 6 = \log 2 + \log 3$</td></tr>
          <tr><td>Logaritmo de un cociente</td><td>$\log_a\left(\dfrac{A}{B}\right) = \log_a A - \log_a B$</td><td>$\log \frac{10}{2} = 1 - \log 2$</td></tr>
          <tr><td>Logaritmo de una potencia</td><td>$\log_a(A^n) = n\cdot \log_a A$</td><td>$\ln(x^3) = 3\ln x$</td></tr>
          <tr><td>Logaritmo de una raíz</td><td>$\log_a(\sqrt[n]{A}) = \log_a(A^{1/n}) = \dfrac{1}{n}\log_a A$</td><td>$\log\sqrt{2} = \frac{1}{2}\log 2$</td></tr>
          <tr><td>Relación inversa con exponencial</td><td>$\log_a(a^x) = x, \qquad a^{\log_a x} = x\;(x>0)$</td><td>$e^{\ln(3x)} = 3x$</td></tr>
          <tr><td><strong>Cambio de base</strong></td><td>$\log_a b = \dfrac{\log_c b}{\log_c a} = \dfrac{\ln b}{\ln a}$</td><td>$\log_2 5 = \dfrac{\ln 5}{\ln 2}$</td></tr>
        </tbody>
      </table>
    </div>

    <div class="warn-box">
      <div class="box-lbl">Trampas clásicas prohibidas</div>
      <ul>
        <li>$\log(A + B) \neq \log A + \log B$. ¡El logaritmo de una suma o resta <strong>NO</strong> se puede separar!</li>
        <li>$\dfrac{\log A}{\log B} \neq \log A - \log B$ ni $\log(A/B)$. El cociente de dos logaritmos solo se simplifica si hay factor común o mediante cambio de base.</li>
        <li>$(\log A)^2 \neq 2\log A$. El exponente $2$ solo «baja» si afecta al argumento: $\log(A^2) = 2\log A$.</li>
      </ul>
    </div>

    <h3 class="sec-title" id="t03-graf">3. Gráficas de Funciones Exponenciales y Logarítmicas</h3>
    <figure class="diagram-card">
      <img src="assets/diagrams/02_exponenciales_y_logaritmos.svg" alt="Gráficas de funciones exponenciales y logarítmicas simétricas respecto a y=x">
      <figcaption>Simetría inversa respecto a $y=x$: $y=e^x$ (asíntota horizontal $y=0$, pasa por $(0,1)$) y $y=\ln x$ (asíntota vertical $x=0$, pasa por $(1,0)$).</figcaption>
    </figure>

    <div class="tip-box">
      <div class="box-lbl">Truco de crecimiento (para límites en Tema 7)</div>
      <p>Cuando $x \to +\infty$, los <strong>logaritmos crecen muchísimo más lento</strong> que cualquier potencia $x^n$, y las <strong>exponenciales crecen muchísimo más rápido</strong> que cualquier potencia:
      $$\ln x \ll x^p \ll e^x \ll x^x \quad (p > 0,\; x \to +\infty)$$</p>
    </div>

    <h3 class="sec-title" id="t03-ejercicios">4. Ejercicios Resueltos Paso a Paso</h3>
    <div class="ex-toolbar">
      <span><strong>Aplica las reglas de memoria:</strong> intenta cada ejercicio antes de abrir los pasos.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-ex-all="show">Mostrar todas</button>
        <button type="button" class="btn" data-ex-all="hide">Ocultar todas</button>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 1 · Calcular por definición (con raíces y fracciones)</span>
          <div class="ex-stmt">Calcula $x$ aplicando la definición de logaritmo: &nbsp;a) $\log_2\left(\dfrac{1}{16}\right) = x$ &nbsp;&nbsp;b) $\log_x 27 = \dfrac{3}{2}$ &nbsp;&nbsp;c) $\log_3\sqrt[4]{27} = x$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>a)</strong> $2^x = \frac{1}{16} = \frac{1}{2^4} = 2^{-4} \implies x = -4$.</li>
          <li><strong>b)</strong> $x^{3/2} = 27 = 3^3$. Elevamos ambos lados a $\frac{2}{3}$: $x = (3^3)^{2/3} = 3^2 = 9$ (comprobamos $x>0, x\neq 1$: válido).</li>
          <li><strong>c)</strong> Expresamos el argumento en potencia de base $3$: $\sqrt[4]{27} = (3^3)^{1/4} = 3^{3/4}$. Luego $3^x = 3^{3/4} \implies x = \frac{3}{4}$.</li>
        </ol>
        <div class="final-ans">a) $x = -4$ &nbsp;|&nbsp; b) $x = 9$ &nbsp;|&nbsp; c) $x = \frac{3}{4}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 2 · Clásico «Sabiendo que $\log 2 \approx 0{,}3010$»</span>
          <div class="ex-stmt">Sabiendo que $\log 2 \approx 0{,}3010$ y $\log 3 \approx 0{,}4771$, calcula sin calculadora: &nbsp;a) $\log 15$ &nbsp;&nbsp;b) $\log \sqrt[3]{0{,}012}$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>Truco clave para el $5$:</strong> siempre escribe $5 = \frac{10}{2}$, porque $\log 10 = 1$. Así:
            $$\log 15 = \log(3\cdot 5) = \log 3 + \log\left(\frac{10}{2}\right) = \log 3 + \log 10 - \log 2 \approx 0{,}4771 + 1 - 0{,}3010 = 1{,}1761$$</li>
          <li><strong>Apartado b):</strong> Escribimos $0{,}012$ en fracción: $\frac{12}{1000} = \frac{2^2 \cdot 3}{10^3}$.
            $$\log\left[\left(\frac{2^2 \cdot 3}{10^3}\right)^{1/3}\right] = \frac{1}{3}\left(2\log 2 + \log 3 - 3\log 10\right) \approx \frac{1}{3}(0{,}6020 + 0{,}4771 - 3) = \frac{-1{,}9209}{3} = -0{,}6403$$</li>
        </ol>
        <div class="final-ans">a) $\approx 1{,}1761$ &nbsp;|&nbsp; b) $\approx -0{,}6403$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 3 · Agrupar en un solo logaritmo</span>
          <div class="ex-stmt">Expresa $A$ sin logaritmos despejando su valor: $$\log A = 2\log 3 - \frac{1}{2}\log 16 + 3\log 2 - 1$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Subimos los coeficientes como exponentes y sustituimos $1 = \log 10$:
            $$\log A = \log(3^2) - \log(16^{1/2}) + \log(2^3) - \log 10 = \log 9 - \log 4 + \log 8 - \log 10$$</li>
          <li>Agrupamos sumas arriba y restas abajo:
            $$\log A = \log\left(\frac{9 \cdot 8}{4 \cdot 10}\right) = \log\left(\frac{72}{40}\right) = \log\left(\frac{9}{5}\right)$$</li>
          <li>Igualamos argumentos (la función $\log$ es inyectiva): $A = \frac{9}{5} = 1{,}8$.</li>
        </ol>
        <div class="final-ans">$A = \dfrac{9}{5}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 4 · Simplificar expresión con raíces</span>
          <div class="ex-stmt">Simplifica aplicando propiedades: $$\log_2\sqrt{8\sqrt{2}}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Convertimos de dentro hacia fuera en potencias de $2$:
            $$8\sqrt{2} = 2^3 \cdot 2^{1/2} = 2^{7/2}$$</li>
          <li>Aplicamos la raíz exterior:
            $$\sqrt{2^{7/2}} = (2^{7/2})^{1/2} = 2^{7/4}$$</li>
          <li>Finalmente: $\log_2(2^{7/4}) = \frac{7}{4}$.</li>
        </ol>
        <div class="final-ans">$\dfrac{7}{4}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 5 · Cambio de base</span>
          <div class="ex-stmt">Demuestra que $\log_4 x + \log_2 x = 6 \implies x = 16$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Pasamos $\log_4 x$ a base $2$ usando la fórmula de cambio de base:
            $$\log_4 x = \frac{\log_2 x}{\log_2 4} = \frac{\log_2 x}{2}$$</li>
          <li>Sustituimos en la ecuación ($x > 0$):
            $$\frac{1}{2}\log_2 x + \log_2 x = 6 \implies \frac{3}{2}\log_2 x = 6 \implies \log_2 x = 4 \implies x = 2^4 = 16$$</li>
        </ol>
        <div class="final-ans">$x = 16$ (verificado)</div>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`Si $\log_a 3 = 0{,}5$, ¿cuánto vale $a$?`,
      options: [String.raw`$1{,}5$`, String.raw`$6$`, String.raw`$9$`, String.raw`$\sqrt{3}$`],
      answer: 2,
      explanation: String.raw`Por definición: $a^{0{,}5} = 3 \iff \sqrt{a} = 3 \implies a = 9$.`
    },
    {
      question: String.raw`¿Cuál de estas transformaciones es CORRECTA para $x, y > 0$?`,
      options: [
        String.raw`$\ln(x + y) = \ln x + \ln y$`,
        String.raw`$\ln\left(\dfrac{x^2}{e}\right) = 2\ln x - 1$`,
        String.raw`$\dfrac{\ln x}{\ln y} = \ln x - \ln y$`,
        String.raw`$\ln(3x) = 3\ln x$`
      ],
      answer: 1,
      explanation: String.raw`$\ln(x^2/e) = \ln(x^2) - \ln e = 2\ln x - 1$. Las otras tres confunden propiedades.`
    }
  ]
});
