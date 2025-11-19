const productos = [
  { id: 1, nombre: "iPhone 11", precio: 499.999, img: "img/IPhone_11.webp" },
  { id: 2, nombre: "iPhone 11 Pro Max", precio: 615.005, img: "img/11prOmAx.webp" },
  { id: 3, nombre: "iPhone 12", precio: 627.716, img: "img/IPhone_12.webp" },
  { id: 4, nombre: "iPhone 12 Pro Max", precio: 710.456, img: "img/IPhone_12_Pro_Max.webp" },
  { id: 5, nombre: "iPhone 13", precio: 671.749, img: "img/IPhone_13.webp" },
  { id: 6, nombre: "iPhone 13 Pro Max", precio: 889.088, img: "img/Iphone13promax.webp" },
  { id: 7, nombre: "iPhone 14", precio: 685.269, img: "img/IPhone_14.webp" },
  { id: 8, nombre: "iPhone 14 Pro", precio: 906.905, img: "img/IPhone_14_Pro.webp" },
  { id: 9, nombre: "iPhone 14 Pro Max", precio: 895.447, img: "img/IPhone_14_Pro_Max.webp" },
  { id: 10, nombre: "iPhone 15", precio: 1.387427, img: "img/IPhone_15.webp" },
  { id: 11, nombre: "iPhone 15 Pro", precio: 1.551529, img: "img/iPhone_15_Pro.webp" },
  { id: 12, nombre: "iPhone 16", precio: 1.484001, img: "img/IPhone_16.webp" },
  { id: 13, nombre: "iPhone 16 Pro", precio: 1.538999, img: "img/IPhone_16_Pro.webp" },
  { id: 14, nombre: "iPhone 17", precio: 2.850010, img: "img/IPhone17.webp" },
  { id: 15, nombre: "iPhone 17 Pro", precio: 3.036053, img: "img/IPhone_17_Pro.webp" },
  { id: 16, nombre: "iPhone 17 Pro Max", precio: 3.299085, img: "img/IPhone_17_Pro_Max.webp" }
];

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedorProductos = document.getElementById("productos");
const listaCarrito = document.getElementById("lista-carrito");
const total = document.getElementById("total");
const btnFinalizar = document.getElementById("btn-finalizar");
const btnVaciar = document.getElementById("btn-vaciar");

function mostrarProductos() {
  productos.forEach((prod) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${prod.img}" alt="${prod.nombre}">
      <h3>${prod.nombre}</h3>
      <p>Precio: $${prod.precio}</p>
      <button data-id="${prod.id}">🛒 Agregar al carrito</button>
    `;

    contenedorProductos.appendChild(card);
  });
}

mostrarProductos();

function agregarAlCarrito(id) {
  const producto = productos.find((p) => p.id === id);
  carrito.push(producto);
  actualizarCarrito();
}

contenedorProductos.addEventListener("click", (e) => {
  if (e.target.tagName === "BUTTON") {
    const id = Number(e.target.getAttribute("data-id"));
    agregarAlCarrito(id);
  }
});

function actualizarCarrito() {
  listaCarrito.innerHTML = "";

  carrito.forEach((item, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${item.nombre} - $${item.precio}
      <button class="btn-eliminar" data-index="${index}">❌</button>
    `;

    listaCarrito.appendChild(li);
  });

  const totalCompra = carrito.reduce((acc, p) => acc + p.precio, 0);
  total.textContent = "Total: $" + totalCompra;

  localStorage.setItem("carrito", JSON.stringify(carrito));
}

actualizarCarrito();

listaCarrito.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn-eliminar")) {
    const index = Number(e.target.getAttribute("data-index"));
    carrito.splice(index, 1);
    actualizarCarrito();
  }
});

btnVaciar.addEventListener("click", () => {
  carrito = [];
  actualizarCarrito();
});

btnFinalizar.addEventListener("click", () => {
  carrito = [];
  listaCarrito.innerHTML = "";
  total.textContent = "Compra finalizada ✔";
  total.classList.add("finalizado");
  localStorage.setItem("carrito", JSON.stringify(carrito));
});

