# MYFANBOX — Storefront (`store.myfanbox.co`)

Tienda web oficial de **MYFANBOX**, marca colombiana de merch de conciertos, artículos hechos por fans para fans, **Llaveros Mini CD NFC/QR**, hoodies de gira y stickers die-cut.

El sitio está construido como una aplicación estática de alto rendimiento con **Astro**, transiciones fluidas entre vistas, estética neo-brutalista con física interactiva, carrito lateral persistente con checkout directo por **WhatsApp**, y rastreo de envíos en tiempo real conectado al backend de pedidos.

---

## Características principales

* **Estética & Motion:** Diseño neo-brutalista sobre grilla editorial (`#FAF8F2`, bordes `#18181B`, acentos amarillo `#FBBF24` / `#FDE047`), scroll suave con **Lenis**, cursor personalizado (`Crosshair`) y transiciones de página con Astro `ClientRouter`.
* **Carrito Lateral Persistente (`CartDrawer` + `cartStore`):**
  * Selección de productos, tallas (`S`, `M`, `L`, `XL`, `2XL`, `Única`) y cantidades.
  * Persistencia automática en `localStorage` (`myfanbox_cart_v1`) con sincronización reactiva mediante eventos personalizados (`myfanbox:cart-updated`).
  * Cálculo automático de subtotales en pesos colombianos (`COP`) y generación de pedido estructurado listo para enviar por **WhatsApp**.
* **Rastreo de Pedidos en Vivo (`OrderTrackerSection`):**
  * Consulta sin registro mediante código de pedido o número de guía contra `https://orders-myfanbox.onrender.com`.
  * Visualización de estado de envío, estado de pago, ciudad de destino, ítems y enlace directo a la vista `/details/:id`.
* **Experiencia Inmersiva 404 (`src/pages/404.astro`):**
  * Escena interactiva con Mini CD frenable al tacto, audio generativo/loop con `Web Audio API` sincronizado al pitch del disco, stickers arrastrables, grietas progresivas en pantalla, efectos glitch y mutación dinámica del título de la pestaña.

---

## Stack tecnológico

* **Framework:** [Astro](https://astro.build/) (Static Output + View Transitions)
* **Lenguaje:** TypeScript & Vanilla CSS (variables globales y animaciones aceleradas por GPU)
* **Scroll & Animación:** [Lenis](https://lenis.darkroom.engineering/) + Web Animations API / `requestAnimationFrame`
* **Backend de Pedidos:** API externa en `https://orders-myfanbox.onrender.com`
* **Checkout:** Integración directa vía API web de WhatsApp (`wa.me`)

---

## Estructura del proyecto

```text
MyFanBox/
├── public/
│   └── audio/                 # Pistas de audio para experiencias interactivas (ej. track-404)
├── src/
│   ├── components/
│   │   ├── CartDrawer.astro          # Carrito lateral deslizable, botón flotante y checkout WhatsApp
│   │   ├── Crosshair.astro           # Cursor interactivo personalizado
│   │   ├── OrderTrackerSection.astro # Buscador de guías y estado de pedidos en vivo
│   │   └── SiteFooter.astro          # Pie de página global con enlaces legales y contacto
│   ├── layouts/
│   │   └── BaseLayout.astro          # Layout principal, fuentes, Lenis, Footer y CartDrawer
│   ├── pages/
│   │   ├── index.astro               # Landing principal, catálogo de productos y tracker
│   │   ├── 404.astro                 # Página de error interactiva con física y audio
│   │   └── ...                       # Vistas adicionales (historia, detalles y páginas legales)
│   └── scripts/
│       └── cartStore.ts              # Estado reactivo del carrito, formato COP y persistencia
├── package.json
└── tsconfig.json
```

---

## Instalación y uso local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Matthewcin/MyFanBox.git
   cd MyFanBox
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   El sitio quedará disponible por defecto en `http://localhost:4321`.

4. **Compilar para producción:**
   ```bash
   npm run build
   ```
   Los archivos estáticos optimizados se generan en la carpeta `dist/`.

---

## Integración del carrito en tarjetas de producto

Para conectar cualquier tarjeta de producto con `CartDrawer.astro`, utiliza los atributos `data-*` soportados por el listener global:

```html
<article data-product-card data-id="hoodie-tour-01" data-name="Hoodie Oversize Tour" data-price="145000">
  <select data-product-size>
    <option value="S">S</option>
    <option value="M" selected>M</option>
    <option value="L">L</option>
    <option value="XL">XL</option>
  </select>

  <input type="number" data-product-qty value="1" min="1" max="10" />

  <button type="button" data-add-to-cart>
    Agregar a la bolsa
  </button>
</article>
```

* Si el producto no tiene selector de talla (como stickers o llaveros), se asignará automáticamente la opción **`Única`**.

---

## Configuración clave

* **Número de WhatsApp de pedidos:** Se configura mediante la prop `whatsappPhone` en `BaseLayout.astro`, `CartDrawer.astro` y `SiteFooter.astro` (formato internacional sin `+`, por ejemplo `573XXXXXXXXX`).
* **Endpoint de seguimiento:** Se configura mediante la prop `apiBaseUrl` en `OrderTrackerSection.astro` (por defecto `https://orders-myfanbox.onrender.com`).

---

## Licencia

Proyecto privado de **MYFANBOX** (`store.myfanbox.co`). Todos los derechos reservados.