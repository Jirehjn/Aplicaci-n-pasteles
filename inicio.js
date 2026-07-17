document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const textoBusqueda = (params.get("buscar") || "").trim().toLowerCase();

  const productos = document.querySelectorAll(".producto");
  const resultado = document.getElementById("resultado-busqueda");

  if (!productos.length) return;

  let coincidencias = 0;

  productos.forEach((producto) => {
    const nombre = (producto.dataset.nombre || producto.textContent).toLowerCase();
    const coincide = nombre.includes(textoBusqueda);

    producto.style.display = coincide ? "" : "none";

    if (coincide) coincidencias++;
  });

  if (resultado) {
    if (!textoBusqueda) {
      resultado.textContent = "";
    } else if (coincidencias === 0) {
      resultado.textContent = "No se encontró el producto.";
    } else {
      resultado.textContent = `Se encontraron ${coincidencias} resultados.`;
    }
  }
});