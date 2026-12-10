window.CURSO_TOPICS.push({
  id: "tema-08",
  shortNum: "08",
  badge: "Tema 8 · Cálculo Diferencial",
  title: "Derivadas, Optimización y Representación de Funciones",
  navTitle: "Derivadas y Optimización",
  navSub: "Reglas, L'Hôpital, extremos y curvas",
  subtitle: "Definición geométrica, tabla maestra de derivadas con Regla de la Cadena, derivación logarítmica, derivabilidad, tangente/normal, L'Hôpital, monotonía, curvatura, optimización y estudio completo.",
  playlistKey: "DERIVADAS",
  unedLink: "Temas 4 y 5 de Fundamentos de Cálculo (71031010) y corazón matemático de la IA: el descenso del gradiente actualiza los pesos de una red neuronal en dirección contraria a la derivada ($w \\leftarrow w - \\eta\\nabla L$).",
  sections: [
    { id: "t08-def", label: "Definición, reglas y tabla completa" },
    { id: "t08-deriv", label: "Derivabilidad, tangente, normal y L'Hôpital" },
    { id: "t08-estudio", label: "Monotonía, curvatura y optimización" },
    { id: "t08-ejercicios", label: "Ejercicios resueltos paso a paso" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t08-def">1. Definición de Derivada, Reglas Operativas y Tabla Maestra</h3>
    <div class="formula-box">
      <div class="box-lbl">Definición Formal y Significado Geométrico</div>
      <p>$$f'(x_0) = \lim_{h \to 0}\frac{f(x_0 + h) - f(x_0)}{h} = \lim_{x \to x_0}\frac{f(x) - f(x_0)}{x - x_0}$$</p>
      <p>$f'(x_0)$ es la <strong>pendiente de la recta tangente</strong> a la curva $y=f(x)$ en $(x_0, f(x_0))$ y mide la <strong>tasa de variación instantánea</strong> de $f$.</p>
    </div>

    <div class="grid-2">
      <div class="card">
        <h4>Reglas de derivación</h4>
        <ul>
          <li><strong>Linealidad:</strong> $(af \pm bg)' = af' \pm bg'$.</li>
          <li><strong>Producto:</strong> $(f\cdot g)' = f'\cdot g + f\cdot g'$.</li>
          <li><strong>Cociente:</strong> $\left(\dfrac{f}{g}\right)' = \dfrac{f'\cdot g - f\cdot g'}{g^2}$.</li>
          <li><strong>Regla de la Cadena:</strong> $\big[f(g(x))\big]' = f'\big(g(x)\big)\cdot g'(x)$.</li>
          <li><strong>Derivación logarítmica ($f(x)^{g(x)}$):</strong> toma $\ln$ en $y=f^g \implies \ln y = g\ln f$, deriva respecto a $x$: $\dfrac{y'}{y} = g'\ln f + g\dfrac{f'}{f}$, y despeja $y'$.</li>
        </ul>
      </div>
      <div class="table-wrap">
        <table class="math-table">
          <thead>
            <tr><th>Función $y$</th><th>Derivada $y'$ (con cadena $u=u(x)$)</th></tr>
          </thead>
          <tbody>
            <tr><td>$k$ (constante) &nbsp;/&nbsp; $x$</td><td>$0$ &nbsp;/&nbsp; $1$</td></tr>
            <tr><td>$u^n$</td><td>$n\,u^{n-1}\cdot u'$</td></tr>
            <tr><td>$\sqrt{u}$ &nbsp;/&nbsp; $\sqrt[n]{u}$</td><td>$\dfrac{u'}{2\sqrt{u}}$ &nbsp;/&nbsp; $\dfrac{u'}{n\sqrt[n]{u^{n-1}}}$</td></tr>
            <tr><td>$e^u$ &nbsp;/&nbsp; $a^u$</td><td>$e^u \cdot u'$ &nbsp;/&nbsp; $a^u \ln a \cdot u'$</td></tr>
            <tr><td>$\ln u$ &nbsp;/&nbsp; $\log_a u$</td><td>$\dfrac{u'}{u}$ &nbsp;/&nbsp; $\dfrac{u'}{u\ln a}$</td></tr>
            <tr><td>$\sin u$ &nbsp;/&nbsp; $\cos u$</td><td>$\cos u \cdot u'$ &nbsp;/&nbsp; $-\sin u \cdot u'$</td></tr>
            <tr><td>$\tan u$</td><td>$\dfrac{u'}{\cos^2 u} = (1+\tan^2 u)u'$</td></tr>
            <tr><td>$\arcsin u$ &nbsp;/&nbsp; $\arccos u$</td><td>$\dfrac{u'}{\sqrt{1-u^2}}$ &nbsp;/&nbsp; $\dfrac{-u'}{\sqrt{1-u^2}}$</td></tr>
            <tr><td>$\arctan u$</td><td>$\dfrac{u'}{1 + u^2}$</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="tip-box">
      <div class="box-lbl">Trucos de simplificación</div>
      <p>1) Antes de derivar una raíz como $\sqrt[3]{x^5}$ o $\frac{1}{x^4}$, escríbela como potencia ($x^{5/3}$ o $x^{-4}$).<br>
      2) Antes de derivar $\ln\left(\sqrt{\frac{x+1}{x-1}}\right)$, usa propiedades de logaritmos: $\frac{1}{2}[\ln(x+1)-\ln(x-1)]$. ¡Derivarás en 5 segundos!</p>
    </div>

    <h3 class="sec-title" id="t08-deriv">2. Derivabilidad, Tangente, Normal y L'Hôpital</h3>
    <figure class="diagram-card">
      <img src="assets/diagrams/06_derivadas_tangente_y_curvatura.svg" alt="Recta tangente y normal, monotonía, extremos relativos y puntos de inflexión">
      <figcaption>Izquierda: recta tangente y recta normal perpendicular. Derecha: relación entre $f'$, $f''$ y la forma geométrica de la curva.</figcaption>
    </figure>

    <div class="grid-3">
      <div class="formula-box">
        <div class="box-lbl">Recta Tangente y Normal en $x_0$</div>
        <ul>
          <li><strong>Tangente:</strong> $y - f(x_0) = f'(x_0)(x - x_0)$</li>
          <li><strong>Normal (perpendicular):</strong> $y - f(x_0) = -\dfrac{1}{f'(x_0)}(x - x_0)$ (si $f'(x_0)\neq 0$).</li>
          <li>Tangente horizontal: $f'(x_0) = 0$.</li>
          <li>Tangente paralela a $y=mx+n$: $f'(x_0) = m$.</li>
        </ul>
      </div>
      <div class="warn-box">
        <div class="box-lbl">Derivabilidad $\implies$ Continuidad</div>
        <p>Si $f$ es derivable en $a$, entonces es <strong>continua</strong> en $a$. El recíproco es FALSO (ej. $f(x)=|x|$ es continua en $0$, pero $f'(0^-)=-1 \neq +1 = f'(0^+)$, punto anguloso).</p>
        <p><strong>En trozos con parámetros:</strong> exige 1) Continuidad ($L^-=L^+=f(a)$) y 2) $f'(a^-)=f'(a^+)$.</p>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Regla de L'Hôpital</div>
        <p>Solo si $\lim\frac{f}{g}$ da <strong>$\dfrac{0}{0}$ ó $\dfrac{\infty}{\infty}$</strong> (y derivadas existen cerca de $a$):</p>
        <p>$$\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}$$</p>
        <p style="font-size:.84rem">¡Derivas numerador y denominador <strong>por separado</strong>, NO como un cociente!</p>
      </div>
    </div>

    <h3 class="sec-title" id="t08-estudio">3. Monotonía, Curvatura, Estudio Completo y Optimización</h3>
    <div class="grid-2">
      <div class="card">
        <h4>Monotonía, Extremos y Curvatura</h4>
        <ul>
          <li><strong>Crecimiento ($f'$):</strong> si $f'(x) > 0 \implies f$ crece ($\nearrow$); si $f'(x) < 0 \implies f$ decrece ($\searrow$).</li>
          <li><strong>Extremos relativos:</strong> candidatos donde $f'(x)=0$ (o $\nexists f'$). Usa tabla de signos de $f'$ o criterio de $f''$:
            <br>$f'(x_0)=0$ y $f''(x_0) > 0 \implies$ <strong>Mínimo relativo</strong> ($\cup$).
            <br>$f'(x_0)=0$ y $f''(x_0) < 0 \implies$ <strong>Máximo relativo</strong> ($\cap$).</li>
          <li><strong>Extremos absolutos en $[a,b]$:</strong> evalúa $f$ en los puntos críticos interiores <strong>y en los extremos $a$ y $b$</strong>; el mayor es el máximo absoluto y el menor el mínimo absoluto.</li>
          <li><strong>Curvatura ($f''$):</strong> $f''>0$ cóncava hacia arriba ($\cup$ / convexa según convenio UNED); $f''<0$ cóncava hacia abajo ($\cap$). Si $f''(x_0)=0$ y cambia el signo de $f'' \implies$ <strong>Punto de Inflexión</strong>.</li>
        </ul>
      </div>
      <div class="tip-box">
        <div class="box-lbl">Receta de Oro para Optimización (5 pasos)</div>
        <ol>
          <li>Haz un dibujo y nombra las variables ($x, y$).</li>
          <li>Escribe la <strong>función a optimizar</strong> (área, volumen, coste, distancia) y la <strong>ecuación ligadura</strong> (perímetro, volumen fijo, Pitágoras).</li>
          <li>Despeja una variable de la ligadura y sustitúyela para tener $F(x)$ de <strong>una sola variable</strong>.</li>
          <li>Deriva $F'(x)=0$, halla puntos críticos válidos ($x > 0$ dentro del dominio geométrico) y <strong>justifica con $F''$ o signos</strong> que es máximo/mínimo.</li>
          <li>Responde exactamente a todas las magnitudes pedidas (con unidades).</li>
        </ol>
      </div>
    </div>

    <h3 class="sec-title" id="t08-ejercicios">4. Ejercicios Resueltos Paso a Paso</h3>
    <div class="ex-toolbar">
      <span><strong>Entrena derivada y simplificación:</strong> factoriza siempre el numerador de $f'(x)$ antes de buscar sus ceros.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-ex-all="show">Mostrar todas</button>
        <button type="button" class="btn" data-ex-all="hide">Ocultar todas</button>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 1 · Regla de la Cadena + simplificación</span>
          <div class="ex-stmt">Deriva y simplifica: &nbsp;a) $f(x) = \ln\left(\dfrac{x^2 + 1}{x - 1}\right)$ &nbsp;&nbsp;b) $g(x) = x^2 e^{-3x}$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>a)</strong> Usando propiedades primero: $f(x) = \ln(x^2 + 1) - \ln(x - 1)$ (para $x > 1$). Derivamos cada término:
            $$f'(x) = \frac{2x}{x^2 + 1} - \frac{1}{x - 1} = \frac{2x(x-1) - (x^2+1)}{(x^2+1)(x-1)} = \frac{x^2 - 2x - 1}{(x^2+1)(x-1)}$$</li>
          <li><strong>b)</strong> Regla del producto y cadena para $e^{-3x}$ (su derivada es $-3e^{-3x}$):
            $$g'(x) = 2x\cdot e^{-3x} + x^2\cdot(-3e^{-3x}) = x e^{-3x}(2 - 3x)$$</li>
        </ol>
        <div class="final-ans">a) $\dfrac{x^2-2x-1}{(x^2+1)(x-1)}$ &nbsp;|&nbsp; b) $x(2-3x)e^{-3x}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 2 · Derivación logarítmica ($f(x)^{g(x)}$)</span>
          <div class="ex-stmt">Calcula $y'$ si $y = x^{\sin x}$ ($x > 0$).</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Tomamos neperianos en ambos lados: $\ln y = \sin x \cdot \ln x$.</li>
          <li>Derivamos respecto a $x$ (izquierda cadena $\frac{y'}{y}$; derecha producto):
            $$\frac{y'}{y} = \cos x \cdot \ln x + \sin x \cdot \frac{1}{x}$$</li>
          <li>Multiplicamos por $y = x^{\sin x}$:</li>
        </ol>
        <div class="final-ans">$y' = x^{\sin x}\left(\cos x\ln x + \dfrac{\sin x}{x}\right)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 3 · Derivabilidad con parámetros</span>
          <div class="ex-stmt">Halla $a$ y $b$ para que sea derivable en $x = 1$: $$f(x) = \begin{cases} x^2 + ax + 2 & \text{si } x \le 1 \\ bx + 3 & \text{si } x > 1 \end{cases}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>1) Exigimos continuidad en $x = 1$:</strong> $f(1) = 1 + a + 2 = a + 3$, $\lim_{x\to 1^+} = b + 3$. Igualamos: $a + 3 = b + 3 \implies a = b$.</li>
          <li><strong>2) Exigimos derivadas laterales iguales en $x = 1$:</strong>
            $$f'(x) = \begin{cases} 2x + a & x < 1 \\ b & x > 1 \end{cases}$$
            En $x=1$: $f'(1^-) = 2(1) + a = 2 + a$ y $f'(1^+) = b$. Igualamos: $2 + a = b$.</li>
          <li>¡Espera! Tenemos $a = b$ y $2 + a = b \implies 2 + a = a \implies 2 = 0$, ¡imposible! (¡Qué gran lección: si $b$ no ajusta ambas ecuaciones a la vez, la función NO puede ser derivable para ningún valor de $a, b$! Si el segundo trozo fuera $bx^2 + 3$, tendríamos $1+a+2 = b+3 \implies a=b$ y $2+a=2b \implies b=2, a=2$).</li>
        </ol>
        <div class="final-ans">No existen $a, b \in \mathbb{R}$ (sistema incompatible $2=0$: ¡en la UNED pueden poner casos sin solución!).</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 4 · Recta tangente paralela a otra recta</span>
          <div class="ex-stmt">Halla la ecuación de la recta tangente a $f(x) = x^3 - 3x + 1$ que sea paralela a la recta $9x - y + 4 = 0$ (con abscisa $x_0 > 0$).</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Despejamos la recta dada: $y = 9x + 4 \implies$ su pendiente es $m = 9$.</li>
          <li>La tangente paralela debe tener pendiente $f'(x_0) = 9$. Derivamos: $f'(x) = 3x^2 - 3$.</li>
          <li>Resolvemos $3x_0^2 - 3 = 9 \implies 3x_0^2 = 12 \implies x_0^2 = 4 \implies x_0 = 2$ (descartamos $-2$ por $x_0 > 0$).</li>
          <li>Calculamos $f(2) = 8 - 6 + 1 = 3$. Recta tangente en $(2, 3)$ con $m = 9$: $y - 3 = 9(x - 2)$.</li>
        </ol>
        <div class="final-ans">$y = 9x - 15$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 5 · Regla de L'Hôpital</span>
          <div class="ex-stmt">Calcula: $$\lim_{x\to 0}\frac{e^x - 1 - x}{x^2}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Sustituimos $x = 0$: $\frac{1 - 1 - 0}{0} = \frac{0}{0}$. Aplicamos L'Hôpital (1.ª vez):
            $$\lim_{x\to 0}\frac{e^x - 1}{2x} = \frac{0}{0}$$</li>
          <li>Sigue siendo $\frac{0}{0}$. Aplicamos L'Hôpital (2.ª vez):
            $$\lim_{x\to 0}\frac{e^x}{2} = \frac{e^0}{2} = \frac{1}{2}$$</li>
        </ol>
        <div class="final-ans">$\dfrac{1}{2}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 6 · Monotonía, extremos y punto de inflexión</span>
          <div class="ex-stmt">Halla los intervalos de crecimiento/decrecimiento, extremos relativos y puntos de inflexión de $f(x) = x^3 - 3x^2 - 9x + 5$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>$f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x - 3)(x + 1)$. Raíces: $x = -1$ y $x = 3$.</li>
          <li>Signo de $f'$: positivo en $(-\infty, -1)$, negativo en $(-1, 3)$, positivo en $(3, +\infty)$.
            <ul>
              <li>Crece en $(-\infty, -1) \cup (3, +\infty)$; decrece en $(-1, 3)$.</li>
              <li><strong>Máximo relativo</strong> en $(-1, f(-1)) = (-1, 10)$.</li>
              <li><strong>Mínimo relativo</strong> en $(3, f(3)) = (3, -22)$.</li>
            </ul>
          </li>
          <li>Segunda derivada: $f''(x) = 6x - 6 = 0 \implies x = 1$. Cambia de $-$ (cóncava $\cap$ en $(-\infty,1)$) a $+$ (convexa $\cup$ en $(1,+\infty)$). Punto de inflexión en $(1, f(1)) = (1, -6)$.</li>
        </ol>
        <div class="final-ans">Máx $(-1, 10)$, Mín $(3, -22)$, P. Inflexión $(1, -6)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 7 · Extremos absolutos en intervalo cerrado $[a,b]$</span>
          <div class="ex-stmt">Halla el máximo y mínimo absolutos de $f(x) = x^3 - 3x$ en $[-2, 3]$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>$f'(x) = 3x^2 - 3 = 0 \implies x = -1,\; x = 1$ (ambos dentro de $(-2, 3)$).</li>
          <li>Evaluamos $f$ en críticos <strong>y en los bordes $-2$ y $3$</strong>:
            $$f(-2) = -8 + 6 = -2,\quad f(-1) = 2,\quad f(1) = -2,\quad f(3) = 27 - 9 = 18$$</li>
        </ol>
        <div class="final-ans">Máximo absoluto $= 18$ (en $x=3$); Mínimo absoluto $= -2$ (en $x=-2$ y $x=1$)</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 8 · Optimización clásica de examen</span>
          <div class="ex-stmt">Se quiere construir una caja rectangular abierta por arriba de base cuadrada y volumen $32\text{ m}^3$. Halla las dimensiones que minimizan la cantidad de material (área total).</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Sea $x > 0$ el lado de la base cuadrada y $h > 0$ la altura. Ligadura (volumen): $x^2 h = 32 \implies h = \dfrac{32}{x^2}$.</li>
          <li>Área a minimizar (base + 4 caras laterales):
            $$A(x) = x^2 + 4xh = x^2 + 4x\left(\frac{32}{x^2}\right) = x^2 + \frac{128}{x}$$</li>
          <li>Derivamos e igualamos a $0$:
            $$A'(x) = 2x - \frac{128}{x^2} = 0 \implies 2x^3 = 128 \implies x^3 = 64 \implies x = 4\text{ m}$$</li>
          <li>Justificamos que es mínimo con $A''(x) = 2 + \frac{256}{x^3} \implies A''(4) > 0$.</li>
          <li>Altura correspondiente: $h = \frac{32}{4^2} = 2\text{ m}$.</li>
        </ol>
        <div class="final-ans">Base $4\text{ m} \times 4\text{ m}$ y altura $2\text{ m}$ (Área mínima $= 48\text{ m}^2$)</div>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`¿Cuál es la derivada de $f(x) = \ln(\sin x)$?`,
      options: [
        String.raw`$\dfrac{1}{\sin x}$`,
        String.raw`$\cos x$`,
        String.raw`$\cot x = \dfrac{\cos x}{\sin x}$`,
        String.raw`$-\tan x$`
      ],
      answer: 2,
      explanation: String.raw`Por Regla de la Cadena: $(\ln u)' = \dfrac{u'}{u} = \dfrac{\cos x}{\sin x} = \cot x$.`
    },
    {
      question: String.raw`Si $f'(2) = 0$ y $f''(2) = -5$, ¿qué tiene $f$ en $x = 2$?`,
      options: [
        String.raw`Un mínimo relativo`,
        String.raw`Un máximo relativo`,
        String.raw`Un punto de inflexión`,
        String.raw`Una asíntota vertical`
      ],
      answer: 1,
      explanation: String.raw`Pendiente nula ($f'(2)=0$) y concavidad hacia abajo ($f''(2)<0, \cap$) garantizan un máximo relativo.`
    }
  ]
});
