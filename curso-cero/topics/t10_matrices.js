window.CURSO_TOPICS.push({
  id: "tema-10",
  shortNum: "10",
  badge: "Tema 10 · Álgebra Lineal",
  title: "Matrices, Determinantes y Sistemas de Ecuaciones (Rouché)",
  navTitle: "Matrices y Determinantes",
  navSub: "Sarrus, inversa, rango, Rouché",
  bannerClass: "matrices",
  subtitle: "Operaciones y potencias de matrices, determinantes (2x2, Sarrus, adjuntos y propiedades), matriz inversa, ecuaciones matriciales, rango, Teorema de Rouché–Frobenius, Cramer y sistemas con parámetros.",
  playlistKey: "MATRICES y DETERMINANTES",
  unedLink: "Bloques 2, 3 y 4 de Fundamentos Algebraicos (71031027). En IA, los datos de entrada son matrices, las capas de una red neuronal son multiplicaciones matriciales $Y = \\sigma(WX + b)$ y toda la computación en GPU/NumPy opera sobre tensores.",
  sections: [
    { id: "t10-mat", label: "Matrices, producto y potencias" },
    { id: "t10-det", label: "Determinantes: Sarrus, adjuntos y propiedades" },
    { id: "t10-inv", label: "Matriz inversa y ecuaciones matriciales" },
    { id: "t10-sis", label: "Rango, Rouché–Frobenius y Cramer" },
    { id: "t10-ejercicios", label: "Ejercicios resueltos paso a paso" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t10-mat">1. Matrices, Producto y Potencias $A^n$</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Dimensión y Producto Matricial</div>
        <p>Una matriz $A_{m\times n}$ tiene <strong>$m$ filas</strong> y <strong>$n$ columnas</strong>. Para multiplicar $A \cdot B$, deben coincidir las columnas de $A$ con las filas de $B$:</p>
        <p>$$A_{m\times \mathbf{n}} \cdot B_{\mathbf{n}\times p} = C_{m\times p}, \qquad c_{ij} = \sum_{k=1}^n a_{ik}b_{kj}$$</p>
        <p><strong>Traspuesta $(A^T)$:</strong> intercambia filas por columnas. Propiedad clave: $(A\cdot B)^T = B^T \cdot A^T$ (¡en orden inverso!).</p>
      </div>
      <div class="warn-box">
        <div class="box-lbl">¡El producto de matrices NO es conmutativo!</div>
        <ul>
          <li>En general $A\cdot B \neq B\cdot A$ (a veces ni siquiera existe $B\cdot A$).</li>
          <li>$A\cdot B = 0$ <strong>no</strong> implica que $A=0$ o $B=0$.</li>
          <li>$(A+B)^2 = A^2 + AB + BA + B^2$ (¡NO es $A^2+2AB+B^2$ salvo que conmuten!).</li>
          <li><strong>Potencias $A^n$:</strong> calcula $A^2, A^3, A^4$ para detectar si es <strong>cíclica</strong> ($A^k = I$), <strong>nilpotente</strong> ($A^k = 0$) o sigue una ley por <strong>recurrencia/inducción</strong>.</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t10-det">2. Determinantes: Sarrus, Adjuntos y Propiedades</h3>
    <figure class="diagram-card">
      <img src="assets/diagrams/10_matrices_sarrus_y_rouche.svg" alt="Regla de Sarrus 3x3 y diagrama de decisión del Teorema de Rouché-Frobenius">
      <figcaption>Izquierda: Regla de Sarrus para determinantes $3\times 3$. Derecha: árbol de clasificación del Teorema de Rouché–Frobenius.</figcaption>
    </figure>

    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Cálculo de Determinantes (solo matrices cuadradas)</div>
        <ul>
          <li><strong>Orden $2\times 2$:</strong> $\begin{vmatrix}a & b\\ c & d\end{vmatrix} = ad - bc$.</li>
          <li><strong>Orden $3\times 3$ (Sarrus):</strong> suma de las 3 diagonales descendentes menos suma de las 3 ascendentes.</li>
          <li><strong>Orden $\ge 4$ (Laplace / Adjuntos):</strong> desarrolla por la fila o columna con más ceros:
            $$|A| = \sum_{j=1}^n a_{ij}(-1)^{i+j} M_{ij}$$
            <em>Truco:</em> haz ceros antes con operaciones $F_i \leftarrow F_i + \lambda F_k$ (¡no alteran el determinante!) hasta dejar un único elemento distinto de cero en esa línea.</li>
        </ul>
      </div>
      <div class="card">
        <h4>Propiedades clave de los determinantes</h4>
        <ul>
          <li>$|A^T| = |A|$, &nbsp;&nbsp;$|A\cdot B| = |A|\cdot|B|$, &nbsp;&nbsp;$|A^{-1}| = \dfrac{1}{|A|}$.</li>
          <li>Si multiplicas <strong>una fila</strong> por $k$, $|A|$ queda multiplicado por $k$.</li>
          <li>Si multiplicas <strong>toda la matriz $n\times n$</strong> por $k$: $\mathbf{|kA| = k^n |A|}$ (¡clásico de examen!).</li>
          <li>Si intercambias dos filas/columnas, $|A|$ <strong>cambia de signo</strong>.</li>
          <li>Si una línea es nula, o dos líneas son iguales/proporcionales, o una es combinación lineal de otras $\implies |A| = 0$.</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t10-inv">3. Matriz Inversa $A^{-1}$ y Ecuaciones Matriciales</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Dos métodos para calcular $A^{-1}$ (si $|A| \neq 0$)</div>
        <ul>
          <li><strong>Por determinantes (la reina en $3\times 3$ y con parámetros):</strong>
            $$A^{-1} = \frac{1}{|A|}\cdot \big(\mathrm{Adj}(A)\big)^T$$
            (No olvides el signo $(-1)^{i+j}$ en tablero de ajedrez $\begin{smallmatrix}+&-&+\\-&+&-\\+&-&+\end{smallmatrix}$ ni <strong>trasponer</strong> la adjunta!).</li>
          <li><strong>Por Gauss–Jordan:</strong> escribe $(A \mid I)$ y transforma por filas hasta obtener $(I \mid A^{-1})$.</li>
          <li><strong>Fórmula rápida $2\times 2$:</strong> $\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1} = \dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$.</li>
        </ul>
      </div>
      <div class="warn-box">
        <div class="box-lbl">Ecuaciones Matriciales: ¡PROHIBIDO dividir por una matriz!</div>
        <p>Respeta siempre el lado (izquierda o derecha) por el que multiplicas por $A^{-1}$:</p>
        <ul>
          <li>$A\cdot X = B \implies \mathbf{X = A^{-1}\cdot B}$ &nbsp;(multiplico por la izquierda).</li>
          <li>$X\cdot A = B \implies \mathbf{X = B\cdot A^{-1}}$ &nbsp;(multiplico por la derecha).</li>
          <li>$A\cdot X + X = B \implies (A + \mathbf{I})X = B \implies X = (A+I)^{-1}B$ (¡al sacar factor común $X$, queda la identidad $I$, nunca el número $1$!).</li>
        </ul>
      </div>
    </div>

    <h3 class="sec-title" id="t10-sis">4. Rango, Teorema de Rouché–Frobenius y Regla de Cramer</h3>
    <div class="card">
      <ul>
        <li><strong>Rango de $A$ ($\mathrm{rg}(A)$):</strong> número de filas (o columnas) linealmente independientes. Equivale al orden del <strong>mayor menor (submatriz cuadrada) con determinante $\neq 0$</strong>, o al número de filas no nulas tras escalonar por <strong>Gauss</strong>.</li>
        <li><strong>Teorema de Rouché–Frobenius</strong> para el sistema $A\cdot X = B$ ($n$ incógnitas, ampliada $A^*=(A\mid B)$):
          <ul>
            <li>$\mathrm{rg}(A) \neq \mathrm{rg}(A^*) \implies$ <strong>Sistema Incompatible (SI)</strong>: no tiene solución.</li>
            <li>$\mathrm{rg}(A) = \mathrm{rg}(A^*) = n \implies$ <strong>Sistema Compatible Determinado (SCD)</strong>: solución única (resuelve por <strong>Cramer</strong> $x_i = \frac{|A_i|}{|A|}$ o por Gauss).</li>
            <li>$\mathrm{rg}(A) = \mathrm{rg}(A^*) = r < n \implies$ <strong>Sistema Compatible Indeterminado (SCI)</strong>: infinitas soluciones dependientes de $n - r$ parámetros.</li>
          </ul>
        </li>
      </ul>
    </div>

    <h3 class="sec-title" id="t10-ejercicios">5. Ejercicios Resueltos Paso a Paso</h3>
    <div class="ex-toolbar">
      <span><strong>Consejo de examen:</strong> comprueba tus cuentas verificando que $A\cdot A^{-1} = I$ o sustituyendo la solución en las ecuaciones.</span>
      <div style="display:flex;gap:8px">
        <button type="button" class="btn" data-ex-all="show">Mostrar todas</button>
        <button type="button" class="btn" data-ex-all="hide">Ocultar todas</button>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 1 · Potencia $n$-ésima de una matriz</span>
          <div class="ex-stmt">Dada $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$, halla la expresión general de $A^n$ para cualquier $n \in \mathbb{N}$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Calculamos las primeras potencias:
            $$A^2 = \begin{pmatrix}1&2\\0&1\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix} = \begin{pmatrix}1&4\\0&1\end{pmatrix}, \qquad A^3 = A^2\cdot A = \begin{pmatrix}1&6\\0&1\end{pmatrix}$$</li>
          <li>Observamos el patrón: el elemento $(1,2)$ es $2n$.</li>
          <li>Lo probamos por inducción para el paso $n \to n+1$:
            $$A^{n+1} = A^n\cdot A = \begin{pmatrix}1&2n\\0&1\end{pmatrix}\begin{pmatrix}1&2\\0&1\end{pmatrix} = \begin{pmatrix}1&2+2n\\0&1\end{pmatrix} = \begin{pmatrix}1&2(n+1)\\0&1\end{pmatrix}$$</li>
        </ol>
        <div class="final-ans">$A^n = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 2 · Propiedades de determinantes</span>
          <div class="ex-stmt">Sea $A$ una matriz cuadrada $3\times 3$ tal que $|A| = 4$. Calcula $|2A^T|$ y $|(3A)^{-1}|$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>$|2A^T| = 2^3 |A^T|$ (porque es $3\times 3$, el $2$ multiplica a las $3$ filas!). Y como $|A^T|=|A|=4$:
            $$|2A^T| = 8 \cdot 4 = 32$$</li>
          <li>$|(3A)^{-1}| = \dfrac{1}{|3A|} = \dfrac{1}{3^3 |A|} = \dfrac{1}{27 \cdot 4} = \dfrac{1}{108}$.</li>
        </ol>
        <div class="final-ans">$|2A^T| = 32, \qquad |(3A)^{-1}| = \dfrac{1}{108}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 3 · Determinante $4\times 4$ haciendo ceros</span>
          <div class="ex-stmt">Calcula el determinante: $$\Delta = \begin{vmatrix} 1 & 2 & 0 & 1 \\ 2 & 5 & 1 & 0 \\ -1 & 0 & 2 & 3 \\ 0 & 1 & -1 & 2 \end{vmatrix}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Hacemos ceros en la columna $1$ usando la fila $1$ ($F_2 \leftarrow F_2 - 2F_1$, $F_3 \leftarrow F_3 + F_1$):
            $$\Delta = \begin{vmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 1 & -2 \\ 0 & 2 & 2 & 4 \\ 0 & 1 & -1 & 2 \end{vmatrix} = 1\cdot(-1)^{1+1}\begin{vmatrix} 1 & 1 & -2 \\ 2 & 2 & 4 \\ 1 & -1 & 2 \end{vmatrix}$$</li>
          <li>Aplicamos Sarrus al determinante $3\times 3$:
            <ul>
              <li>Diagonales $+$: $(1)(2)(2) + (1)(4)(1) + (2)(-1)(-2) = 4 + 4 + 4 = 12$.</li>
              <li>Diagonales $-$: $(1)(2)(-2) + (-1)(4)(1) + (2)(1)(2) = -4 - 4 + 4 = -4$.</li>
              <li>Total: $12 - (-4) = 16$.</li>
            </ul>
          </li>
        </ol>
        <div class="final-ans">$\Delta = 16$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 4 · Matriz inversa $3\times 3$ por adjuntos</span>
          <div class="ex-stmt">Calcula la inversa de $A = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 2 & 0 & 5 \end{pmatrix}$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Calculamos $|A|$ por Sarrus (o por la 2.ª columna, que solo tiene un $1$ en $(2,2)$):
            $$|A| = 1\cdot(-1)^{2+2}\begin{vmatrix}1 & 2 \\ 2 & 5\end{vmatrix} = 5 - 4 = 1 \neq 0 \implies \exists A^{-1}$$</li>
          <li>Calculamos los $9$ adjuntos (con signos de tablero $\begin{smallmatrix}+&-&+\\-&+&-\\+&-&+\end{smallmatrix}$):
            $$\mathrm{Adj}(A) = \begin{pmatrix} 5 & 2 & -2 \\ 0 & 1 & 0 \\ -2 & -1 & 1 \end{pmatrix}$$</li>
          <li>Trasponemos y dividimos entre $|A|=1$:
            $$A^{-1} = \big(\mathrm{Adj}(A)\big)^T = \begin{pmatrix} 5 & 0 & -2 \\ 2 & 1 & -1 \\ -2 & 0 & 1 \end{pmatrix}$$</li>
        </ol>
        <div class="final-ans">$A^{-1} = \begin{pmatrix} 5 & 0 & -2 \\ 2 & 1 & -1 \\ -2 & 0 & 1 \end{pmatrix}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 5 · Ecuación matricial</span>
          <div class="ex-stmt">Despeja $X$ y calcúlala si $A\cdot X - 2X = B$, con $A = \begin{pmatrix} 3 & 1 \\ 0 & 4 \end{pmatrix}$ y $B = \begin{pmatrix} 2 & 0 \\ 4 & 2 \end{pmatrix}$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Sacamos factor común $X$ por la derecha: $(A - 2I)\cdot X = B$.</li>
          <li>Sea $M = A - 2I = \begin{pmatrix} 3-2 & 1 \\ 0 & 4-2 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$. Su determinante es $|M| = 2 \neq 0$.</li>
          <li>Inversa rápida $2\times 2$: $M^{-1} = \frac{1}{2}\begin{pmatrix} 2 & -1 \\ 0 & 1 \end{pmatrix}$.</li>
          <li>Multiplicamos por la izquierda: $X = M^{-1} B = \frac{1}{2}\begin{pmatrix} 2 & -1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 4 & 2 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 0 & -2 \\ 4 & 2 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 2 & 1 \end{pmatrix}$.</li>
        </ol>
        <div class="final-ans">$X = \begin{pmatrix} 0 & -1 \\ 2 & 1 \end{pmatrix}$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 6 · Discusión de sistema con parámetro $m$ (Rouché–Frobenius)</span>
          <div class="ex-stmt">Discute según los valores de $m \in \mathbb{R}$ y resuelve cuando $m=0$: $$\begin{cases} x + y + z = 2 \\ x + my + z = 2 \\ mx + y + z = m + 1 \end{cases}$$</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Escribimos $A = \begin{pmatrix}1 & 1 & 1 \\ 1 & m & 1 \\ m & 1 & 1\end{pmatrix}$ y calculamos $|A|$:
            $$|A| = (m + m + 1) - (m^2 + 1 + 1) = -m^2 + 2m - 1 = -(m - 1)^2$$
            Por tanto $|A| = 0 \iff m = 1$.</li>
          <li><strong>Caso 1 ($m \neq 1$):</strong> $|A| \neq 0 \implies \mathrm{rg}(A) = \mathrm{rg}(A^*) = 3 = n \implies$ <strong>SCD</strong> (solución única).</li>
          <li><strong>Caso 2 ($m = 1$):</strong> Sustituimos $m=1$ en $(A\mid B)$: las tres filas son iguales a $(1, 1, 1 \mid 2)$! Luego $\mathrm{rg}(A) = \mathrm{rg}(A^*) = 1 < 3 \implies$ <strong>SCI</strong> con $3 - 1 = 2$ parámetros ($x = 2 - \lambda - \mu,\; y=\lambda,\; z=\mu$).</li>
          <li><strong>Resolución para $m = 0$:</strong> $\begin{cases} x+y+z=2 \\ x+z=2 \\ y+z=1 \end{cases}$. De la 1.ª menos la 2.ª: $y=0$; de la 3.ª: $z=1$; de la 2.ª: $x=1$.</li>
        </ol>
        <div class="final-ans">$m\neq 1$: SCD; $m=1$: SCI (2 parám.) &nbsp;|&nbsp; Para $m=0$: $(x,y,z)=(1,0,1)$</div>
      </div>
    </div>

    <div class="exercise">
      <div class="ex-head">
        <div>
          <span class="ex-tag">Ejercicio 7 · Rango con parámetro</span>
          <div class="ex-stmt">Halla el rango de $A = \begin{pmatrix} 1 & 2 & k \\ 2 & 4 & 2 \\ 1 & 2 & 1 \end{pmatrix}$ según los valores de $k$.</div>
        </div>
        <button type="button" class="ex-toggle">Mostrar solución paso a paso</button>
      </div>
      <div class="ex-sol" hidden>
        <ol class="step-list">
          <li>Fíjate en las columnas $1$ y $2$: la columna $2$ es el doble de la columna $1$ ($C_2 = 2C_1$), por lo que $|A| = 0 \;\forall k$ y $\mathrm{rg}(A) \le 2$.</li>
          <li>Tomamos el menor de las columnas $1$ y $3$ con filas $1$ y $3$: $\begin{vmatrix} 1 & k \\ 1 & 1 \end{vmatrix} = 1 - k$.</li>
          <li>Si $k \neq 1$, ese menor es $\neq 0 \implies \mathrm{rg}(A) = 2$.</li>
          <li>Si $k = 1$, todas las filas son $(1, 2, 1)$ o proporcionales ($2, 4, 2$) $\implies \mathrm{rg}(A) = 1$.</li>
        </ol>
        <div class="final-ans">Si $k \neq 1 \implies \mathrm{rg}(A)=2$; &nbsp;si $k = 1 \implies \mathrm{rg}(A)=1$</div>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`Si $A$ es una matriz $3\times 3$ con $|A| = -2$, ¿cuánto vale $|3A|$?`,
      options: [String.raw`$-6$`, String.raw`$-18$`, String.raw`$-54$`, String.raw`$54$`],
      answer: 2,
      explanation: String.raw`$|kA| = k^n |A|$. Como $n=3$, $|3A| = 3^3 \cdot (-2) = 27 \cdot (-2) = -54$.`
    },
    {
      question: String.raw`En un sistema de $3$ ecuaciones con $3$ incógnitas, si $\mathrm{rg}(A) = 2$ y $\mathrm{rg}(A^*) = 2$, el sistema es:`,
      options: [
        String.raw`Sistema Incompatible (sin solución)`,
        String.raw`Sistema Compatible Determinado (solución única)`,
        String.raw`Sistema Compatible Indeterminado con $1$ parámetro`,
        String.raw`Sistema Compatible Indeterminado con $2$ parámetros`
      ],
      answer: 2,
      explanation: String.raw`Como $\mathrm{rg}(A) = \mathrm{rg}(A^*) = 2 < n = 3$, por Rouché–Frobenius es SCI con $n - r = 3 - 2 = 1$ grado de libertad (parámetro).`
    }
  ]
});
