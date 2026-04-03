# Rutina Gym

Aplicacion web personal para registrar y seguir mi rutina de gimnasio **Upper/Lower Fase 2** en SmartFit.

## Que hace

- Seleccionar el dia de entrenamiento (Lunes, Martes, Jueves, Viernes)
- Guiar paso a paso: **Calentamiento** → **Ejercicios** → **Estiramientos**
- Mostrar fotos de referencia de cada ejercicio para identificar maquinas
- Registrar peso y reps por serie con teclado numerico optimizado para mobile
- Cronometro de descanso integrado por serie (configurable segun el ejercicio)
- Barra de progreso visual de la sesion completa
- Tips y guias de como hacer cada ejercicio nuevo
- Descargar el registro del dia como archivo Markdown
- Persistencia en localStorage (si recargas no perdes nada, se limpia al dia siguiente)

## Stack

- [Next.js 16](https://nextjs.org/) con App Router
- [Tailwind CSS v4](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) con tema [Nature de tweakcn](https://tweakcn.com)
- Tipografia: Montserrat + Merriweather + Source Code Pro
- Imagenes: [free-exercise-db](https://github.com/yuhonas/free-exercise-db)

## Levantar en local

```bash
npm install
npm run dev
```

Abre [localhost:3000](http://localhost:3000) en el browser.

## Estructura del proyecto

```
src/
├── app/
│   ├── globals.css          # Tema Nature + variables CSS
│   ├── layout.tsx           # Layout con fuentes Google
│   └── page.tsx             # App principal (toda la logica)
├── components/
│   ├── rest-timer.tsx       # Cronometro de descanso
│   └── ui/                  # Componentes shadcn/ui
└── lib/
    └── routine-data.ts      # Rutina hardcodeada con imagenes
```

## Rutina

**Upper/Lower 4 dias** — Fase 2 (8 semanas)

| Dia | Sesion | Enfoque |
|-----|--------|---------|
| Lunes | Tren Superior A | Empuje + Correctivo postural |
| Martes | Tren Inferior A | Cuadriceps + Core |
| Jueves | Tren Superior B | Jalon/Espalda + Postura |
| Viernes | Tren Inferior B | Posterior + Gluteos |

## Licencia

Uso personal. Hecho por Stiven, abril 2026.
