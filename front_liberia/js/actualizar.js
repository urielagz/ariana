const API_URL = "http://localhost:3000/libros";

async function actualizarLibro() {
  const id = document.getElementById("idLibro").value;

  const libro = {
    titulo: document.getElementById("titulo").value,
    autor: document.getElementById("autor").value,
    precio: Number(document.getElementById("precio").value)
  };

  if (!id) {
    alert("Ingresa un ID");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(libro)
    });

    if (!res.ok) throw new Error();

    alert("Libro actualizado correctamente");

  } catch {
    alert("Error al actualizar libro");
  }
}