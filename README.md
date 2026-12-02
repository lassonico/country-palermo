<div align="center">

<img src="LogoCountryBurger.svg" alt="Country Burger" width="220" />

# 🍔 Country Burger

**Menú digital y pedidos por WhatsApp para la mejor hamburguesería artesanal de Palermo, Huila.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/es/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/es/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](https://web.dev/progressive-web-apps/)

</div>

---

## 📖 Descripción

**Country Burger** es una aplicación web estática (sin backend) pensada para que los clientes del restaurante puedan explorar el menú, armar su pedido y enviarlo directamente por **WhatsApp** en pocos pasos.

El sitio funciona como una carta digital instalable (PWA), optimizada para móviles, con carrito persistente y checkout con validación de datos.

> 📍 Kr 9 No 9 - 27 · Palermo, Huila
> 🕒 Domingo a domingo · 5:00 PM – 11:00 PM
> 📞 Domicilios: 311 4662581

---

## ✨ Características

- 🍔 **Menú dinámico** generado desde JavaScript, organizado por categorías (Hamburguesas, Kids y Otros).
- 🛒 **Carrito de compras** con persistencia en `localStorage` (el pedido no se pierde al recargar).
- 📝 **Notas por producto** — el cliente puede pedir modificaciones (sin cebolla, sin salsas, etc.).
- ✅ **Checkout con validación** de nombre, teléfono, dirección y forma de pago.
- 💳 **Métodos de pago** locales: Nequi, Daviplata y Efectivo (con cálculo de cambio).
- 📲 **Envío directo a WhatsApp** con el resumen completo del pedido ya formateado.
- 🖼️ **Carrusel automático** de banners promocionales.
- 📱 **PWA instalable** mediante `manifest.json` (experiencia tipo app en el celular).
- ⚡ **Sin dependencias** ni build step: HTML, CSS y JS puros.

---

## 🛠️ Tecnologías

| Capa          | Tecnología                                  |
| ------------- | ------------------------------------------- |
| Estructura    | HTML5 semántico                             |
| Estilos       | CSS3 (custom properties, animaciones, responsive) |
| Lógica        | JavaScript (Vanilla ES6+)                   |
| Fuentes       | Google Fonts — *Bebas Neue* + *Poppins*     |
| Persistencia  | `localStorage`                              |
| Integración   | WhatsApp Click-to-Chat (`wa.me`)            |
| PWA           | Web App Manifest                            |

---

## 📂 Estructura del proyecto

```
COUNTRY BURGER/
├── index.html          # Estructura de la página y modales
├── style.css           # Estilos, tema y animaciones
├── script.js           # Menú, carrito, checkout y envío a WhatsApp
├── manifest.json       # Configuración PWA
├── LogoCountryBurger.svg
├── logo.png            # Icono de la app
├── img/                # Fotos de productos y banners
│   ├── banner1.jpg
│   ├── banner2.jpg
│   ├── banner3.jpg
│   └── ...             # Una imagen por producto (NOMBRE.jpg)
└── README.md
```

---

## 🚀 Cómo ejecutarlo

No requiere instalación de dependencias ni servidor de backend.

**Opción 1 — Abrir directamente**
Haz doble clic en `index.html`.

**Opción 2 — Servidor local (recomendado para probar la PWA)**
```bash
# Con Python
python -m http.server 8080

# O con Node.js
npx serve .
```
Luego abre `http://localhost:8080`.

> ⚠️ Algunas funciones de PWA (como el service worker) requieren ejecutarse sobre `http://localhost` o HTTPS, no abriendo el archivo con `file://`.

---

## ✏️ Personalización

### Editar el menú

Todo el catálogo vive en el arreglo `menuData` al inicio de `script.js`:

```js
{
  category: 'Hamburguesas',
  icon: '🍔',
  catDesc: 'Todas nuestras hamburguesas son preparadas con carne 100% artesanal.',
  items: [
    {
      id: 'h1',
      name: 'Country',
      desc: '150 gramos de carne 100% artesanal...',
      price: 19900
    }
  ]
}
```

- Las imágenes se cargan automáticamente desde `img/` usando el **nombre del producto en mayúsculas y sin espacios** (ej. `Country` → `img/COUNTRY.jpg`).
- Los precios se muestran formateados en pesos colombianos (`es-CO`).

### Cambiar el número de WhatsApp

En la función `submitOrder()` de `script.js`:

```js
const waLink = `https://wa.me/573114662581?text=${orderText}`;
```

Reemplaza `573114662581` por el número destino (formato internacional, sin `+` ni espacios).

### Cambiar los datos de pago

Los números de **Nequi** y **Daviplata** están en `index.html`, dentro de los modales de checkout (`#num-nequi` y `#num-daviplata`).

---

## 🌐 Despliegue

El proyecto es 100% estático, por lo que puede publicarse en cualquier hosting gratuito:

- **Netlify** — arrastra la carpeta o conecta el repositorio.
- **Vercel**
- **GitHub Pages**
- **Cloudflare Pages**

No se necesita configuración especial de build: el *output* es la raíz del proyecto.

---

## 🤝 Contribuciones

¿Ideas, mejoras o reportes de bugs? Los aportes son bienvenidos:

1. Haz un *fork* del repositorio.
2. Crea una rama: `git checkout -b feature/mi-mejora`.
3. Realiza tus cambios y haz *commit*: `git commit -m "feat: mi mejora"`.
4. Abre un *Pull Request*.

---

## 👨‍💻 Autor

Desarrollado con ❤️ por **[soynico](https://soynico.netlify.app/)**.

¿Quieres una web como esta para tu negocio? → [soynico.click](https://soynico.netlify.app/)

---

<div align="center">

**Country Burger** · Palermo, Huila 🇨🇴
*Las mejores hamburguesas artesanales, salchipapas y patacones.*

</div>
