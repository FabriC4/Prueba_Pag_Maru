// =============================
// LISTA DE PRODUCTOS
// Modifica o añade objetos para cambiar el catálogo
// =============================
const productos = [
  {
    nombre: 'Alfajor Clásico',
    precio: '$120',
    imagen: 'images/peguin1.gif',
    descripcion: 'La receta tradicional con dulce de membrillo.'
  },
  {
    nombre: 'Alfajor de Dulce de Leche',
    precio: '$140',
    imagen: 'images/peguin2.gif',
    descripcion: 'Relleno generoso de nuestro dulce de leche casero.'
  },
  {
    nombre: 'Alfajor de Chocolate',
    precio: '$150',
    imagen: 'images/peguin3.gif',
    descripcion: 'Capa de chocolate semiamargo y relleno cremoso.'
  }
];

// =============================
// SONIDO DE HOVER
// Se reproduce al pasar sobre cada tarjeta
// =============================
const sonidoHover = new Audio('hover.mp3');

// =============================
// GENERAR TARJETAS DE PRODUCTO
// Construye dinámicamente cada elemento en #lista-productos
// =============================
function mostrarProductos() {
  const contenedor = document.getElementById('lista-productos');
  productos.forEach(prod => {
    const card = document.createElement('div');
    card.classList.add('producto');

    card.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}" />
      <div class="producto-content">
        <h3>${prod.nombre}</h3>
        <p>${prod.precio}</p>
        <small>${prod.descripcion}</small><br /><br />
        <button>Agregar al carrito</button>
      </div>
    `;

    // Efecto sonoro al hover
    card.addEventListener('mouseenter', () => sonidoHover.play());

    contenedor.appendChild(card);
  });
}

// Inicializa cuando el HTML está listo
window.addEventListener('DOMContentLoaded', mostrarProductos);
