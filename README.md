# 🛒 React Shopping Cart

Un proyecto de carrito de compras totalmente funcional desarrollado con **React**. Este proyecto simula  un e-commerce, separando la lógica de la vista mediante **Custom Hooks**.

## 🚀 Características Principales

*   **Gestión de Estado:** Manejo centralizado del carrito (agregar, eliminar, vaciar).
*   **Persistencia de Datos:** Uso de `localStorage` para que el usuario no pierda su carrito al recargar la página.
*   **Lógica de Cantidades:**
    *   Evita duplicados (si agregas el mismo ítem, suma cantidad).
    *   Límites de stock (Mínimo 1, Máximo 5 artículos por ítem).
*   **Optimización:** Uso de `useMemo` para calcular el total a pagar y verificar si el carrito está vacío sin renderizados innecesarios.
*   **Diseño:** Interfaz limpia utilizando CSS Grid y Flexbox.
    *   *Hover feature:* El carrito se despliega al pasar el mouse sobre el ícono.

## 🛠️ Tecnologías Utilizadas

*   **React** (Hooks: `useState`, `useEffect`, `useMemo`)
*   **CSS3** (Grid, Flexbox, Variables)
*   **JavaScript** (ES6+)

## 📂 Estructura del Proyecto

El código está organizado modularmente:

*   `hooks/useCart.js`: Contiene toda la lógica del carrito (Agregar, Eliminar, Validaciones, LocalStorage).
*   `data/BD.js`: Base de datos simulada con información de los productos.
*   `components/Header.jsx`: Componente de navegación que incluye la visualización de la tabla del carrito.
*   `components/Articulo.jsx`: Tarjeta individual para mostrar cada producto.

## 📸 Capturas de Pantalla

![Vista Principal](./public/img/screenshot-demo.PNG)

## 🔧 Instalación y Uso

1.  Clona el repositorio:
    ```bash
    git clone https://github.com/Ivan-Zapata/Carrito-de-compras-natural-.git
    ```

2.  Instala las dependencias:
    ```bash
    npm install
    ```

3.  Corre el servidor de desarrollo:
    ```bash
    npm run dev
    ```

## 📝 Aprendizajes

Este proyecto fue creado para practicar conceptos avanzados de React como:
*   Creación y reutilización de **Custom Hooks**.
*   Sincronización de estado con efectos secundarios (`useEffect`).
*   Derivación de estado (`useMemo`).
*   Comunicación entre componentes (Props).

---
Hecho con  por Ivan Zapata