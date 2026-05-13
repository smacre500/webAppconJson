// 1. SELECTORES
const inputUrl = document.getElementById("input-url");
const inputNombre = document.getElementById("input-nombre");
const inputPass = document.getElementById("input-password");
const form = document.getElementById("form-contra");
const contenedorContras = document.querySelector(".contras"); // donde se ven los divs
const inputBusqueda = document.querySelector(".filtros input"); // el filtro que busca

let contra = JSON.parse(localStorage.getItem("contra")) || [];
let terminoBusqueda = "";

// 3. FUNCIONES
const guardarEnLocalStorage = () => {
  localStorage.setItem("contra", JSON.stringify(contra));
};

const crearEntrada = (url, nombre, password) => ({
  id: Date.now(), //milisegundos que pasaron desde el 1 de enero de 1970
  url,
  nombre,
  password,
  ver: true //aparezca oculta por default
});

const eliminarEntrada = (id) => {
  contra = contra.filter(t => t.id != id);
  guardarEnLocalStorage();
  render();
};

const toggleEntrada = (id) => {
  contra = contra.map(t => {
    if (t.id == id) {
      return { ...t, ver: !t.ver };
    }
    return t;
  });
  guardarEnLocalStorage();
  render();
};

const render = () => {
  contenedorContras.innerHTML = "";
  // Si no hay nada escrito, salimos y no mostramos nada
  if (terminoBusqueda.trim() === "") {
    return; 
  }

  // si hay texto filtramos normalmente
  const filtrados = contra.filter(item => 
    item.nombre.toLowerCase().includes(terminoBusqueda.toLowerCase())
  );
    
  filtrados.forEach(t => {
    const div = document.createElement("div");
    div.className = `tarjeta-contra ${t.ver ? "ver" : ""}`;
    div.innerHTML = `
      <div class="info">
      <p><i class="fa-solid fa-user"></i></p>
        <strong>${t.nombre}</strong>
        <p>URL: <a href="${t.url}">link</a> </p>
        <p>Pass: ${t.ver ? "***********" : t.password}</p>
      </div>
      <div class="acciones">
        <button onclick="toggleEntrada(${t.id})">${t.ver ? "ver" : "viendo"}</button>
        <button onclick="eliminarEntrada(${t.id})">Cerrar</button>
      </div>
    `;
    contenedorContras.appendChild(div);
  });
};

//EVENTOS
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const url = inputUrl.value.trim();
  const nombre = inputNombre.value.trim();
  const pass = inputPass.value.trim();

  if ( !nombre || !pass) return alert("llena el campo please");
  const nuevaEntrada = crearEntrada(url, nombre, pass);
  contra.push(nuevaEntrada);
  guardarEnLocalStorage();
  render();
  form.reset();
});

//filtro de busqueda
inputBusqueda.addEventListener("input", (e) => {
  terminoBusqueda = e.target.value;
  render();
});

// 5. INIT
render();
