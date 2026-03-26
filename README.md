# Pensum ISC — Universidad O&M
## Ionic 7 + Angular 17 (Standalone Components)

Aplicación móvil que despliega el pensum completo de la carrera de **Ingeniería en Sistemas y Computación** de la Universidad Organización & Métodos (O&M).

---

## Funcionalidades

- 11 cuatrimestres desplegables con acordeón
- 58 materias con descripción completa al hacer click
- Modal inferior con detalle: descripción, créditos, área y prerrequisitos
- Buscador en tiempo real (por nombre, código o área)
- Código de colores único por cuatrimestre
- Ícono de área (matemática, programación, redes, etc.)
- Badge de créditos por materia y cuatrimestre
- Indicador de prerrequisito (amarillo) o sin prereq (verde)
- Estadísticas globales: cuatrimestres, materias y créditos totales
- Dark Mode automático

---

## Instalación

```bash
# 1. Entra a la carpeta
cd ionic-pensum

# 2. Instala dependencias
npm install

# 3. Instala Ionic CLI si no lo tienes
npm install -g @ionic/cli

# 4. Corre la app
ionic serve
```

---

## Estructura

```
src/
├── app/
│   ├── pensum/
│   │   ├── pensum.model.ts          ← Tipos: Materia, Cuatrimestre, Area
│   │   ├── pensum.service.ts        ← Datos completos del pensum O&M
│   │   ├── pensum.page.ts           ← Lógica: búsqueda, filtros, modal
│   │   ├── pensum.page.html         ← Template: acordeón + modal detalle
│   │   ├── pensum.page.scss         ← Estilos
│   │   └── materia-detail.component.ts
│   ├── app.component.ts
│   └── app.routes.ts
├── theme/variables.css              ← Colores O&M (azul marino + dorado)
├── global.scss
└── index.html
```
