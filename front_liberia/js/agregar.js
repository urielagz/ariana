const API_URL = "http://localhost:3000/libros";

const formulario = document.getElementById("formlibro");

if (formulario) {
  formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const titulo = document.getElementById("titulo").value.trim();
    const autor = document.getElementById("autor").value.trim();
    const precio = document.getElementById("precio").value;

    const libro = {
      titulo,
      autor,
      precio: Number(precio)
    };

    try {
      const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(libro)
      });

      if (!respuesta.ok) {
        throw new Error("Error al agregar el libro");
      }

      const nuevoLibro = await respuesta.json();
      alert(`Libro "${nuevoLibro.titulo}" registrado correctamente`);
      formulario.reset();
    } catch (error) {
      console.error(error);
      alert("No fue posible registrar el libro");
    }
  });
}