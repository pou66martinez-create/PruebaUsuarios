# Proyecto React + TypeScript + Vite

Aplicaciones web con **React +
TypeScript + Vite** y Material UI.

------------------------------------------------------------------------

##  Requisitos

-   Node.js ^24.10.1 (recomendado)
-   npm

------------------------------------------------------------------------

## Comandos principales

Instalar dependencias:

``` bash
npm install
```
Levantar en desarrollo:

``` bash
npm run dev
```
``` bash
npm install @mui/icons-material
```

------------------------------------------------------------------------

## Archivos de interés

-   `src/shared/components/GenericTable` --- tabla modular (Header,
    RowCard, EmptyState).
-   `src/hooks/useUsers.ts`
-   `src/pages/Home.tsx`
-   `src/pages/UserDetail.tsx` --- detalle de usuario `/users/:id`.

------------------------------------------------------------------------

------------------------------------------------------------------------

## Parte 2 Teorica

### 1) Angular y React

**¿Qué es React y para qué sirve?**\
React es una librería para construir interfaces de usuario: te permite
crear piezas reutilizables (componentes) y actualizar la pantalla cuando
cambian los datos sin recargar la página.

**¿Qué es un componente en React y cómo se crea?**\
Un componente es una pieza de la UI (ej.: botón, tarjeta). Se crea como
función que devuelve JSX o TSX:

``` tsx
function MiComponente() {
  return <div>Hola</div>;
}
```

**Diferencia `constructor()` vs `ngOnInit()` (Angular)**\
- `constructor()` crea la instancia de la clase.\
- `ngOnInit()` se ejecuta cuando Angular ya inicializó el componente.

**¿Y en React?**\
React no tiene `ngOnInit`. En componentes funcionales se usa:

``` tsx
useEffect(() => {
  // se ejecuta al montarse
}, []);
```

------------------------------------------------------------------------

### 3) CSS / Sass

**¿Qué es Sass y ventaja sobre CSS?**\
Sass es un "preprocesador" que añade variables, anidamiento, mixins y
modularidad a CSS. Facilita organizar y reutilizar estilos.

------------------------------------------------------------------------

### 4) JavaScript / TypeScript

**Diferencia JS vs TS:**\
- JavaScript es el lenguaje normal que todos los navegadores entienden.\
- TypeScript es como JavaScript pero con “tipos”, lo que te ayuda a no cometer errores mientras escribes código.

**¿Qué son los tipos?**\
Indican qué clase de datos se espera (number, string). Ayudan a
prevenir errores y mejorar el autocompletado.

**Declarar variable:**\
- JS: `let nombre = "Ana";`\
- TS: `let nombre: string = "Ana";`

------------------------------------------------------------------------

### 5) npm (gestor de paquetes)

**¿Qué es npm?**\
Herramienta para instalar y gestionar librerías/packages en tu proyecto.

**Instalar paquete:**

``` bash
npm install nombre-paquete
```

------------------------------------------------------------------------

### 6) APIs y WebSocket

**¿Qué es una API?**\
Es una interfaz que permite pedir o enviar datos a un servidor (por
ejemplo: obtener usuarios).

**¿Qué es JSON?**\
Formato de texto para intercambiar o recibir datos. (por ejemplo 
{
  "nombre": "Ana",
  "edad": "28",
  "ciudad": "Ciudad de México"
}
)
------------------------------------------------------------------------

### 7) Patrón MVC

**¿Qué es MVC?**\
Arquitectura que divide la app en: - 
**Modelo**: datos.\
- **Vista**: lo que ve el usuario.\
- **Controlador**: la lógica que conecta ambos.

**Ventaja:** separa responsabilidades, facilita mantenimiento y
escalado.

------------------------------------------------------------------------

### 8) Pruebas unitarias e integración (Jasmine + Karma)

**¿Qué son pruebas unitarias?**\
Prueban partes pequeñas (funciones, componentes) para asegurar que
funcionan.

**Unitarias vs Integración:**\
- Unitarias: piezas aisladas.\
- Integración: cómo varias piezas funcionan juntas.

**Angular (Jasmine + Karma) --- configuración resumen:**\
Angular CLI suele incluir todo: `ng test` levanta Karma y ejecuta tests
escritos con Jasmine. Karma abre un navegador y muestra resultados.

**¿Qué tan cómodo me sentiría trabajando con Angular?**\
Ya tengo experiencia trabajando con Angular asi que no tengo ningun problema.

------------------------------------------------------------------------
