window.CURSO_TOPICS.push({
  id: "tema-07",
  shortNum: "07",
  badge: "Tema 7 · Análisis I",
  title: "Límites, Indeterminaciones, Asíntotas y Continuidad",
  navTitle: "Límites y Continuidad",
  navSub: "Indeterminaciones, e y asíntotas",
  subtitle: "Límites laterales, valor absoluto, resolución de todas las indeterminaciones (0/0, ∞/∞, k/0, ∞-∞, 1^∞, infinitésimos), cálculo de asíntotas, tipos de discontinuidad y ajuste de parámetros.",
  playlistKey: "LIMITES",
  unedLink: "Tema 3 íntegro de Fundamentos de Cálculo (71031010). En la UNED se exige comprobar límites laterales antes de afirmar la existencia de límite, estudiar asíntotas con rigor y justificar la continuidad con las 3 condiciones.",
  sections: [
    { id: "t07-lat", label: "Concepto de límite y límites laterales" },
    { id: "t07-indet", label: "Tabla de las 7 indeterminaciones y trucos" },
    { id: "t07-e", label: "Indeterminación 1^∞ (Número e) e infinitésimos" },
    { id: "t07-asint", label: "Asíntotas y tipos de discontinuidad" },
    { id: "t07-ejercicios", label: "Ejercicios resueltos paso a paso" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t07-lat">1. Límites y Límites Laterales</h3>
    <div class="formula-box">
      <div class="box-lbl">Criterio de Existencia del Límite</div>
      <p>$$\exists \lim_{x \to a} f(x) = L \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = L \quad (L \text{ finito o } \pm\infty)$$</p>
      <p><strong>Cuándo calcular límites laterales obligatoriamente:</strong></p>
      <ul>
        <li>En puntos de ruptura de <strong>funciones a trozos</strong>.</li>
        <li>En funciones con <strong>valor absoluto</strong> $|u|$ (primero escríbela a trozos: $|u|=u$ si $u\ge 0$, $-u$ si $u<0$).</li>
        <li>Cuando al sustituir sale <strong>$\dfrac{k}{0}$ ($k\neq 0$)</strong>: el módulo es $\infty$, pero hay que estudiar el signo por la izquierda ($a^-$) y por la derecha ($a^+$) para saber si es $+\infty$ o $-\infty$.</li>
      </ul>
    </div>

    <h3 class="sec-title" id="t07-indet">2. Los 7 Tipos de Indeterminación y Cómo Romper Cada Uno</h3>
    <div class="table-wrap">
      <table class="math-table">
        <thead>
          <tr><th>Indeterminación</th><th>Caso típico</th><th>Método de resolución</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>$\dfrac{k}{0}\;(k\neq 0)$</strong></td>
            <td>$\lim_{x\to 2}\frac{x+1}{x-2}$</td>
            <td><strong>No es indeterminación estricta</strong> (da $\pm\infty$). Haz límites laterales probando valores muy cercanos ($1{,}99$ y $2{,}01$).</td>
          </tr>
          <tr>
            <td><strong>$\dfrac{0}{0}$ (polinomios)</strong></td>
            <td>$\lim_{x\to 3}\frac{x^2-9}{x^2-5x+6}$</td>
            <td><strong>Factoriza</strong> numerador y denominador (Ruffini / identidades) y simplifica el factor $(x-a)$ que causa el $0$.</td>
          </tr>
          <tr>
            <td><strong>$\dfrac{0}{0}$ (con raíces)</strong></td>
            <td>$\lim_{x\to 4}\frac{\sqrt{x}-2}{x-4}$</td>
            <td>Multiplica y divide por el <strong>conjugado</strong> de la expresión con raíz: $(A-B)(A+B) = A^2 - B^2$.</td>
          </tr>
          <tr>
            <td><strong>$\dfrac{\infty}{\infty}$ ($x \to \pm\infty$)</strong></td>
            <td>$\lim_{x\to\infty}\frac{P(x)}{Q(x)}$</td>
            <td>Compara el <strong>grado máximo</strong>: si $\deg P > \deg Q \to \pm\infty$; si $\deg P = \deg Q \to \frac{a_n}{b_m}$; si $\deg P < \deg Q \to 0$.</td>
          </tr>
          <tr>
            <td><strong>$\infty - \infty$</strong></td>
            <td>Resta de fracciones o de raíces</td>
            <td>Si son fracciones: haz <strong>m.c.m.</strong> y reduce a $\frac{\infty}{\infty}$. Si hay raíces: multiplica y divide por el <strong>conjugado</strong>.</td>
          </tr>
          <tr>
            <td><strong>$0 \cdot \infty$</strong></td>
            <td>Producto mixto</td>
            <td>Pasa un factor dividiendo al denominador ($f\cdot g = \frac{f}{1/g}$) para transformarlo en $\frac{0}{0}$ o $\frac{\infty}{\infty}$.</td>
          </tr>
          <tr>
            <td><strong>$1^\infty$</strong></td>
            <td>$\lim [f(x)]^{g(x)}$ con $f\to 1, g\to\infty$</td>
            <td>Fórmula del número $e$: $\;e^{\lim\, [f(x)-1]\cdot g(x)}$. (Para $0^0$ o $\infty^0$, toma $\ln$: $L = e^{\lim g\ln f}$).</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="warn-box">
      <div class="box-lbl">¡PELIGRO EXTREMO cuando $x \to -\infty$ con raíces cuadradas!</div>
      <p>Recuerda que $\sqrt{x^2} = |x|$. Por eso:</p>
      <ul>
        <li>Si $x \to +\infty$, entonces $\sqrt{x^2} = +x$.</li>
        <li>Si $x \to -\infty$, entonces $x < 0$ y $\sqrt{x^2} = \mathbf{-x}$ (o mejor aún, haz el cambio de variable <strong>$x = -t$ con $t \to +\infty$</strong> antes de dividir por el grado mayor y nunca te equivocarás de signo!).</li>
      </ul>
    </div>

    <h3 class="sec-title" id="t07-e">3. Indeterminación $1^\infty$ e Infinitésimos Equivalentes (UNED)</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Fórmula del Número $e$</div>
        <p>Si $\lim_{x\to c} f(x) = 1$ y $\lim_{x\to c} g(x) = \pm\infty$, entonces:</p>
        <p>$$\lim_{x\to c} \big[f(x)\big]^{g(x)} = e^{\,\lim_{x\to c} [f(x) - 1]\cdot g(x)}$$</p>
        <p><strong>Trampa típica:</strong> ¡solo sirve si la base tiende a $1$! Si la base tiende a $2$ o a $0{,}5$, NO es indeterminación: $2^{+\infty}=+\infty$, $(0{,}5)^{+\infty}=0$.</p>
      </div>
      <div class="tip-box">
        <div class="box-lbl">Infinitésimos Equivalentes (cuando $u(x) \to 0$)</div>
        <p>En productos o cocientes (¡NUNCA en sumas/restas!), puedes sustituir:</p>
        <ul>
          <li>$\sin u \sim u \qquad \tan u \sim u \qquad \arcsin u \sim u \qquad \arctan u \sim u$</li>
          <li>$1 - \cos u \sim \dfrac{u^2}{2}$</li>
          <li>$e^u - 1 \sim u \qquad a^u - 1 \sim u\ln a \qquad \ln(1 + u) \sim u$</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t07-asint">4. Asíntotas y Continuidad de Funciones</h3>
    <figure class="diagram-card">
      <img src="assets/diagrams/05_limites_discontinuidades_y_asintotas.svg" alt="Tipos de discontinuidad y asíntotas vertical, horizontal y oblicua">
      <figcaption>Los tres tipos de discontinuidad (evitable, salto finito, salto infinito) y comportamiento asintótico.</figcaption>
    </figure>

    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Cálculo de Asíntotas</div>
        <ul>
          <li><strong>Vertical (A.V.) $x = a$:</strong> busca en puntos fuera del dominio (denominadores $=0$, bordes de logaritmos). Hay A.V. si alguno de los límites laterales en $a$ da $\pm\infty$.</li>
          <li><strong>Horizontal (A.H.) $y = L$:</strong> calcula $\lim_{x\to+\infty} f(x)$ y $\lim_{x\to-\infty} f(x)$. Si da un número finito $L$, hay A.H. $y=L$ en ese lado.</li>
          <li><strong>Oblicua (A.O.) $y = mx + n$:</strong> solo puede existir en $+\infty$ (o $-\infty$) si <strong>NO hay A.H.</strong> en ese lado:
            $$m = \lim_{x\to\pm\infty}\frac{f(x)}{x}\;(m\neq 0,\text{ finito}), \qquad n = \lim_{x\to\pm\infty}\big[f(x) - mx\big]$$</li>
        </ul>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Continuidad en $x = a$ (las 3 condiciones)</div>
        <ol>
          <li>Existe $f(a)$ (está en el dominio).</li>
          <li>Existe $\lim_{x\to a} f(x) = L$ finito (es decir, $L^- = L^+ = L$).</li>
          <li>Coinciden: $\lim_{x\to a} f(x) = f(a)$.</li>
        </ol>
        <p style="margin-top:6px"><strong>Clasificación si falla:</strong></p>
        <ul>
          <li><strong>Evitable:</strong> $\exists L$ finito, pero $\nexists f(a)$ o $L \neq f(a)$.</li>
          <li><strong>Salto finito:</strong> $L^- \neq L^+$ y ambos son finitos.</li>
          <li><strong>Salto infinito (esencial):</strong> al menos un límite lateral vale $\pm\infty$.</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t07-ejercicios">5. Ejercicios Resueltos Paso a Paso</h3>
    <div class="ex-toolbar">
      <span><strong>Estrategia:</strong> identifica primero qué indeterminación sale al sustituir antes de operar.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-ex-all="show">Mostrar todas</button>
        <button type="button" class="btn" data-ex-all="hide">Ocultar todas</button>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 1 · Indeterminación $0/0$ con raíces</span>
          <div class="ex-stmt">Calcula: $$\lim_{x\to 3} \frac{\sqrt{x + 1} - 2}{x - 3}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Al sustituir $x=3$: $\frac{\sqrt{4}-2}{3-3} = \frac{0}{0}$. Multiplicamos arriba y abajo por el conjugado $(\sqrt{x+1}+2)$:
            $$\lim_{x\to 3}\frac{(\sqrt{x+1}-2)(\sqrt{x+1}+2)}{(x-3)(\sqrt{x+1}+2)} = \lim_{x\to 3}\frac{(x+1) - 4}{(x-3)(\sqrt{x+1}+2)}$$</li>
          <li>Simplificamos el factor $(x-3)$:
            $$\lim_{x\to 3}\frac{1}{\sqrt{x+1}+2} = \frac{1}{\sqrt{4}+2} = \frac{1}{4}$$</li>
        </ol>
        <div class="final-ans">$\dfrac{1}{4}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 2 · Indeterminación $\infty - \infty$ con raíces</span>
          <div class="ex-stmt">Calcula: $$\lim_{x\to +\infty} \left(\sqrt{x^2 + 4x} - x\right)$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Al sustituir sale $\infty - \infty$ con grados iguales ($x$ y $\sqrt{x^2}$). Multiplicamos y dividimos por el conjugado $(\sqrt{x^2+4x}+x)$:
            $$\lim_{x\to +\infty}\frac{(x^2 + 4x) - x^2}{\sqrt{x^2+4x} + x} = \lim_{x\to +\infty}\frac{4x}{\sqrt{x^2+4x}+x}$$</li>
          <li>Ahora es $\frac{\infty}{\infty}$ de grado $1$: dividimos todo por $x$ (dentro de $\sqrt{\cdot}$ entra como $x^2$ pues $x>0$):
            $$\lim_{x\to +\infty}\frac{4}{\sqrt{1 + 4/x} + 1} = \frac{4}{\sqrt{1+0} + 1} = \frac{4}{2} = 2$$</li>
        </ol>
        <div class="final-ans">$2$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 3 · Trampa de $x \to -\infty$ con raíz</span>
          <div class="ex-stmt">Calcula: $$\lim_{x\to -\infty} \frac{\sqrt{4x^2 + 3}}{x - 1}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Hacemos el cambio $x = -t$ con $t \to +\infty$ para evitar cualquier error de signo:
            $$\lim_{t\to +\infty}\frac{\sqrt{4(-t)^2 + 3}}{-t - 1} = \lim_{t\to +\infty}\frac{\sqrt{4t^2 + 3}}{-t - 1}$$</li>
          <li>Dividimos por el grado dominante $t > 0$:
            $$\lim_{t\to +\infty}\frac{\sqrt{4 + 3/t^2}}{-1 - 1/t} = \frac{\sqrt{4}}{-1} = -2$$</li>
        </ol>
        <div class="final-ans">$-2$ &nbsp;(si hubiera sido $x\to+\infty$ daría $+2$)</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 4 · Indeterminación $1^\infty$ (Número $e$)</span>
          <div class="ex-stmt">Calcula: $$\lim_{x\to +\infty}\left(\frac{x + 5}{x + 2}\right)^{3x - 1}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>La base tiende a $1$ ($\frac{\infty}{\infty}$ con igual grado) y el exponente a $+\infty$: indeterminación $1^\infty$.</li>
          <li>Aplicamos la fórmula $e^{\lim [f(x)-1]\cdot g(x)}$:
            $$f(x) - 1 = \frac{x + 5}{x + 2} - 1 = \frac{x + 5 - (x + 2)}{x + 2} = \frac{3}{x + 2}$$</li>
          <li>Multiplicamos por $g(x) = 3x - 1$ y calculamos el límite del exponente:
            $$\lim_{x\to +\infty}\frac{3(3x - 1)}{x + 2} = \lim_{x\to +\infty}\frac{9x - 3}{x + 2} = 9$$</li>
        </ol>
        <div class="final-ans">$e^9$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 5 · Asíntotas de función racional</span>
          <div class="ex-stmt">Halla todas las asíntotas de: $$f(x) = \frac{x^2 + 1}{x - 1}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>Asíntota Vertical:</strong> $x - 1 = 0 \implies x = 1$. Como $\lim_{x\to 1^-} f(x) = -\infty$ y $\lim_{x\to 1^+} f(x) = +\infty$, hay <strong>A.V. en $x = 1$</strong>.</li>
          <li><strong>Asíntota Horizontal:</strong> $\lim_{x\to\pm\infty}\frac{x^2+1}{x-1} = \pm\infty \implies$ NO tiene A.H.</li>
          <li><strong>Asíntota Oblicua ($y = mx + n$):</strong>
            $$m = \lim_{x\to\pm\infty}\frac{x^2+1}{x(x-1)} = 1$$
            $$n = \lim_{x\to\pm\infty}\left(\frac{x^2+1}{x-1} - x\right) = \lim_{x\to\pm\infty}\frac{x^2+1 - x^2 + x}{x-1} = \lim_{x\to\pm\infty}\frac{x+1}{x-1} = 1$$</li>
        </ol>
        <div class="final-ans">A.V.: $x = 1$ &nbsp;|&nbsp; Sin A.H. &nbsp;|&nbsp; A.O.: $y = x + 1$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 6 · Continuidad con dos parámetros $m$ y $n$</span>
          <div class="ex-stmt">Calcula $m$ y $n$ para que $f(x)$ sea continua en todo $\mathbb{R}$: $$f(x) = \begin{cases} x^2 + m & \text{si } x \le 1 \\ nx + 3 & \text{si } 1 < x \le 3 \\ 2x - m & \text{si } x > 3 \end{cases}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Cada trozo es un polinomio (continuo en su interior). Solo hay que garantizar la continuidad en las fronteras $x = 1$ y $x = 3$.</li>
          <li><strong>En $x = 1$:</strong> $f(1) = 1 + m$, $\lim_{x\to 1^-} = 1 + m$, $\lim_{x\to 1^+} = n + 3$. Igualamos: $1 + m = n + 3 \implies m - n = 2$.</li>
          <li><strong>En $x = 3$:</strong> $f(3) = 3n + 3$, $\lim_{x\to 3^-} = 3n + 3$, $\lim_{x\to 3^+} = 6 - m$. Igualamos: $3n + 3 = 6 - m \implies m + 3n = 3$.</li>
          <li>Resolvemos el sistema $\begin{cases} m - n = 2 \\ m + 3n = 3 \end{cases}$: restando la 1.ª a la 2.ª: $4n = 1 \implies n = \frac{1}{4}$, y $m = 2 + \frac{1}{4} = \frac{9}{4}$.</li>
        </ol>
        <div class="final-ans">$m = \dfrac{9}{4}, \qquad n = \dfrac{1}{4}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 7 · Límites con valor absoluto</span>
          <div class="ex-stmt">Estudia si existe $\lim_{x\to 2} \dfrac{|x - 2|}{x^2 - 4}$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Escribimos $|x-2|$ por tramos: vale $-(x-2)$ si $x < 2$ y $+(x-2)$ si $x \ge 2$. Además $x^2-4 = (x-2)(x+2)$.</li>
          <li><strong>Por la izquierda ($x \to 2^-$):</strong> $\lim_{x\to 2^-}\dfrac{-(x-2)}{(x-2)(x+2)} = \lim_{x\to 2^-}\dfrac{-1}{x+2} = -\dfrac{1}{4}$.</li>
          <li><strong>Por la derecha ($x \to 2^+$):</strong> $\lim_{x\to 2^+}\dfrac{+(x-2)}{(x-2)(x+2)} = \lim_{x\to 2^+}\dfrac{1}{x+2} = +\dfrac{1}{4}$.</li>
          <li>Como $-\frac{1}{4} \neq +\frac{1}{4}$, los límites laterales no coinciden.</li>
        </ol>
        <div class="final-ans">No existe el límite en $x = 2$ (discontinuidad de salto finito)</div>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`¿Cuánto vale $\lim_{x\to +\infty}\left(1 + \dfrac{2}{x}\right)^{5x}$?`,
      options: [String.raw`$1$`, String.raw`$e^2$`, String.raw`$e^7$`, String.raw`$e^{10}$`],
      answer: 3,
      explanation: String.raw`Indeterminación $1^\infty$: aplicamos $e^{\lim (f-1)g} = e^{\lim \frac{2}{x}\cdot 5x} = e^{10}$.`
    },
    {
      question: String.raw`Si una función racional tiene asíntota horizontal $y = 3$ cuando $x \to +\infty$, ¿puede tener asíntota oblicua en $+\infty$?`,
      options: [
        String.raw`Sí, siempre tiene ambas.`,
        String.raw`No: en un mismo extremo ($+\infty$ o $-\infty$) la A.H. y la A.O. son mutuamente excluyentes.`,
        String.raw`Solo si $n = 0$.`,
        String.raw`Depende de las asíntotas verticales.`
      ],
      answer: 1,
      explanation: String.raw`Si $\lim_{x\to+\infty} f(x) = L$ finito, entonces $m = \lim \frac{f(x)}{x} = 0$, luego la recta $y = 0x + L$ es precisamente horizontal, nunca oblicua.`
    }
  ]
});
