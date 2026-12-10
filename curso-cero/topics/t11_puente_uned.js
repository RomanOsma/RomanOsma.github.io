window.CURSO_TOPICS.push({
  id: "tema-11",
  shortNum: "11",
  badge: "Bloque Puente · Nivel UNED",
  title: "Puente Universitario: Complejos, Vectores, Teoremas y Notación",
  navTitle: "Puente UNED (IA)",
  navSub: "Complejos, vectores, Taylor, Σ/Π",
  bannerClass: "bridge",
  subtitle: "Los 4 pilares del Curso 0 oficial de la UNED que no siempre se ven completos en Bachillerato y aparecen desde la semana 1 en Fundamentos de Cálculo, Fundamentos Algebraicos y Lógica.",
  unedLink: "Cubre el Bloque 1 y 2 de Fundamentos Algebraicos (escalares complejos, vectores y ortogonalidad), los teoremas de continuidad/Taylor de Fundamentos de Cálculo y la lógica/inducción de Lógica y Estructuras Discretas.",
  sections: [
    { id: "t11-comp", label: "Números complejos (binómica, polar, Euler)" },
    { id: "t11-vec", label: "Vectores, producto escalar y proyección" },
    { id: "t11-teor", label: "Bolzano, Rolle, Valor Medio y Taylor" },
    { id: "t11-log", label: "Notación Σ/Π, cuantificadores e inducción" },
    { id: "t11-ejercicios", label: "Ejercicios resueltos paso a paso" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t11-comp">1. Números Complejos ($\mathbb{C}$)</h3>
    <figure class="diagram-card">
      <img src="assets/diagrams/08_uned_complejos_vectores_bolzano.svg" alt="Plano complejo, proyección ortogonal de vectores y Teorema de Bolzano">
      <figcaption>Tres iconos del 1.er semestre UNED: plano complejo, proyección ortogonal de vectores (base de regresión y embeddings) y Teorema de Bolzano.</figcaption>
    </figure>

    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Forma Binómica y Polar</div>
        <ul>
          <li>Unidad imaginaria: $i^2 = -1$ (ciclo de potencias de $4$: $i^1=i,\; i^2=-1,\; i^3=-i,\; i^4=1$).</li>
          <li>Forma binómica: $z = a + bi$. Conjugado: $\bar{z} = a - bi$. (Para dividir complejos, multiplica arriba y abajo por el conjugado del denominador).</li>
          <li><strong>Módulo y argumento:</strong> $r = |z| = \sqrt{a^2 + b^2}$, &nbsp;$\theta = \arg(z)$ tal que $\cos\theta=\frac{a}{r},\; \sin\theta=\frac{b}{r}$ (¡cuidado con el cuadrante!).</li>
          <li><strong>Polar y Euler:</strong> $z = r_\theta = r(\cos\theta + i\sin\theta) = r\,e^{i\theta}$.</li>
        </ul>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Operaciones en Polar y Fórmula de Moivre</div>
        <ul>
          <li><strong>Producto:</strong> $r_\alpha \cdot s_\beta = (r\cdot s)_{\alpha + \beta}$</li>
          <li><strong>Cociente:</strong> $\dfrac{r_\alpha}{s_\beta} = \left(\dfrac{r}{s}\right)_{\alpha - \beta}$</li>
          <li><strong>Potencia (Moivre):</strong> $(r_\theta)^n = (r^n)_{n\theta} = r^n(\cos n\theta + i\sin n\theta)$.</li>
          <li><strong>Raíces $n$-ésimas:</strong> $\sqrt[n]{r_\theta}$ tiene exactamente $n$ soluciones:
            $$w_k = (\sqrt[n]{r})_{\,\frac{\theta + 2\pi k}{n}}, \qquad k = 0, 1, \dots, n-1$$</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t11-vec">2. Vectores en $\mathbb{R}^n$, Producto Escalar y Proyección</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Norma, Producto Escalar y Ángulo</div>
        <ul>
          <li><strong>Norma (longitud):</strong> $\|\vec{u}\| = \sqrt{u_1^2 + u_2^2 + \dots + u_n^2}$. Vector unitario: $\hat{u} = \frac{\vec{u}}{\|\vec{u}\|}$.</li>
          <li><strong>Producto escalar:</strong> $\vec{u}\cdot\vec{v} = \sum_{i=1}^n u_i v_i = \|\vec{u}\|\|\vec{v}\|\cos\alpha$.</li>
          <li><strong>Ortogonalidad:</strong> $\vec{u} \perp \vec{v} \iff \vec{u}\cdot\vec{v} = 0$.</li>
          <li><strong>Similitud del coseno (IA / LLMs):</strong> $\cos\alpha = \dfrac{\vec{u}\cdot\vec{v}}{\|\vec{u}\|\|\vec{v}\|}$.</li>
        </ul>
      </div>
      <div class="tip-box">
        <div class="box-lbl">Proyección Ortogonal (Mínimos Cuadrados y Gram–Schmidt)</div>
        <p>La proyección del vector $\vec{v}$ sobre la dirección de $\vec{u}$ es:</p>
        <p>$$\mathrm{proy}_{\vec{u}}(\vec{v}) = \frac{\vec{v}\cdot\vec{u}}{\|\vec{u}\|^2}\,\vec{u} = \frac{\vec{v}\cdot\vec{u}}{\vec{u}\cdot\vec{u}}\,\vec{u}$$</p>
        <p>Y el vector diferencia $\vec{v} - \mathrm{proy}_{\vec{u}}(\vec{v})$ es automáticamente <strong>perpendicular</strong> a $\vec{u}$.</p>
      </div>
    </div>

    <h3 class="sec-title" id="t11-teor">3. Teoremas de Continuidad, Derivabilidad y Polinomio de Taylor</h3>
    <figure class="diagram-card">
      <img src="assets/diagrams/12_derivabilidad_y_taylor.svg" alt="Punto anguloso en valor absoluto y aproximaciones sucesivas de Taylor para sen(x)">
      <figcaption>Izquierda: función continua pero no derivable en el vértice. Derecha: cómo los polinomios de Taylor $P_1, P_3, P_5$ se pegan a $\sin x$.</figcaption>
    </figure>

    <div class="grid-2">
      <div class="card">
        <h4>Los 3 Teoremas con Hipótesis Obligatorias (UNED)</h4>
        <ul>
          <li><strong>Teorema de Bolzano:</strong> Si $f$ es <em>continua en $[a,b]$</em> y $f(a)\cdot f(b) < 0$ (signos opuestos), entonces $\exists c \in (a,b)$ tal que $f(c) = 0$.</li>
          <li><strong>Teorema de Rolle:</strong> Si $f$ es <em>continua en $[a,b]$</em>, <em>derivable en $(a,b)$</em> y $f(a)=f(b)$, entonces $\exists c \in (a,b)$ tal que $f'(c) = 0$ (tangente horizontal).</li>
          <li><strong>Teorema del Valor Medio (Lagrange):</strong> Si $f$ es <em>continua en $[a,b]$</em> y <em>derivable en $(a,b)$</em>, entonces $\exists c \in (a,b)$ tal que $f'(c) = \dfrac{f(b)-f(a)}{b-a}$.</li>
        </ul>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Polinomio de Taylor en $x_0$ (y Maclaurin en $x_0=0$)</div>
        <p>$$P_n(x) = \sum_{k=0}^n \frac{f^{(k)}(x_0)}{k!}(x - x_0)^k$$</p>
        <p><strong>Desarrollos de Maclaurin que conviene saber de memoria:</strong></p>
        <ul>
          <li>$e^x = 1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \dots$</li>
          <li>$\sin x = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \dots$</li>
          <li>$\cos x = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \dots$</li>
          <li>$\ln(1+x) = x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \dots \quad (-1 < x \le 1)$</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t11-log">4. Sumatorios ($\Sigma$), Productorios ($\Pi$), Lógica e Inducción</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Operadores $\Sigma$ y $\Pi$ + Sumas Notables</div>
        <ul>
          <li><strong>Sumatorio:</strong> $\sum_{i=1}^n a_i = a_1 + a_2 + \dots + a_n$. Propiedad: $\sum (ca_i + b_i) = c\sum a_i + \sum b_i$, y $\sum_{i=1}^n k = n\cdot k$.</li>
          <li><strong>Suma de Gauss:</strong> $\sum_{i=1}^n i = \dfrac{n(n+1)}{2}$.</li>
          <li><strong>Suma geométrica:</strong> $\sum_{k=0}^{n-1} r^k = \dfrac{1 - r^n}{1 - r}\;(r\neq 1)$, y serie infinita si $|r|<1$: $\sum_{k=0}^{\infty} r^k = \dfrac{1}{1-r}$.</li>
          <li><strong>Productorio:</strong> $\prod_{i=1}^n a_i = a_1\cdot a_2\cdots a_n$ (ej. $n! = \prod_{i=1}^n i$).</li>
        </ul>
      </div>
      <div class="card">
        <h4>Cuantificadores e Inducción Matemática</h4>
        <ul>
          <li>$\forall$ («para todo»), $\exists$ («existe al menos uno»), $\exists!$ («existe un único»), $\implies$ («implica»), $\iff$ («si y solo si»).</li>
          <li><strong>Negación de cuantificadores:</strong> $\neg(\forall x,\, P(x)) \equiv \exists x,\, \neg P(x)$.</li>
          <li><strong>Principio de Inducción (para demostrar $P(n)\;\forall n \ge n_0$):</strong>
            <ol>
              <li><em>Caso base:</em> comprueba que $P(n_0)$ es cierto.</li>
              <li><em>Hipótesis de inducción (HI):</em> supone cierto $P(k)$.</li>
              <li><em>Paso inductivo:</em> demuestra $P(k+1)$ usando la HI.</li>
            </ol>
          </li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t11-ejercicios">5. Ejercicios Resueltos Paso a Paso</h3>
    <div class="ex-toolbar">
      <span><strong>Nivel 1.º UNED:</strong> fíjate en la redacción de las hipótesis en los teoremas.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-ex-all="show">Mostrar todas</button>
        <button type="button" class="btn" data-ex-all="hide">Ocultar todas</button>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 1 · Complejos: división y potencia por Moivre</span>
          <div class="ex-stmt">a) Expresa $\dfrac{3 + i}{1 - i}$ en forma binómica. &nbsp;&nbsp;b) Calcula $(1 + i)^8$ pasando a forma polar.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>a)</strong> Multiplicamos por el conjugado $1 + i$:
            $$\frac{(3+i)(1+i)}{(1-i)(1+i)} = \frac{3 + 3i + i + i^2}{1 - i^2} = \frac{2 + 4i}{2} = 1 + 2i$$</li>
          <li><strong>b)</strong> $z = 1 + i$ está en el C I: $r = \sqrt{1^2 + 1^2} = \sqrt{2}$, $\theta = \frac{\pi}{4}$ ($45^\circ$).</li>
          <li>Por Moivre: $z^8 = (\sqrt{2})^8_{\,8\cdot \frac{\pi}{4}} = 2^4_{\,2\pi} = 16_0 = 16(\cos 0 + i\sin 0) = 16$.</li>
        </ol>
        <div class="final-ans">a) $1 + 2i$ &nbsp;|&nbsp; b) $16$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 2 · Vectores, ángulo y proyección</span>
          <div class="ex-stmt">Dados $\vec{u} = (3, 4)$ y $\vec{v} = (1, 2)$, calcula el coseno del ángulo que forman y $\mathrm{proy}_{\vec{u}}(\vec{v})$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>$\vec{u}\cdot\vec{v} = 3(1) + 4(2) = 11$. Normas: $\|\vec{u}\| = \sqrt{9+16} = 5$, $\|\vec{v}\| = \sqrt{1+4} = \sqrt{5}$.</li>
          <li>$\cos\alpha = \dfrac{11}{5\sqrt{5}}$.</li>
          <li>Proyección: $\mathrm{proy}_{\vec{u}}(\vec{v}) = \dfrac{11}{25}(3, 4) = \left(\dfrac{33}{25}, \dfrac{44}{25}\right)$.</li>
        </ol>
        <div class="final-ans">$\cos\alpha = \dfrac{11}{5\sqrt{5}}, \qquad \mathrm{proy}_{\vec{u}}(\vec{v}) = \left(\dfrac{33}{25}, \dfrac{44}{25}\right)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 3 · Teorema de Bolzano (estilo UNED)</span>
          <div class="ex-stmt">Demuestra que la ecuación $e^x + x - 2 = 0$ tiene al menos una solución en el intervalo $[0, 1]$ y justifica si es única.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Definimos $f(x) = e^x + x - 2$. Por ser suma de funciones continuas en $\mathbb{R}$, <strong>$f$ es continua en $[0, 1]$</strong> (hipótesis 1).</li>
          <li>Evaluamos en los extremos: $f(0) = 1 + 0 - 2 = -1 < 0$ y $f(1) = e + 1 - 2 = e - 1 > 0$ (hipótesis 2: cambio de signo).</li>
          <li>Por el <strong>Teorema de Bolzano</strong>, $\exists c \in (0, 1)$ tal que $f(c) = 0$.</li>
          <li><strong>Unicidad:</strong> $f'(x) = e^x + 1 > 0\;\forall x \in \mathbb{R}$, luego $f$ es <strong>estrictamente creciente</strong> y solo puede cortar al eje $OX$ una vez.</li>
        </ol>
        <div class="final-ans">Existe una única raíz $c \in (0, 1)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 4 · Inducción Matemática</span>
          <div class="ex-stmt">Demuestra por inducción que para todo $n \ge 1$: $$\sum_{k=1}^n (2k - 1) = n^2$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>Caso base ($n=1$):</strong> $\sum_{k=1}^1 (2k-1) = 2(1)-1 = 1 = 1^2$. Cierto.</li>
          <li><strong>Hipótesis de inducción:</strong> Suponemos cierto para $n=m$: $\sum_{k=1}^m (2k-1) = m^2$.</li>
          <li><strong>Paso inductivo ($n=m+1$):</strong>
            $$\sum_{k=1}^{m+1} (2k - 1) = \left[\sum_{k=1}^m (2k - 1)\right] + \big(2(m+1) - 1\big) \stackrel{\text{HI}}{=} m^2 + 2m + 1 = (m+1)^2$$</li>
        </ol>
        <div class="final-ans">Demostrado por el Principio de Inducción Matemática</div>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`¿Cuál es el módulo y el cuadrante del número complejo $z = -1 + \sqrt{3}\,i$?`,
      options: [
        String.raw`$|z|=2$, Cuadrante I ($60^\circ$)`,
        String.raw`$|z|=2$, Cuadrante II ($120^\circ$)`,
        String.raw`$|z|=4$, Cuadrante II ($120^\circ$)`,
        String.raw`$|z|=2$, Cuadrante IV ($300^\circ$)`
      ],
      answer: 1,
      explanation: String.raw`$|z| = \sqrt{(-1)^2 + (\sqrt{3})^2} = \sqrt{4} = 2$. Como parte real $< 0$ y parte imaginaria $> 0$, está en el II cuadrante: $\theta = 180^\circ - 60^\circ = 120^\circ$ ($2\pi/3$).`
    },
    {
      question: String.raw`¿Qué hipótesis exige el Teorema de Bolzano en $[a, b]$?`,
      options: [
        String.raw`$f$ derivable en $[a,b]$ y $f(a)=f(b)$`,
        String.raw`$f$ continua en $[a,b]$ y $f(a)\cdot f(b) < 0$`,
        String.raw`$f$ continua en $(a,b)$ únicamente`,
        String.raw`$f'(c) = 0$ en algún punto interior`
      ],
      answer: 1,
      explanation: String.raw`Bolzano solo requiere continuidad en el intervalo cerrado $[a,b]$ y cambio de signo en los extremos ($f(a)$ y $f(b)$ de signo opuesto). No exige derivabilidad.`
    }
  ]
});
