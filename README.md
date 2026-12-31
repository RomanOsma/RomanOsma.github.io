# Angel Roman Osma

Estudiante del **Grado en Ingeniería en Inteligencia Artificial** de la UNED (España).
Aprendo construyendo proyectos reales y publicándolos en GitHub:
webs interactivas, aplicaciones con Python, un sistema de inventario full-stack
(Django + FastAPI) y un lakehouse en Microsoft Fabric.

**Web publicada:** <https://romanosma.github.io/>

## Qué hay en este repositorio

| Ruta | Qué es |
|---|---|
| `index.html` | Mi portafolio personal (página principal): proyectos, habilidades y contacto |
| `panel-uned.html` | Panel del Grado en IA: calendario académico, tutorías grabadas, exámenes, asignaturas y recursos de estudio |
| `curso-cero/` | Guía interactiva de Curso Cero de Matemáticas en 12 bloques: teoría desde cero, fórmulas, diagramas, autoevaluación y ejercicios resueltos |
| `cursocero.html` | Redirección a la guía de Curso Cero (dirección antigua) |
| `data/tutorias.json` | Lista de tutorías grabadas, actualizada automáticamente cada día por GitHub Actions |
| `scripts/actualizar_tutorias.py` | Script que genera `data/tutorias.json` desde el repositorio de contenidos digitales de la UNED |
| `assets/` | CSS, JavaScript e imágenes del portafolio |

## Proyectos destacados

- **Panel UNED** — `panel-uned.html`: organización del curso 2026/27 con calendario, exámenes y tutorías.
- **Correspondencia de Santa** — web navideña con Gemini como Santa y cartas guardadas en Firestore en Cloud Run: [repo](https://github.com/RomanOsma/correspondencia-santa).
- **Curso Cero de Matemáticas** — guía autosuficiente de 12 bloques con modo chuleta e impresión a PDF.
- **SCL Inventory** — inventario full-stack: [frontend con Django](https://github.com/RomanOsma/scl_frontend_django) y [backend con FastAPI](https://github.com/RomanOsma/scl_backend_fastapi).
- **Lakehouse en Microsoft Fabric** — capas Bronze, Silver y Gold: <https://github.com/RomanOsma/Fabric>
- **Plantilla Base IA** — esqueleto reutilizable para programar con IA (harness, flujo SDD, skills y scripts): [repo](https://github.com/RomanOsma/plantilla-base-ia).
- **Curso-MoureDev-IA** — curso «El nuevo programador» completado en local con Diario de Estudio y SDD: [repo](https://github.com/RomanOsma/Curso-MoureDev-IA).
- **Domótica con Home Assistant** — la casa en un solo panel con acceso remoto: [repo](https://github.com/RomanOsma/domotica-home-assistant).
- **ImagenVideo — pipeline imagen/vídeo** — estudio de producción con ComfyUI en local: [repo](https://github.com/RomanOsma/imagenvideo-pipeline).
- **Sistema Solar con IA** — 4 variantes de un sistema solar 3D generadas con IA y un orquestador que las compara: [repo](https://github.com/RomanOsma/sistema-solar-ia).
- **Voz para agentes** — voz en español para respuestas finales de OpenCode (Python, Edge TTS, faster-whisper), con push-to-talk y web móvil: [repo](https://github.com/RomanOsma/Voz).
- **UILoadBat** — interfaz Electron + Node.js para lanzar y configurar los `.bat` de Strata, con benchmark de configuraciones: [repo](https://github.com/RomanOsma/UILoadBat).

## Formación

- Grado en Ingeniería en IA · UNED (en curso)
- IBM SkillsBuild: Python, Inteligencia Artificial (aprendizaje basado en proyectos), backend con Flask/Django y Power BI
- Programa de Becas Google · Fundación SEPE: Análisis de Datos

## Contacto

- GitHub: <https://github.com/RomanOsma>
- LinkedIn: <https://www.linkedin.com/in/angel-roman-osma-861583139/>
- Email: <romanosma@gmail.com>

## Ejecutar en local

Abre `index.html` en el navegador (el portafolio) o `panel-uned.html` para el panel de la carrera. Para ver las tutorías actualizadas
(ojo: solo se cargan automáticas por `http/https`), sirve el repo con un servidor estático,
por ejemplo con la extensión Live Server de VS Code, o:

```bash
python -m http.server 8000
```
