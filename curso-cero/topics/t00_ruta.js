window.CURSO_TOPICS.push({
  id: "tema-00",
  shortNum: "00",
  badge: "Bloque 0 · Hoja de Ruta",
  title: "Mapa de Ruta al Grado en IA y los 7 Errores Prohibidos",
  navTitle: "Hoja de Ruta y Errores",
  navSub: "Cómo estudiar y evitar fallos",
  subtitle: "Visión global de los 10 bloques de tu lista + el Puente UNED: qué necesitas dominar antes de enfrentarte a Fundamentos de Cálculo (71031010) y Fundamentos Algebraicos (71031027).",
  unedLink: "En la UNED, un resultado final correcto sin desarrollo ni justificación rigurosa no puntúa. Este bloque blinda tu base algebraica para evitar los fallos de cálculo que arruinan ejercicios enteros.",
  sections: [
    { id: "t00-mapa", label: "Mapa de ruta del temario" },
    { id: "t00-errores", label: "Los 7 errores clásicos en álgebra" },
    { id: "t00-guia", label: "Guía por asignaturas de 1.º" }
  ],
  html: String.raw`
    <h3 class="sec-title" id="t00-mapa">1. Mapa de Ruta del Curso Cero</h3>
    <p class="prose-only">El temario está ordenado en progresión estricta: el álgebra básica (Temas 1–5) sostiene el análisis de funciones y el cálculo diferencial/integral (Temas 6–9), mientras que el bloque de matrices y sistemas (Tema 10) abre la puerta a <em>Fundamentos Algebraicos</em> y al aprendizaje automático.</p>

    <figure class="diagram-card">
      <img src="assets/diagrams/00_mapa_ruta_uned.svg" alt="Mapa de ruta del Curso Cero de Matemáticas hacia el Grado en Ingeniería en IA de la UNED">
      <figcaption>Dependencias entre los 10 temas base y el bloque puente universitario UNED.</figcaption>
    </figure>

    <div class="grid-3">
      <div class="card">
        <div class="box-lbl" style="color:var(--c-blue)">Fase 1 · Base Algebraica</div>
        <p><strong>Temas 1 a 5:</strong> Polinomios, Ruffini, fracciones algebraicas, inecuaciones, logaritmos, sistemas no lineales y trigonometría. Sin fluidez aquí, los límites y las integrales se atascan.</p>
      </div>
      <div class="card">
        <div class="box-lbl" style="color:var(--c-green)">Fase 2 · Análisis y Cálculo</div>
        <p><strong>Temas 6 a 9:</strong> Dominios, límites, indeterminaciones, asíntotas, derivadas, optimización, integrales y cálculo de áreas. Base directa de <em>Fundamentos de Cálculo</em> y del descenso del gradiente.</p>
      </div>
      <div class="card">
        <div class="box-lbl" style="color:var(--c-amber)">Fase 3 · Álgebra Lineal y Puente</div>
        <p><strong>Temas 10 y 11:</strong> Matrices, determinantes, Rouché–Frobenius, números complejos, vectores, Bolzano, Taylor, notación $\Sigma / \Pi$ e inducción matemática.</p>
      </div>
    </div>

    <h3 class="sec-title" id="t00-errores">2. Los 7 Errores Más Comunes que Nunca Debes Cometer</h3>
    <p class="prose-only">Basado en los fallos reales más repetidos en exámenes (vídeo clásico de <em>Profesor10demates</em>). Repásalos antes de cada tema:</p>

    <div class="table-wrap">
      <table class="math-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Error mortal ❌</th>
            <th>Forma correcta ✅</th>
            <th>Por qué ocurre y regla de oro</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>1</strong></td>
            <td>$(a+b)^2 = a^2 + b^2$<br>$(a-b)^2 = a^2 - b^2$</td>
            <td>$(a\pm b)^2 = a^2 \pm 2ab + b^2$</td>
            <td>La potencia <strong>no</strong> es distributiva respecto a la suma o resta. ¡Falta el doble producto!</td>
          </tr>
          <tr>
            <td><strong>2</strong></td>
            <td>$(3x)^2 = 3x^2$<br>$\left(\frac{x}{3}\right)^2 = \frac{x^2}{3}$</td>
            <td>$(3x)^2 = 9x^2$<br>$\left(\frac{x}{3}\right)^2 = \frac{x^2}{9}$</td>
            <td>En producto y cociente, el exponente afecta a <strong>todos</strong> los factores (números y letras).</td>
          </tr>
          <tr>
            <td><strong>3</strong></td>
            <td>$\frac{x + 5}{x} = 5$<br>$\frac{x^2 + 3}{x + 1} = \frac{x + 3}{1}$</td>
            <td>Solo se simplifican <strong>factores multiplicando</strong>:<br>$\frac{x(x+5)}{x} = x+5$</td>
            <td>Nunca taches sumandos sueltos entre numerador y denominador. Primero <strong>factoriza</strong> todo.</td>
          </tr>
          <tr>
            <td><strong>4</strong></td>
            <td>$\frac{a + b}{a + c} \neq \frac{a}{a} + \frac{b}{c}$</td>
            <td>$\frac{a + b}{c} = \frac{a}{c} + \frac{b}{c}$</td>
            <td>Puedes partir una fracción por el <strong>numerador</strong>, jamás por el denominador.</td>
          </tr>
          <tr>
            <td><strong>5</strong></td>
            <td>$-\frac{x - 3}{2} = \frac{-x - 3}{2}$</td>
            <td>$-\frac{x - 3}{2} = \frac{-(x-3)}{2} = \frac{-x + 3}{2}$</td>
            <td>La raya de fracción actúa como un paréntesis invisible: el signo menos afecta a <strong>todo</strong> el numerador.</td>
          </tr>
          <tr>
            <td><strong>6</strong></td>
            <td>$\sqrt{a^2 + b^2} = a + b$</td>
            <td>No se puede separar la raíz de una suma.<br>$\sqrt{x^2} = |x|$</td>
            <td>Igual que la potencia: la raíz solo distribuye en productos y cocientes ($\sqrt{ab}=\sqrt{a}\sqrt{b}$ para $a,b\ge 0$).</td>
          </tr>
          <tr>
            <td><strong>7</strong></td>
            <td>Dividir por $x$ o multiplicar por $(x-2)$ en ecuaciones/inecuaciones sin pensar</td>
            <td>Pasar todo a un lado y <strong>sacar factor común</strong>; en inecuaciones <strong>no</strong> multiplicar en cruz por expresiones con $x$</td>
            <td>Si divides entre $x$ pierdes la solución $x=0$; si multiplicas una inecuación por $(x-2)$ no sabes si cambia el signo.</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="tip-box">
      <div class="box-lbl">Regla de supervivencia en la UNED</div>
      <p>Escribe cada paso en vertical indicando qué propiedad o teorema aplicas (por ejemplo: <em>«como $f$ es continua en $[a,b]$ y cambia de signo...»</em> o <em>«comprobamos en la ecuación original porque elevamos al cuadrado»</em>). Usa el botón <strong>Modo Chuleta</strong> arriba cuando quieras repasar únicamente fórmulas y alertas.</p>
    </div>

    <h3 class="sec-title" id="t00-guia">3. Conexión Directa con tus Asignaturas de 1.º (Código 7103)</h3>
    <div class="grid-2">
      <div class="formula-box">
        <div class="box-lbl">Fundamentos de Cálculo (71031010)</div>
        <ul>
          <li><strong>Números reales y valor absoluto:</strong> Temas 2 y 11.</li>
          <li><strong>Funciones elementales y dominios:</strong> Temas 3, 5 y 6.</li>
          <li><strong>Límites, asíntotas y continuidad:</strong> Tema 7 + Teorema de Bolzano.</li>
          <li><strong>Derivadas, L'Hôpital, Taylor y optimización:</strong> Temas 8 y 11.</li>
          <li><strong>Integrales (partes, cambio, racionales) y áreas:</strong> Temas 1 (fracc. simples) y 9.</li>
        </ul>
      </div>
      <div class="amber-box">
        <div class="box-lbl">Fundamentos Algebraicos (71031027) y Lógica (71031033)</div>
        <ul>
          <li><strong>Números complejos (forma binómica, polar, Euler):</strong> Tema 11.</li>
          <li><strong>Matrices, determinantes, inversa, Gauss y Rouché:</strong> Tema 10.</li>
          <li><strong>Vectores, ortogonalidad y proyecciones:</strong> Temas 5 y 11.</li>
          <li><strong>Sumatorios $\Sigma$, lógica, conjuntos e inducción:</strong> Tema 11.</li>
          <li><strong>Logaritmos y exponenciales en IA:</strong> entropía, softmax, sigmoide y complejidad $O(\log n)$ (Temas 3 y 4).</li>
        </ul>
      </div>
    </div>
  `,
  quiz: [
    {
      question: String.raw`¿Cuál de las siguientes igualdades algebraicas es SIEMPRE verdadera para cualesquiera $x, y \in \mathbb{R}$?`,
      options: [
        String.raw`$(x - 3)^2 = x^2 - 9$`,
        String.raw`$\frac{x + 4}{x} = 4$`,
        String.raw`$(2x)^2 - 4x = 4x(x - 1)$`,
        String.raw`$\sqrt{x^2 + 9} = x + 3$`
      ],
      answer: 2,
      explanation: String.raw`$(2x)^2 - 4x = 4x^2 - 4x = 4x(x-1)$. Las demás son falsas: $(x-3)^2 = x^2 - 6x + 9$, no se pueden simplificar sumandos sueltos en $\frac{x+4}{x}$, y la raíz no distribuye sobre sumas.`
    },
    {
      question: String.raw`Al resolver la ecuación $x^2 = 5x$, ¿qué ocurre si divides ambos miembros entre $x$?`,
      options: [
        String.raw`Se obtiene la única solución $x = 5$.`,
        String.raw`Se pierde la solución $x = 0$; lo correcto es factorizar $x(x - 5) = 0$.`,
        String.raw`La ecuación deja de tener sentido para $x > 0$.`,
        String.raw`Solo se puede dividir si $x < 0$.`
      ],
      answer: 1,
      explanation: String.raw`Nunca dividas por una incógnita sin considerar el caso en que valga $0$. Pasando todo a un lado: $x^2 - 5x = 0 \implies x(x-5)=0 \implies x=0 \text{ ó } x=5$.`
    }
  ]
});
