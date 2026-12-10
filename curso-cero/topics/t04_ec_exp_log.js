window.CURSO_TOPICS.push({
  id: "tema-04",
  shortNum: "04",
  badge: "Tema 4 · Ecuaciones y Sistemas",
  title: "Ecuaciones y Sistemas Exponenciales, Logarítmicos y No Lineales",
  navTitle: "Ec. y Sistemas Exp/Log",
  navSub: "Tipos I–IV y no lineales",
  subtitle: "Todos los métodos para ecuaciones exponenciales y logarítmicas, los 4 tipos clásicos de sistemas exponenciales y logarítmicos, y sistemas no lineales de segundo grado.",
  playlistKey: "ECUACIONES EXPONENCIALES Y LOGARITMICAS",
  unedLink: "Aparecen al hallar puntos críticos de derivadas con $e^x$ y $\\ln x$ (Tema 8), intersecciones de curvas para calcular áreas (Tema 9) y en modelos de crecimiento / funciones de activación en IA.",
  sections: [
    { id: "t04-exp", label: "Ecuaciones exponenciales (3 tipos)" },
    { id: "t04-log", label: "Ecuaciones logarítmicas (¡comprobar!)" },
    { id: "t04-sist-exp", label: "Sistemas exponenciales (Tipos I–IV)" },
    { id: "t04-sist-log", label: "Sistemas logarítmicos y no lineales" },
    { id: "t04-ejercicios", label: "Ejercicios resueltos paso a paso" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t04-exp">1. Ecuaciones Exponenciales: los 3 Casos</h3>
    <div class="table-wrap">
      <table class="math-table">
        <thead>
          <tr><th>Tipo</th><th>Aspecto</th><th>Estrategia de resolución</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Tipo 1 · Misma base</strong></td>
            <td>$2^{x^2-1} = 8$</td>
            <td>Escribe ambos lados como potencia de la misma base ($8 = 2^3$) e iguala exponentes: $x^2 - 1 = 3 \implies x = \pm 2$.</td>
          </tr>
          <tr>
            <td><strong>Tipo 2 · Sumas/restas (Cambio de variable)</strong></td>
            <td>$2^{2x} - 5\cdot 2^x + 4 = 0$</td>
            <td>Usa leyes de potencias: $2^{x+1}=2\cdot 2^x$, $2^{2x}=(2^x)^2$. Haz $t = a^x$ ($t>0$), resuelve en $t$ y deshaz el cambio.</td>
          </tr>
          <tr>
            <td><strong>Tipo 3 · Bases distintas sin suma</strong></td>
            <td>$3^{x-1} = 5^{2x}$</td>
            <td>Toma logaritmos ($\ln$ o $\log$) en ambos miembros para bajar los exponentes: $(x-1)\ln 3 = 2x\ln 5$, y despeja $x$.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="tip-box">
      <div class="box-lbl">Leyes de potencias que salvan la vida</div>
      <p>$$a^{x+k} = a^k \cdot a^x \qquad a^{x-k} = \frac{a^x}{a^k} \qquad a^{2x} = (a^x)^2 \qquad \left(\frac{1}{a}\right)^x = a^{-x}$$</p>
      <p>Y recuerda: al deshacer $t = a^x$, si sale $t \le 0$ <strong>NO da solución real</strong> (una exponencial siempre es positiva).</p>
    </div>

    <h3 class="sec-title" id="t04-log">2. Ecuaciones Logarítmicas</h3>
    <div class="formula-box">
      <div class="box-lbl">Método en 3 pasos</div>
      <ol>
        <li>Pasa los términos con logaritmo a un lado y números al otro (o escribe los números como logaritmos: $1 = \log 10$, $2 = \log 100$).</li>
        <li>Aplica las propiedades para dejar <strong>un único logaritmo de la misma base</strong> en cada lado: $\log_a(A) = \log_a(B) \implies A = B$ (o $\log_a(A) = c \implies A = a^c$).</li>
        <li><strong>¡OBLIGATORIO COMPROBAR EN LA ECUACIÓN ORIGINAL!</strong> Cualquier valor de $x$ que haga negativo o cero algún argumento dentro de $\log(\dots)$ queda <strong>descartado</strong> (solución falsa).</li>
      </ol>
    </div>

    <h3 class="sec-title" id="t04-sist-exp">3. Sistemas de Ecuaciones Exponenciales (Tipos I–IV)</h3>
    <div class="grid-2">
      <div class="card">
        <h4>Tipo I · Reducción directa en exponentes</h4>
        <p>Ambas ecuaciones se pasan a misma base (ej. $\begin{cases}2^{x+y}=16 \\ 3^{x-y}=9\end{cases} \implies \begin{cases}x+y=4\\x-y=2\end{cases}$). Se resuelve el sistema lineal resultante.</p>
      </div>
      <div class="card">
        <h4>Tipo II · Cambio de variable $u=a^x, v=b^y$</h4>
        <p>Aparecen sumas o restas como $2^x + 3^y = 7$ y $2^{x+1} - 3^{y+1} = -1$. Sustituyes $u = 2^x, v = 3^y$: $u+v=7,\; 2u-3v=-1$. Resuelves $(u,v)$ y luego hallas $(x,y)$.</p>
      </div>
      <div class="card">
        <h4>Tipo III · Cocientes o productos de bases</h4>
        <p>Por ejemplo $\begin{cases}2^x \cdot 2^y = 32 \\ 2^{x-y} = 2\end{cases}$ o con $2^x/3^y$: usa propiedades de potencias para llevarlo a Tipo I o Tipo II.</p>
      </div>
      <div class="card">
        <h4>Tipo IV · Mixto (lineal + exponencial)</h4>
        <p>Por ejemplo $\begin{cases}x - y = 1 \\ 2^x + 2^y = 12\end{cases}$. Despejas $x = y + 1$ en la ecuación lineal y sustituyes en la exponencial: $2^{y+1} + 2^y = 12 \implies 3\cdot 2^y = 12$.</p>
      </div>
    </div>

    <h3 class="sec-title" id="t04-sist-log">4. Sistemas Logarítmicos (Tipos I–IV) y Sistemas No Lineales</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Sistemas Logarítmicos</div>
        <ul>
          <li><strong>Tipo I (Reducción directa):</strong> Las incógnitas son $\log x$ y $\log y$ (ej. $\log x + \log y = 3$, $\log x - \log y = 1$). Suma/resta directamente para hallar $\log x$ y $\log y$.</li>
          <li><strong>Tipo II (Polinómica + Logarítmica):</strong> Ej. $x+y=11$ y $\log x + \log y = 1$. Convierte la 2.ª en $xy = 10^1 = 10$ y resuelve por sustitución.</li>
          <li><strong>Tipo III (Propiedades en ambas):</strong> Agrupa cada ecuación en un solo logaritmo o aplica cambio de base.</li>
          <li><strong>Tipo IV (Mixto exp–log):</strong> Una exponencial y una logarítmica. <strong>¡Siempre comprueba $x>0, y>0$!</strong></li>
        </ul>
      </div>
      <div class="amber-box">
        <div class="box-lbl">Sistemas No Lineales ($2.^\circ$ grado y bicuadrados)</div>
        <ul>
          <li><strong>Una lineal + una cuadrática:</strong> Despeja en la lineal y sustituye en la cuadrática.</li>
          <li><strong>Dos cuadráticas (ej. $x^2+y^2=25$, $x^2-y^2=7$):</strong> Aplica <strong>reducción directa</strong> sobre $x^2$ e $y^2$; recuerda las dos ramas $\pm\sqrt{\dots}$ y combina bien los signos si aparece un término $xy$.</li>
          <li><strong>Problemas geométricos:</strong> Perímetro ($2x+2y=P$), Área ($xy=A$) o Pitágoras ($x^2+y^2=h^2$). Descarta longitudes negativas.</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t04-ejercicios">5. Ejercicios Resueltos Paso a Paso</h3>
    <div class="ex-toolbar">
      <span><strong>Clave:</strong> verifica siempre el dominio en ecuaciones y sistemas logarítmicos.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-ex-all="show">Mostrar todas</button>
        <button type="button" class="btn" data-ex-all="hide">Ocultar todas</button>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 1 · Ecuación exponencial con cambio de variable</span>
          <div class="ex-stmt">Resuelve: $$2^{x+1} + 2^x + 2^{x-1} = 28$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Descomponemos las potencias para dejar siempre $2^x$:
            $$2\cdot 2^x + 2^x + \frac{2^x}{2} = 28$$</li>
          <li>Hacemos $t = 2^x$ (o sacamos factor común $2^x$):
            $$t\left(2 + 1 + \frac{1}{2}\right) = 28 \implies \frac{7}{2}t = 28 \implies t = \frac{56}{7} = 8$$</li>
          <li>Deshacemos el cambio: $2^x = 8 = 2^3 \implies x = 3$.</li>
        </ol>
        <div class="final-ans">$x = 3$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 2 · Ecuación exponencial cuadrática</span>
          <div class="ex-stmt">Resuelve: $$9^x - 4\cdot 3^x + 3 = 0$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Como $9^x = (3^2)^x = (3^x)^2$, hacemos $t = 3^x$:
            $$t^2 - 4t + 3 = 0 \implies t = \frac{4 \pm \sqrt{16 - 12}}{2} = \frac{4 \pm 2}{2} \implies t_1 = 3,\; t_2 = 1$$</li>
          <li>Deshacemos el cambio para cada valor positivo:
            <ul>
              <li>$3^x = 3 \implies x = 1$</li>
              <li>$3^x = 1 = 3^0 \implies x = 0$</li>
            </ul>
          </li>
        </ol>
        <div class="final-ans">$x = 0 \;\text{ y }\; x = 1$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 3 · Ecuación logarítmica con solución falsa</span>
          <div class="ex-stmt">Resuelve: $$\log(x + 2) + \log(x - 1) = 1$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Agrupamos la suma de logaritmos y sustituimos $1 = \log 10$:
            $$\log\big[(x+2)(x-1)\big] = \log 10 \implies (x+2)(x-1) = 10$$</li>
          <li>Desarrollamos la ecuación de 2.º grado:
            $$x^2 + x - 2 = 10 \implies x^2 + x - 12 = 0 \implies x = \frac{-1 \pm \sqrt{1 + 48}}{2} \implies x_1 = 3,\; x_2 = -4$$</li>
          <li><strong>Comprobación obligatoria en la original:</strong>
            <ul>
              <li>Si $x = 3$: $\log(5) + \log(2) = \log 10 = 1$ ✅ (ambos argumentos $>0$).</li>
              <li>Si $x = -4$: aparece $\log(-2)$ y $\log(-5)$ ❌ (no existen). Se descarta.</li>
            </ul>
          </li>
        </ol>
        <div class="final-ans">$x = 3$ &nbsp;(la raíz $x=-4$ se descarta)</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 4 · Sistema exponencial (Tipo II)</span>
          <div class="ex-stmt">Resuelve el sistema: $$\begin{cases} 2^x + 3^y = 11 \\ 2^{x+1} - 3^y = -5 \end{cases}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Cambiamos $u = 2^x$ y $v = 3^y$ (como $2^{x+1}=2u$):
            $$\begin{cases} u + v = 11 \\ 2u - v = -5 \end{cases}$$</li>
          <li>Sumamos ambas ecuaciones (reducción): $3u = 6 \implies u = 2$.</li>
          <li>Sustituimos en la primera: $2 + v = 11 \implies v = 9$.</li>
          <li>Deshacemos: $2^x = 2 \implies x = 1$; &nbsp;$3^y = 9 = 3^2 \implies y = 2$.</li>
        </ol>
        <div class="final-ans">$(x, y) = (1, 2)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 5 · Sistema logarítmico (Tipo II)</span>
          <div class="ex-stmt">Resuelve: $$\begin{cases} x - y = 21 \\ \log x + \log y = 2 \end{cases}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>De la segunda ecuación: $\log(xy) = \log 100 \implies xy = 100$.</li>
          <li>De la primera despejamos $x = 21 + y$ y sustituimos:
            $$(21 + y)y = 100 \implies y^2 + 21y - 100 = 0$$</li>
          <li>Resolvemos: $y = \frac{-21 \pm \sqrt{441 + 400}}{2} = \frac{-21 \pm 29}{2} \implies y_1 = 4,\; y_2 = -25$.</li>
          <li>Comprobación: $\log y$ exige $y > 0$, así que descartamos $y = -25$. Para $y = 4$, $x = 25$ (y $\log 25 + \log 4 = \log 100 = 2$ ✅).</li>
        </ol>
        <div class="final-ans">$(x, y) = (25, 4)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 6 · Sistema no lineal geométrico</span>
          <div class="ex-stmt">La diagonal de un rectángulo mide $13\text{ cm}$ y su perímetro es $34\text{ cm}$. Halla sus lados.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Llamamos $x, y > 0$ a los lados: $\begin{cases} 2x + 2y = 34 \implies x + y = 17 \\ x^2 + y^2 = 13^2 = 169 \end{cases}$</li>
          <li>Despejamos $y = 17 - x$ y sustituimos en Pitágoras:
            $$x^2 + (17 - x)^2 = 169 \implies x^2 + 289 - 34x + x^2 = 169 \implies 2x^2 - 34x + 120 = 0$$</li>
          <li>Dividimos por $2$: $x^2 - 17x + 60 = 0 \implies x = \frac{17 \pm \sqrt{289 - 240}}{2} = \frac{17 \pm 7}{2} \implies x = 12,\; x = 5$.</li>
          <li>Si $x=12 \implies y=5$; si $x=5 \implies y=12$. En ambos casos el rectángulo mide $12\times 5\text{ cm}$.</li>
        </ol>
        <div class="final-ans">Lados de $12\text{ cm}$ y $5\text{ cm}$</div>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`Al resolver $\log_2 x + \log_2(x - 2) = 3$, ¿qué soluciones son válidas?`,
      options: [
        String.raw`$x = 4$ y $x = -2$`,
        String.raw`Solo $x = 4$`,
        String.raw`Solo $x = -2$`,
        String.raw`Ninguna`
      ],
      answer: 1,
      explanation: String.raw`$\log_2[x(x-2)] = 3 \implies x^2 - 2x = 8 \implies x = 4$ ó $x = -2$. Como los logaritmos exigen argumento $>0$, $x=-2$ se descarta y solo vale $x = 4$.`
    },
    {
      question: String.raw`En la ecuación $5^{2x} - 6\cdot 5^x + 5 = 0$, si hacemos $t = 5^x$, ¿qué soluciones obtenemos para $x$?`,
      options: [
        String.raw`$x = 1$ y $x = 5$`,
        String.raw`$x = 0$ y $x = 1$`,
        String.raw`$x = -1$ y $x = 1$`,
        String.raw`Solo $x = 1$`
      ],
      answer: 1,
      explanation: String.raw`$t^2 - 6t + 5 = 0 \implies t = 5$ ó $t = 1$. Luego $5^x = 5 \implies x=1$, y $5^x = 1 \implies x=0$.`
    }
  ]
});
