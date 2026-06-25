const API_URL = "http://localhost:3000/libros";

async function buscarLibro() {
  const id = document.getElementById("idLibro").value;

  if (!id) {
    alert("Ingresa un ID");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/${id}`);

    if (!res.ok) {
      throw new Error("Libro no encontrado");
    }

    const libro = await res.json();

    document.getElementById("resultado").innerHTML = `
      <h3>📚 ${libro.titulo}</h3>
      <p><strong>Autor:</strong> ${libro.autor}</p>
      <p><strong>Precio:</strong> $${libro.precio}</p>
    `;

  } catch (error) {
    document.getElementById("resultado").innerHTML =
      "<p style='color:red;'>Libro no encontrado</p>";
  }
}