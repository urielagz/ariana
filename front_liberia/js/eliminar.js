const API_URL = "http://localhost:3000/libros";

async function eliminarLibro() {
  const id = document.getElementById("idLibro").value;

  if (!id) {
    alert("Ingresa un ID");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!res.ok) throw new Error();

    alert("Libro eliminado correctamente");

  } catch {
    alert("Error al eliminar libro");
  }
}