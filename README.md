# 🎬 GIFStudio

[![Desplegado en Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://gifstudiojhay.netlify.app/dashboard/trending)

¡Bienvenido a **GIFStudio**! Una aplicación web moderna, rápida y atractiva construida con **Angular** y **Tailwind CSS** para buscar, explorar y guardar el historial de tus GIFs favoritos consumiendo la API oficial de **Giphy**.

El diseño ha sido refactorizado por completo para lucir como una plataforma tipo SaaS en modo oscuro elegante, implementando un layout dinámico y transiciones suaves.

---

## 🎨 Características Principales

- **Tema Dark SaaS Elegante**: Interfaz construida con la paleta de colores `slate` (`bg-slate-900` para fondos y `bg-slate-950` para el sidebar) que reduce la fatiga visual.
- **Diseño Masonry Puro (CSS)**: Las imágenes se distribuyen de forma orgánica utilizando columnas dinámicas de Tailwind CSS (`columns-2` a `columns-5`), optimizando el espacio sin estructuras de filas rígidas.
- **Buscador Inteligente**: Barra de búsqueda centralizada con efectos interactivos (`focus:ring-indigo-500`) y acceso directo.
- **Historial Persistente**: Tus búsquedas recientes se guardan de forma automática en el menú lateral para que puedas volver a ellas con un solo clic.
- **Efectos Visuales Premium**: Hover interactivo con zoom suave en los GIFs y overlays degradados con los títulos originales.
- **Desplazamiento Infinito**: Carga de GIFs trending optimizada que se activa dinámicamente al hacer scroll.

---

## 🛠️ Stack Tecnológico

- **Framework**: [Angular](https://angular.dev/) (Componentes Standalone)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/) (Sin dependencias externas)
- **API**: [Giphy API](https://developers.giphy.com/)

---

## 🚀 Empezar a utilizarlo

Sigue estos sencillos pasos para levantar el entorno de desarrollo local.

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd gifs-app
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Asegúrate de configurar tus credenciales de Giphy en `src/environments/environment.development.ts`:

```typescript
export const environment = {
  production: false,
  giphyApiKey: 'TU_API_KEY_DE_GIPHY',
  giphyApiUrl: 'https://api.giphy.com/v1',
};
```

### 4. Ejecutar el servidor de desarrollo

```bash
npm run dev # o ng serve
```

Navega a `http://localhost:4200/` en tu navegador. ¡La aplicación se actualizará automáticamente si realizas cambios!

---

## 💻 Comandos Útiles

- **Levantar Servidor**: `npm run dev`
- **Generar build de producción**: `npm run build`
