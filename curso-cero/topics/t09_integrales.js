window.CURSO_TOPICS.push({
  id: "tema-09",
  shortNum: "09",
  badge: "Tema 9 · Cálculo Integral",
  title: "Integrales Indefinidas, Métodos de Integración y Áreas",
  navTitle: "Integrales y Áreas",
  navSub: "Inmediatas, partes, racionales, Barrow",
  subtitle: "Primitivas e integrales cuasi-inmediatas, cambio de variable, integración por partes (ALPES + cíclicas), integrales racionales (reales, múltiples y complejas), Regla de Barrow y cálculo de áreas.",
  playlistKey: "INTEGRALES",
  unedLink: "Temas 6 y 7 de Fundamentos de Cálculo (71031010). En Estadística e IA las integrales definen funciones de densidad de probabilidad, valores esperados y la normalización de distribuciones continuas.",
  sections: [
    { id: "t09-inm", label: "Primitiva y tabla de integrales inmediatas" },
    { id: "t09-met", label: "Cambio de variable y partes (ALPES)" },
    { id: "t09-rac", label: "Integrales racionales (3 casos)" },
    { id: "t09-areas", label: "Regla de Barrow, TFC y áreas" },
    { id: "t09-ejercicios", label: "Ejercicios resueltos paso a paso" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t09-inm">1. Primitiva, Integral Indefinida y Tabla Cuasi-Inmediata</h3>
    <p class="prose-only">Integrar es la operación inversa de derivar: $F(x)$ es una <strong>primitiva</strong> de $f(x)$ si $F'(x) = f(x)$. Todas las primitivas difieren en una constante: $\int f(x)\,dx = F(x) + C$ (<strong>¡no olvides jamás $+C$ en indefinidas!</strong>).</p>

    <div class="table-wrap">
      <table class="math-table">
        <thead>
          <tr><th>Integral cuasi-inmediata (con $u = u(x)$)</th><th>Resultado ($+ C$)</th></tr>
        </thead>
        <tbody>
          <tr><td>$\int u^n \cdot u'\,dx \quad (n \neq -1)$</td><td>$\dfrac{u^{n+1}}{n+1} + C$</td></tr>
          <tr><td>$\int \dfrac{u'}{u}\,dx$</td><td>$\ln|u| + C$ &nbsp;(¡valor absoluto!)</td></tr>
          <tr><td>$\int u'\cdot e^u\,dx$ &nbsp;/&nbsp; $\int u'\cdot a^u\,dx$</td><td>$e^u + C$ &nbsp;/&nbsp; $\dfrac{a^u}{\ln a} + C$</td></tr>
          <tr><td>$\int u'\sin u\,dx$ &nbsp;/&nbsp; $\int u'\cos u\,dx$</td><td>$-\cos u + C$ &nbsp;/&nbsp; $\sin u + C$</td></tr>
          <tr><td>$\int \dfrac{u'}{\cos^2 u}\,dx = \int u'(1+\tan^2 u)\,dx$</td><td>$\tan u + C$</td></tr>
          <tr><td>$\int \dfrac{u'}{1 + u^2}\,dx$ &nbsp;/&nbsp; $\int \dfrac{u'}{a^2 + u^2}\,dx$</td><td>$\arctan u + C$ &nbsp;/&nbsp; $\dfrac{1}{a}\arctan\left(\dfrac{u}{a}\right) + C$</td></tr>
          <tr><td>$\int \dfrac{u'}{\sqrt{1 - u^2}}\,dx$ &nbsp;/&nbsp; $\int \dfrac{u'}{\sqrt{a^2 - u^2}}\,dx$</td><td>$\arcsin u + C$ &nbsp;/&nbsp; $\arcsin\left(\dfrac{u}{a}\right) + C$</td></tr>
        </tbody>
      </table>
    </div>

    <div class="tip-box">
      <div class="box-lbl">Truco maestro: ajustar constantes en $u'$</div>
      <p>Solo puedes «fabricar» <strong>constantes multiplicando dentro y dividiendo fuera</strong> de la integral (¡NUNCA metas ni saques la variable $x$!). Ejemplo: en $\int e^{5x}\,dx$, te falta un $5$: pones $\frac{1}{5}\int 5 e^{5x}\,dx = \frac{1}{5}e^{5x} + C$.</p>
    </div>

    <h3 class="sec-title" id="t09-met">2. Cambio de Variable e Integración por Partes</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Cambio de variable (sustitución)</div>
        <ol>
          <li>Elige $t = g(x)$ (útil cuando ves una raíz $\sqrt{ax+b}=t$, un exponente $e^x=t$, o $\ln x = t$).</li>
          <li>Calcula el diferencial: $dt = g'(x)\,dx$ (o despeja $x$ y calcula $dx$).</li>
          <li><strong>Sustituye TODO</strong> (no mezcles $x$ y $t$), integra en $t$ y <strong>deshaz el cambio</strong> al final (o cambia los límites de integración si es definida).</li>
        </ol>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Integración por Partes + Regla ALPES</div>
        <p>$$\int u\,dv = u\cdot v - \int v\,du$$</p>
        <p>El orden de prioridad para elegir <strong>$u$</strong> (lo que derivas) es <strong>ALPES</strong>:</p>
        <ul>
          <li><strong>A</strong>rcos ($\arcsin, \arctan$), <strong>L</strong>ogaritmos ($\ln x$), <strong>P</strong>olinomios ($x^n$), <strong>E</strong>xponenciales ($e^x$), <strong>S</strong>enos/Cosenos ($\sin x, \cos x$).</li>
        </ul>
        <p style="font-size:.85rem"><em>Truco:</em> en integrales como $\int e^x \sin x\,dx$, aplica partes <strong>dos veces</strong> hasta recuperar la integral original $I$, y despéjala algebraicamente (<strong>integral cíclica</strong>).</p>
      </div>
    </div>

    <h3 class="sec-title" id="t09-rac">3. Integrales Racionales $\displaystyle\int \dfrac{P(x)}{Q(x)}\,dx$</h3>
    <div class="card">
      <ol>
        <li><strong>Paso 0 obligatorio:</strong> Si $\deg(P) \ge \deg(Q)$, <strong>divide los polinomios</strong> primero: $\dfrac{P(x)}{Q(x)} = C(x) + \dfrac{R(x)}{Q(x)}$.</li>
        <li><strong>Paso 1:</strong> Factoriza $Q(x)$ y descompón $\dfrac{R(x)}{Q(x)}$ en fracciones simples (ver Tema 1):
          <ul>
            <li><strong>Raíces reales simples</strong> $(x-r)$: $\int \frac{A}{x-r}\,dx = A\ln|x-r|$.</li>
            <li><strong>Raíces reales múltiples</strong> $(x-r)^k$ ($k\ge 2$): $\int \frac{B}{(x-r)^k}\,dx = B\frac{(x-r)^{-k+1}}{-k+1}$ (¡es potencia, NO logaritmo!).</li>
            <li><strong>Raíces complejas conjugadas</strong> ($ax^2+bx+c$ irreducible): ajusta la derivada del denominador arriba ($\ln$) y completa cuadrados abajo para el resto ($\arctan$).</li>
          </ul>
        </li>
      </ol>
    </div>

    <h3 class="sec-title" id="t09-areas">4. Integral Definida, Regla de Barrow y Cálculo de Áreas</h3>
    <figure class="diagram-card">
      <img src="assets/diagrams/07_integrales_areas.svg" alt="Cálculo de áreas con eje OX partiendo en raíces y área entre dos curvas">
      <figcaption>Izquierda: cuando $f$ cambia de signo, hay que partir la integral en los puntos de corte $c$. Derecha: área entre $f_{\text{sup}}$ y $f_{\text{inf}}$.</figcaption>
    </figure>

    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Regla de Barrow y TFC</div>
        <p>$$\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$$</p>
        <p><strong>Teorema Fundamental del Cálculo (UNED):</strong> si $F(x) = \int_a^x f(t)\,dt$ con $f$ continua, entonces $F'(x) = f(x)$.</p>
      </div>
      <div class="warn-box">
        <div class="box-lbl">¡No confundir integral definida con área!</div>
        <p>La integral definida tiene signo (los recintos bajo el eje $OX$ restan). Para calcular <strong>ÁREAS</strong>:</p>
        <ul>
          <li><strong>Con eje $OX$ en $[a,b]$:</strong> resuelve $f(x)=0$, quédate con las raíces $c_i \in (a,b)$ y suma los valores absolutos: $\sum \left|\int_{c_i}^{c_{i+1}} f(x)\,dx\right|$.</li>
          <li><strong>Entre dos curvas $f$ y $g$:</strong> resuelve $f(x)=g(x)$ para hallar los cortes $a < c < b$, e integra $|f(x)-g(x)|$ en cada subintervalo.</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t09-ejercicios">5. Ejercicios Resueltos Paso a Paso</h3>
    <div class="ex-toolbar">
      <span><strong>Regla de oro:</strong> después de resolver una indefinida, deriva tu respuesta mentalmente para comprobar que coincide con el integrando.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-ex-all="show">Mostrar todas</button>
        <button type="button" class="btn" data-ex-all="hide">Ocultar todas</button>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 1 · Inmediatas con ajuste de constante</span>
          <div class="ex-stmt">Calcula: &nbsp;a) $\displaystyle\int \frac{x}{x^2 + 5}\,dx$ &nbsp;&nbsp;b) $\displaystyle\int \frac{1}{1 + 9x^2}\,dx$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>a)</strong> La derivada del denominador es $2x$. Nos falta un $2$:
            $$\frac{1}{2}\int \frac{2x}{x^2 + 5}\,dx = \frac{1}{2}\ln(x^2 + 5) + C$$</li>
          <li><strong>b)</strong> Escribimos $9x^2 = (3x)^2$, así que $u = 3x \implies u' = 3$:
            $$\frac{1}{3}\int \frac{3}{1 + (3x)^2}\,dx = \frac{1}{3}\arctan(3x) + C$$</li>
        </ol>
        <div class="final-ans">a) $\frac{1}{2}\ln(x^2+5)+C$ &nbsp;|&nbsp; b) $\frac{1}{3}\arctan(3x)+C$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 2 · Por partes ($\ln x$ y cíclica)</span>
          <div class="ex-stmt">Calcula: &nbsp;a) $\displaystyle\int \ln x\,dx$ &nbsp;&nbsp;b) $\displaystyle\int e^x \sin x\,dx$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>a)</strong> Truco clásico: $u = \ln x \implies du = \frac{1}{x}dx$; &nbsp;$dv = 1\,dx \implies v = x$.
            $$\int \ln x\,dx = x\ln x - \int x\cdot\frac{1}{x}\,dx = x\ln x - \int 1\,dx = x\ln x - x + C$$</li>
          <li><strong>b)</strong> Sea $I = \int e^x\sin x\,dx$. Elegimos $u = \sin x, dv = e^x dx \implies du = \cos x\,dx, v = e^x$:
            $$I = e^x\sin x - \int e^x\cos x\,dx$$
            Volvemos a hacer partes en $\int e^x\cos x\,dx$ con $u = \cos x, dv = e^x dx$:
            $$\int e^x\cos x\,dx = e^x\cos x + \int e^x\sin x\,dx = e^x\cos x + I$$
            Sustituimos: $I = e^x\sin x - (e^x\cos x + I) \implies 2I = e^x(\sin x - \cos x)$.</li>
        </ol>
        <div class="final-ans">a) $x\ln x - x + C$ &nbsp;|&nbsp; b) $\dfrac{e^x(\sin x - \cos x)}{2} + C$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 3 · Cambio de variable con raíz</span>
          <div class="ex-stmt">Calcula: $$\int \frac{x}{\sqrt{x + 1}}\,dx$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Hacemos el cambio $t = \sqrt{x + 1} \iff t^2 = x + 1 \implies x = t^2 - 1$, y diferenciando: $dx = 2t\,dt$.</li>
          <li>Sustituimos todo en la integral:
            $$\int \frac{t^2 - 1}{t}\cdot 2t\,dt = 2\int (t^2 - 1)\,dt = 2\left(\frac{t^3}{3} - t\right) + C$$</li>
          <li>Deshacemos $t = \sqrt{x+1}$:</li>
        </ol>
        <div class="final-ans">$\dfrac{2}{3}\sqrt{(x+1)^3} - 2\sqrt{x+1} + C$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 4 · Integral racional con división previa + raíces múltiples</span>
          <div class="ex-stmt">Calcula: $$\int \frac{x^2 + 1}{(x - 1)^2}\,dx$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>El grado del numerador ($2$) es igual al del denominador ($2$): dividimos $x^2 + 1$ entre $x^2 - 2x + 1$: cociente $C(x)=1$ y resto $R(x)=2x$.
            $$\frac{x^2 + 1}{(x - 1)^2} = 1 + \frac{2x}{(x - 1)^2}$$</li>
          <li>Descomponemos $\frac{2x}{(x-1)^2} = \frac{A}{x-1} + \frac{B}{(x-1)^2} \implies 2x = A(x-1) + B$.
            Si $x=1 \implies B = 2$; comparando coef. de $x$: $A = 2$.</li>
          <li>Integramos término a término:
            $$\int \left(1 + \frac{2}{x-1} + \frac{2}{(x-1)^2}\right)dx = x + 2\ln|x-1| - \frac{2}{x-1} + C$$</li>
        </ol>
        <div class="final-ans">$x + 2\ln|x - 1| - \dfrac{2}{x - 1} + C$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 5 · Racional con denominador irreducible (complejas)</span>
          <div class="ex-stmt">Calcula: $$\int \frac{2x + 3}{x^2 + 2x + 5}\,dx$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>El denominador tiene $\Delta = 4 - 20 < 0$ (irreducible). Buscamos su derivada $2x + 2$ en el numerador escribiendo $2x + 3 = (2x + 2) + 1$:
            $$\int \frac{2x + 2}{x^2 + 2x + 5}\,dx + \int \frac{1}{x^2 + 2x + 5}\,dx$$</li>
          <li>La primera es inmediata: $\ln(x^2 + 2x + 5)$.</li>
          <li>Para la segunda completamos el cuadrado: $x^2 + 2x + 5 = (x + 1)^2 + 4 = 4\left[\left(\frac{x+1}{2}\right)^2 + 1\right]$:
            $$\int \frac{1}{(x+1)^2 + 2^2}\,dx = \frac{1}{2}\arctan\left(\frac{x + 1}{2}\right)$$</li>
        </ol>
        <div class="final-ans">$\ln(x^2 + 2x + 5) + \dfrac{1}{2}\arctan\left(\dfrac{x + 1}{2}\right) + C$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 6 · Área con cambio de signo respecto al eje $OX$</span>
          <div class="ex-stmt">Calcula el área encerrada por $f(x) = x^3 - x$, el eje $OX$ y las rectas $x = -1$ y $x = 1$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Cortes con $OX$: $x^3 - x = x(x-1)(x+1) = 0 \implies x = -1, 0, 1$. ¡$x=0$ parte el intervalo $[-1, 1]$! (Si integraras directo de $-1$ a $1$ saldría $0$ porque la función es impar).</li>
          <li>Primitiva: $F(x) = \frac{x^4}{4} - \frac{x^2}{2}$.</li>
          <li>Evaluamos en cada tramo:
            <ul>
              <li>$\int_{-1}^0 (x^3 - x)\,dx = F(0) - F(-1) = 0 - \left(\frac{1}{4} - \frac{1}{2}\right) = +\frac{1}{4}$.</li>
              <li>$\int_0^1 (x^3 - x)\,dx = F(1) - F(0) = -\frac{1}{4}$.</li>
            </ul>
          </li>
          <li>Sumamos los valores absolutos: $\left|\frac{1}{4}\right| + \left|-\frac{1}{4}\right| = \frac{1}{2}$.</li>
        </ol>
        <div class="final-ans">$\text{Área} = \dfrac{1}{2}\;\text{u}^2$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 7 · Área entre dos curvas</span>
          <div class="ex-stmt">Calcula el área del recinto limitado por la recta $y = 2x$ y la parábola $y = x^2$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Hallamos los puntos de corte: $x^2 = 2x \implies x^2 - 2x = 0 \implies x(x - 2) = 0 \implies x = 0,\; x = 2$.</li>
          <li>En $[0, 2]$, probamos $x = 1$: $2(1) = 2 > 1^2 = 1$, luego la recta va por encima ($f_{\text{sup}} = 2x$).</li>
          <li>Integramos:
            $$\text{Área} = \int_0^2 (2x - x^2)\,dx = \left[x^2 - \frac{x^3}{3}\right]_0^2 = \left(4 - \frac{8}{3}\right) - 0 = \frac{4}{3}$$</li>
        </ol>
        <div class="final-ans">$\text{Área} = \dfrac{4}{3}\;\text{u}^2$</div>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`Al calcular $\displaystyle\int x\cos x\,dx$ por partes con ALPES, ¿qué debes elegir como $u$?`,
      options: [
        String.raw`$u = \cos x$`,
        String.raw`$u = x$`,
        String.raw`$u = x\cos x$`,
        String.raw`Es indiferente`
      ],
      answer: 1,
      explanation: String.raw`En ALPES, los Polinomios ($P$) van antes que los Senos/Cosenos ($S$), así que $u = x$ (al derivar baja a $1$) y $dv = \cos x\,dx$.`
    },
    {
      question: String.raw`Para calcular $\displaystyle\int \dfrac{x^3}{x^2 - 1}\,dx$, ¿cuál es el PRIMER paso obligatorio?`,
      options: [
        String.raw`Descomponer directamente en $\frac{A}{x-1} + \frac{B}{x+1}$`,
        String.raw`Hacer el cambio $t = x^3$`,
        String.raw`Dividir $x^3$ entre $x^2 - 1$ porque $\deg(\text{num}) \ge \deg(\text{den})$`,
        String.raw`Aplicar integración por partes`
      ],
      answer: 2,
      explanation: String.raw`Siempre que el grado del numerador sea mayor o igual que el del denominador, hay que efectuar primero la división polinómica: $\frac{x^3}{x^2-1} = x + \frac{x}{x^2-1}$.`
    }
  ]
});
