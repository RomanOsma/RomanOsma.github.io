window.CURSO_TOPICS.push({
  id: "tema-05",
  shortNum: "05",
  badge: "Tema 5 · Trigonometría",
  title: "Trigonometría Completa: Razones, Identidades, Ecuaciones y Triángulos",
  navTitle: "Trigonometría Completa",
  navSub: "Goniométrica, fórmulas y teoremas",
  subtitle: "Radianes y grados, SOH-CAH-TOA, tabla de ángulos notables, circunferencia goniométrica, reducción al 1.er cuadrante, identidades, ecuaciones trigonométricas y teoremas del Seno y Coseno.",
  playlistKey: "TRIGONOMETRÍA",
  unedLink: "En cálculo y álgebra UNED trabajarás siempre en RADIANES (derivadas e integrales de $\\sin x, \\cos x$), usarás el producto escalar $\\vec{u}\\cdot\\vec{v}=|\\vec{u}||\\vec{v}|\\cos\\alpha$ (similitud del coseno en IA) y formas polares de números complejos $r(\\cos\\theta + i\\sin\\theta)$.",
  sections: [
    { id: "t05-rad", label: "Radianes, triángulos rectángulos y tabla notable" },
    { id: "t05-gonio", label: "Circunferencia goniométrica y cuadrantes" },
    { id: "t05-form", label: "Formulario: identidades, suma, doble y mitad" },
    { id: "t05-ec", label: "Demostraciones y ecuaciones trigonométricas" },
    { id: "t05-teor", label: "Teoremas del Seno y del Coseno" },
    { id: "t05-ejercicios", label: "Ejercicios resueltos paso a paso" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t05-rad">1. Grados vs Radianes, SOH-CAH-TOA y Ángulos Notables</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Conversión Grados $\leftrightarrow$ Radianes</div>
        <p>$$\pi\text{ rad} = 180^\circ \qquad 2\pi\text{ rad} = 360^\circ$$</p>
        <ul>
          <li>De grados a radianes: multiplica por $\dfrac{\pi}{180^\circ}$.</li>
          <li>De radianes a grados: sustituye $\pi \mapsto 180^\circ$ (o multiplica por $\dfrac{180^\circ}{\pi}$).</li>
        </ul>
      </div>
      <div class="warn-box">
        <div class="box-lbl">Calculadora: ¡DEG vs RAD!</div>
        <p>Si resuelves triángulos en grados, pon la calculadora en modo <strong>DEG (<code>D</code>)</strong>. Si derivas, integras, haces límites o trabajas con $\pi$, ponla en <strong>RAD (<code>R</code>)</strong>. Usar <code>DEG</code> en Cálculo UNED es fallo automático.</p>
      </div>
    </div>

    <figure class="diagram-card">
      <img src="assets/diagrams/04_triangulos_teoremas.svg" alt="Triángulo rectángulo SOH-CAH-TOA y triángulo oblicuángulo con Teorema del Seno y Coseno">
      <figcaption>Izquierda: razones trigonométricas en triángulo rectángulo. Derecha: notación estándar de vértices y lados opuestos en triángulos cualquiera.</figcaption>
    </figure>

    <div class="table-wrap">
      <table class="math-table">
        <thead>
          <tr><th>Ángulo</th><th>$0^\circ$ ($0$)</th><th>$30^\circ$ ($\pi/6$)</th><th>$45^\circ$ ($\pi/4$)</th><th>$60^\circ$ ($\pi/3$)</th><th>$90^\circ$ ($\pi/2$)</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>$\sin\alpha$</strong></td><td>$0$</td><td>$\dfrac{1}{2}$</td><td>$\dfrac{\sqrt{2}}{2}$</td><td>$\dfrac{\sqrt{3}}{2}$</td><td>$1$</td></tr>
          <tr><td><strong>$\cos\alpha$</strong></td><td>$1$</td><td>$\dfrac{\sqrt{3}}{2}$</td><td>$\dfrac{\sqrt{2}}{2}$</td><td>$\dfrac{1}{2}$</td><td>$0$</td></tr>
          <tr><td><strong>$\tan\alpha$</strong></td><td>$0$</td><td>$\dfrac{\sqrt{3}}{3}$</td><td>$1$</td><td>$\sqrt{3}$</td><td>$\nexists$</td></tr>
        </tbody>
      </table>
    </div>
    <div class="tip-box">
      <div class="box-lbl">Truco de memoria para la tabla</div>
      <p>Para $\sin\alpha$ escribe $\dfrac{\sqrt{0}}{2},\dfrac{\sqrt{1}}{2},\dfrac{\sqrt{2}}{2},\dfrac{\sqrt{3}}{2},\dfrac{\sqrt{4}}{2}$. Para $\cos\alpha$ invierte el orden ($4,3,2,1,0$). Y $\tan\alpha = \dfrac{\sin\alpha}{\cos\alpha}$.</p>
    </div>

    <h3 class="sec-title" id="t05-gonio">2. Circunferencia Goniométrica y Reducción al 1.er Cuadrante</h3>
    <figure class="diagram-card">
      <img src="assets/diagrams/03_trigonometria_circunferencia_y_graficas.svg" alt="Circunferencia goniométrica de radio 1 y gráficas de seno, coseno y tangente">
      <figcaption>En la circunferencia de radio $1$: el coseno es la coordenada $x$ (horizontal) y el seno es la coordenada $y$ (vertical).</figcaption>
    </figure>

    <div class="grid-2">
      <div class="card">
        <h4>Signos por cuadrante («Todos Sentimos Tantas Cosas»)</h4>
        <ul>
          <li><strong>C I ($0^\circ\text{--}90^\circ$):</strong> <strong>Todos</strong> positivos ($+$).</li>
          <li><strong>C II ($90^\circ\text{--}180^\circ$):</strong> Solo <strong>Seno</strong> (y $\csc$) $+$; $\cos$ y $\tan$ $-$.</li>
          <li><strong>C III ($180^\circ\text{--}270^\circ$):</strong> Solo <strong>Tangente</strong> (y $\cot$) $+$; $\sin$ y $\cos$ $-$.</li>
          <li><strong>C IV ($270^\circ\text{--}360^\circ$):</strong> Solo <strong>Coseno</strong> (y $\sec$) $+$; $\sin$ y $\tan$ $-$.</li>
        </ul>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Reducción al 1.er Cuadrante (si $\alpha \in (0, \pi/2)$)</div>
        <ul>
          <li><strong>C II ($\pi - \alpha$):</strong> $\sin(\pi-\alpha)=\sin\alpha$, &nbsp;$\cos(\pi-\alpha)=-\cos\alpha$.</li>
          <li><strong>C III ($\pi + \alpha$):</strong> $\sin(\pi+\alpha)=-\sin\alpha$, &nbsp;$\cos(\pi+\alpha)=-\cos\alpha$, &nbsp;$\tan(\pi+\alpha)=\tan\alpha$.</li>
          <li><strong>C IV ($2\pi - \alpha$ o $-\alpha$):</strong> $\sin(-\alpha)=-\sin\alpha$ (impar), &nbsp;$\cos(-\alpha)=\cos\alpha$ (par).</li>
          <li><strong>Complementarios ($\frac{\pi}{2}-\alpha$):</strong> $\sin(\frac{\pi}{2}-\alpha)=\cos\alpha$, &nbsp;$\cos(\frac{\pi}{2}-\alpha)=\sin\alpha$.</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t05-form">3. Relaciones Fundamentales y Formulario Completo</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Identidades Fundamentales y Recíprocas</div>
        <ul>
          <li>$\sin^2\alpha + \cos^2\alpha = 1$ &nbsp;(Fórmula fundamental)</li>
          <li>$1 + \tan^2\alpha = \dfrac{1}{\cos^2\alpha} = \sec^2\alpha$</li>
          <li>$1 + \cot^2\alpha = \dfrac{1}{\sin^2\alpha} = \csc^2\alpha$</li>
          <li>$\csc\alpha = \dfrac{1}{\sin\alpha}, \quad \sec\alpha = \dfrac{1}{\cos\alpha}, \quad \cot\alpha = \dfrac{1}{\tan\alpha} = \dfrac{\cos\alpha}{\sin\alpha}$</li>
        </ul>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Suma, Diferencia, Ángulo Doble y Mitad</div>
        <ul>
          <li>$\sin(a \pm b) = \sin a\cos b \pm \cos a\sin b$</li>
          <li>$\cos(a \pm b) = \cos a\cos b \mp \sin a\sin b$</li>
          <li>$\tan(a \pm b) = \dfrac{\tan a \pm \tan b}{1 \mp \tan a\tan b}$</li>
          <li>$\sin(2a) = 2\sin a\cos a$, &nbsp;&nbsp;$\tan(2a) = \dfrac{2\tan a}{1 - \tan^2 a}$</li>
          <li>$\cos(2a) = \cos^2 a - \sin^2 a = 1 - 2\sin^2 a = 2\cos^2 a - 1$</li>
          <li>$\sin\dfrac{a}{2} = \pm\sqrt{\dfrac{1-\cos a}{2}}, \qquad \cos\dfrac{a}{2} = \pm\sqrt{\dfrac{1+\cos a}{2}}$</li>
        </ul>
      </div>
    </div>

    <div class="tip-box">
      <div class="box-lbl">Truco de Integrales UNED (Fórmulas de reducción de potencia)</div>
      <p>Despejando $\cos(2x)$ salen dos fórmulas de oro para integrar $\sin^2 x$ y $\cos^2 x$:
      $$\sin^2 x = \frac{1 - \cos(2x)}{2}, \qquad \cos^2 x = \frac{1 + \cos(2x)}{2}$$</p>
    </div>

    <h3 class="sec-title" id="t05-ec">4. Demostración de Identidades y Ecuaciones Trigonométricas</h3>
    <div class="grid-2">
      <div class="card">
        <h4>Claves para demostrar identidades</h4>
        <ol>
          <li>Parte del miembro más complejo para llegar al más sencillo (o transforma ambos hasta la misma expresión sin «cruzar» términos de un lado a otro).</li>
          <li>Pasa todo a $\sin x$ y $\cos x$.</li>
          <li>Usa $\sin^2 x = 1 - \cos^2 x = (1-\cos x)(1+\cos x)$ o multiplica por conjugados como $(1+\cos x)$.</li>
        </ol>
      </div>
      <div class="warn-box">
        <div class="box-lbl">Ecuaciones trigonométricas: 3 reglas críticas</div>
        <ul>
          <li><strong>No simplifiques dividiendo por $\sin x$ o $\cos x$:</strong> saca factor común, igual que en polinomios, o perderás soluciones.</li>
          <li>Añade siempre el periodo: $+ 2k\pi$ para $\sin$ y $\cos$; $+ k\pi$ para $\tan$ ($k \in \mathbb{Z}$).</li>
          <li><strong>Comprueba siempre</strong> las soluciones si elevaste al cuadrado o si había denominadores ($\cos x \neq 0$ en $\tan x$).</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t05-teor">5. Resolución de Triángulos Oblicuángulos</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Teorema del Seno</div>
        <p>$$\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$$</p>
        <p><strong>Cuándo usarlo:</strong> conoces un lado y su ángulo opuesto (pareja completa) + otro dato.</p>
        <p><strong>¡Caso ambiguo (2 soluciones)!</strong> Si conoces dos lados $a, b$ y el ángulo $\hat{A}$ opuesto al lado menor ($a < b$), al despejar $\sin B \in (0,1)$ existen <strong>dos ángulos válidos</strong>: $B_1$ (agudo) y $B_2 = 180^\circ - B_1$ (obtuso) si $A + B_2 < 180^\circ$.</p>
      </div>
      <div class="formula-box">
        <div class="box-lbl">Teorema del Coseno</div>
        <p>$$a^2 = b^2 + c^2 - 2bc\cos A$$</p>
        <p><strong>Cuándo usarlo:</strong> conoces <strong>dos lados y el ángulo comprendido</strong> entre ellos (LAL), o conoces <strong>los tres lados</strong> (LLL) y buscas un ángulo (no tiene ambigüedad porque $\cos$ distingue entre agudo $+$ y obtuso $-$).</p>
      </div>
    </div>

    <h3 class="sec-title" id="t05-ejercicios">6. Ejercicios Resueltos Paso a Paso</h3>
    <div class="ex-toolbar">
      <span><strong>A prueba de examen:</strong> intenta cada apartado antes de abrir la solución.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-ex-all="show">Mostrar todas</button>
        <button type="button" class="btn" data-ex-all="hide">Ocultar todas</button>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 1 · Relaciones entre razones + cuadrante</span>
          <div class="ex-stmt">Sabiendo que $\sin\alpha = -\frac{3}{5}$ y que $\alpha \in \text{III cuadrante}$, calcula $\cos\alpha$, $\tan\alpha$ y $\sin(2\alpha)$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>De $\sin^2\alpha + \cos^2\alpha = 1$: $\left(-\frac{3}{5}\right)^2 + \cos^2\alpha = 1 \implies \cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25} \implies \cos\alpha = \pm\frac{4}{5}$.</li>
          <li>Como $\alpha$ está en el <strong>III cuadrante</strong>, el coseno es negativo: $\cos\alpha = -\frac{4}{5}$.</li>
          <li>Tangente: $\tan\alpha = \dfrac{-3/5}{-4/5} = +\dfrac{3}{4}$ (positiva en el III cuadrante).</li>
          <li>Ángulo doble: $\sin(2\alpha) = 2\sin\alpha\cos\alpha = 2\left(-\frac{3}{5}\right)\left(-\frac{4}{5}\right) = \frac{24}{25}$.</li>
        </ol>
        <div class="final-ans">$\cos\alpha = -\frac{4}{5},\quad \tan\alpha = \frac{3}{4},\quad \sin(2\alpha) = \frac{24}{25}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 2 · Reducción al 1.er cuadrante sin calculadora</span>
          <div class="ex-stmt">Calcula el valor exacto de: &nbsp;a) $\cos 150^\circ$ &nbsp;&nbsp;b) $\sin\left(\dfrac{7\pi}{4}\right)$ &nbsp;&nbsp;c) $\tan(-240^\circ)$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li><strong>a)</strong> $150^\circ = 180^\circ - 30^\circ$ (II cuadrante, $\cos < 0$): $\cos 150^\circ = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$.</li>
          <li><strong>b)</strong> $\frac{7\pi}{4} = 2\pi - \frac{\pi}{4}$ ($315^\circ$, IV cuadrante, $\sin < 0$): $\sin\frac{7\pi}{4} = -\sin\frac{\pi}{4} = -\frac{\sqrt{2}}{2}$.</li>
          <li><strong>c)</strong> $\tan(-240^\circ) = -\tan(240^\circ) = -\tan(180^\circ + 60^\circ)$. En III cuadrante $\tan(240^\circ) = +\tan 60^\circ = \sqrt{3}$, luego $-\sqrt{3}$.</li>
        </ol>
        <div class="final-ans">a) $-\frac{\sqrt{3}}{2}$ &nbsp;|&nbsp; b) $-\frac{\sqrt{2}}{2}$ &nbsp;|&nbsp; c) $-\sqrt{3}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 3 · Clásico con dos ángulos ($\alpha$ y $\beta$)</span>
          <div class="ex-stmt">Si $\cos\alpha = \frac{5}{13}$ ($\alpha \in \text{IV cuadrante}$) y $\tan\beta = -\frac{12}{5}$ ($\beta \in \text{II cuadrante}$), calcula $\sin(\alpha - \beta)$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Para $\alpha \in \text{IV}$: $\sin\alpha = -\sqrt{1 - (5/13)^2} = -\frac{12}{13}$.</li>
          <li>Para $\beta \in \text{II}$: $1 + \tan^2\beta = \frac{1}{\cos^2\beta} \implies 1 + \frac{144}{25} = \frac{169}{25} \implies \cos\beta = -\frac{5}{13}$ (negativo en II). Y $\sin\beta = \tan\beta\cos\beta = (-\frac{12}{5})(-\frac{5}{13}) = +\frac{12}{13}$.</li>
          <li>Aplicamos la fórmula de la resta:
            $$\sin(\alpha - \beta) = \sin\alpha\cos\beta - \cos\alpha\sin\beta = \left(-\frac{12}{13}\right)\left(-\frac{5}{13}\right) - \left(\frac{5}{13}\right)\left(\frac{12}{13}\right) = \frac{60}{169} - \frac{60}{169} = 0$$</li>
        </ol>
        <div class="final-ans">$\sin(\alpha - \beta) = 0$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 4 · Demostración de identidad</span>
          <div class="ex-stmt">Demuestra la identidad: $$\frac{\sin x}{1 + \cos x} + \frac{1 + \cos x}{\sin x} = \frac{2}{\sin x}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Trabajamos el miembro izquierdo haciendo común denominador $\sin x(1+\cos x)$:
            $$\frac{\sin^2 x + (1 + \cos x)^2}{\sin x(1 + \cos x)} = \frac{\sin^2 x + 1 + 2\cos x + \cos^2 x}{\sin x(1 + \cos x)}$$</li>
          <li>Como $\sin^2 x + \cos^2 x = 1$, el numerador queda $2 + 2\cos x = 2(1 + \cos x)$:
            $$\frac{2(1 + \cos x)}{\sin x(1 + \cos x)} = \frac{2}{\sin x}$$</li>
        </ol>
        <div class="final-ans">Identidad demostrada ($\text{para } \sin x \neq 0,\; \cos x \neq -1$)</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 5 · Ecuación trigonométrica (sin perder raíces)</span>
          <div class="ex-stmt">Resuelve en $[0, 2\pi)$: $$\sin(2x) = \cos x$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Sustituimos $\sin(2x) = 2\sin x\cos x$ y pasamos todo a un lado (<strong>¡no dividas por $\cos x$!</strong>):
            $$2\sin x\cos x - \cos x = 0 \implies \cos x\,(2\sin x - 1) = 0$$</li>
          <li>Igualamos cada factor a cero:
            <ul>
              <li>$\cos x = 0 \implies x = \dfrac{\pi}{2},\; x = \dfrac{3\pi}{2}$.</li>
              <li>$\sin x = \dfrac{1}{2} \implies x = \dfrac{\pi}{6}$ (C I) y $x = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$ (C II).</li>
            </ul>
          </li>
        </ol>
        <div class="final-ans">$x \in \left\{\dfrac{\pi}{6},\; \dfrac{\pi}{2},\; \dfrac{5\pi}{6},\; \dfrac{3\pi}{2}\right\}$ &nbsp;(y $+2k\pi$ en $\mathbb{R}$)</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 6 · Ecuación en una sola razón</span>
          <div class="ex-stmt">Resuelve en $[0^\circ, 360^\circ)$: $$2\cos^2 x + \sin x - 1 = 0$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Ponemos todo en función de $\sin x$ usando $\cos^2 x = 1 - \sin^2 x$:
            $$2(1 - \sin^2 x) + \sin x - 1 = 0 \implies -2\sin^2 x + \sin x + 1 = 0 \implies 2\sin^2 x - \sin x - 1 = 0$$</li>
          <li>Sea $t = \sin x$: $2t^2 - t - 1 = 0 \implies t = \frac{1 \pm \sqrt{1 + 8}}{4} \implies t_1 = 1,\; t_2 = -\frac{1}{2}$.</li>
          <li>Deshacemos:
            <ul>
              <li>$\sin x = 1 \implies x = 90^\circ$.</li>
              <li>$\sin x = -\frac{1}{2}$ (C III y C IV): $x = 180^\circ + 30^\circ = 210^\circ$ y $x = 360^\circ - 30^\circ = 330^\circ$.</li>
            </ul>
          </li>
        </ol>
        <div class="final-ans">$x \in \{90^\circ, 210^\circ, 330^\circ\}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 7 · Teorema del Seno (caso con 2 soluciones)</span>
          <div class="ex-stmt">En un triángulo conocemos $a = 8\text{ cm}$, $b = 10\text{ cm}$ y $\hat{A} = 30^\circ$. Halla los posibles valores del ángulo $\hat{B}$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Aplicamos el Teorema del Seno:
            $$\frac{8}{\sin 30^\circ} = \frac{10}{\sin B} \implies \sin B = \frac{10 \cdot \sin 30^\circ}{8} = \frac{10 \cdot 0{,}5}{8} = 0{,}625$$</li>
          <li>Con la calculadora (<code>DEG</code>): $B_1 = \arcsin(0{,}625) \approx 38{,}68^\circ$.</li>
          <li>Como conocemos dos lados y el ángulo opuesto al menor ($8 < 10$), comprobamos el suplementario $B_2 = 180^\circ - 38{,}68^\circ = 141{,}32^\circ$. Sumamos $\hat{A} + B_2 = 30^\circ + 141{,}32^\circ = 171{,}32^\circ < 180^\circ$, luego <strong>ambos triángulos existen</strong>.</li>
        </ol>
        <div class="final-ans">Dos soluciones: $\hat{B}_1 \approx 38{,}68^\circ$ ($\hat{C}_1 \approx 111{,}32^\circ$) y $\hat{B}_2 \approx 141{,}32^\circ$ ($\hat{C}_2 \approx 8{,}68^\circ$)</div>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`¿A cuántos grados equivalen $\dfrac{5\pi}{6}$ radianes y cuál es su seno?`,
      options: [
        String.raw`$150^\circ$ y $\sin = \dfrac{1}{2}$`,
        String.raw`$150^\circ$ y $\sin = -\dfrac{1}{2}$`,
        String.raw`$120^\circ$ y $\sin = \dfrac{\sqrt{3}}{2}$`,
        String.raw`$210^\circ$ y $\sin = -\dfrac{1}{2}$`
      ],
      answer: 0,
      explanation: String.raw`$\frac{5\cdot 180^\circ}{6} = 150^\circ$, que está en el II cuadrante ($180^\circ - 30^\circ$), donde el seno es positivo: $\sin 150^\circ = +\sin 30^\circ = \frac{1}{2}$.`
    },
    {
      question: String.raw`Si conocemos los tres lados $a, b, c$ de un triángulo oblicuángulo y queremos hallar el ángulo $\hat{A}$, ¿qué teorema usamos?`,
      options: [
        String.raw`Teorema de Pitágoras`,
        String.raw`Teorema del Seno`,
        String.raw`Teorema del Coseno`,
        String.raw`Identidad $\sin^2 A + \cos^2 A = 1$`
      ],
      answer: 2,
      explanation: String.raw`Con los tres lados (LLL), el Teorema del Coseno permite despejar directamente $\cos A = \dfrac{b^2+c^2-a^2}{2bc}$ sin ambigüedad de cuadrante.`
    }
  ]
});
