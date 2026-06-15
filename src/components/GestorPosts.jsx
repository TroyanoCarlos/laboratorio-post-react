import { useState } from "react";
import usePosts from "../hooks/usePosts";

function GestorPosts() {
  const {
    posts,
    cargando,
    error,
    agregarPost,
    eliminarPost
  } = usePosts();

  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [contenido, setContenido] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const postsFiltrados = posts.filter((post) =>
    post.title.toLowerCase().includes(busqueda.toLowerCase())
  );

  async function manejarEnvio(evento) {
    evento.preventDefault();

    if (titulo.trim() === "" || autor.trim() === "" || contenido.trim() === "") {
      alert("Debe completar el titulo, el autor y el contenido.");
      return;
    }

    if (titulo.trim().length < 5) {
      alert("El titulo debe tener minimo 5 caracteres.");
      return;
    }

    if (contenido.trim().length < 10) {
      alert("El contenido debe tener minimo 10 caracteres.");
      return;
    }

    await agregarPost(titulo, contenido, autor);

    setTitulo("");
    setAutor("");
    setContenido("");
  }

  function manejarEliminar(id) {
    const confirmar = confirm("¿Está seguro de eliminar esta publicación?");

    if (confirmar) {
      eliminarPost(id);
    }
  }

  if (cargando) {
    return (
      <section className="card">
        <p>Cargando publicaciones...</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Gestor de publicaciones</h2>
      <p>Total de publicaciones: {posts.length}</p>
      {error && <p className="error">{error}</p>}

      <form onSubmit={manejarEnvio} className="formulario">
        <label htmlFor="titulo">Titulo:</label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ingrese el titulo"
        />

        <label htmlFor="autor">Autor:</label>
        <input
          id="autor"
          type="text"
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          placeholder="Ingrese el autor"
        />

        <label htmlFor="contenido">Contenido:</label>
        <textarea
          id="contenido"
          value={contenido}
          onChange={(e) => setContenido(e.target.value)}
          placeholder="Ingrese el contenido"
          rows="4"
        />

        <button type="submit">Crear publicacion</button>
      </form>

      <hr />

      <h3>Publicaciones registradas</h3>

      <label htmlFor="busqueda">Buscar publicacion:</label>
      <input
        id="busqueda"
        type="text"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        placeholder="Buscar por titulo"
      />

      {posts.length === 0 ? (
        <p>No existen publicaciones.</p>
      ) : postsFiltrados.length === 0 ? (
        <p>No se encontraron publicaciones.</p>
      ) : (
        <div className="lista-posts">
          {postsFiltrados.map((post) => (
            <article className="post" key={post.id}>
              <h4>{post.title}</h4>
              {post.author && <p className="autor">Autor: {post.author}</p>}
              <p>{post.body}</p>

              <button
                className="btn-eliminar"
                onClick={() => manejarEliminar(post.id)}
              >
                Eliminar
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}


export default GestorPosts;
