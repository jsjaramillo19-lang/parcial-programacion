let estudiantes = [];
let idActualizar = null;
const urlCarreras = "https://demo6544660.mockable.io/esudiantes"; 

document.addEventListener("DOMContentLoaded", () => {
    cargarDesdeLocalStorage();
    cargarCarreras();
    document.getElementById("formCrear").addEventListener("submit", crearEstudiante);
});

function mostrarSeccion(id) {
    document.querySelectorAll(".seccion").forEach(sec => sec.classList.add("oculto"));
    document.getElementById(id).classList.remove("oculto");
}

async function cargarCarreras() {
    try {
        const res = await fetch(urlCarreras);
        const data = await res.json();

        let select = document.getElementById("carrera");
        let select2 = document.getElementById("u_carrera");

        data.forEach(c => {
            select.innerHTML += `<option value="${c}">${c}</option>`;
            select2.innerHTML += `<option value="${c}">${c}</option>`;
        });

    } catch (error) {
        alert("Error cargando carreras.");
    }
}

function guardarLocalStorage() {
    localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
}

function cargarDesdeLocalStorage() {
    const data = localStorage.getItem("estudiantes");
    if (data) estudiantes = JSON.parse(data);
}

function crearEstudiante(e) {
    e.preventDefault();

    const nuevo = {
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        edad: document.getElementById("edad").value,
        carrera: document.getElementById("carrera").value,
        estrato: document.getElementById("estrato").value
    };

    estudiantes.push(nuevo);
    guardarLocalStorage();
    listarEstudiantes();
    alert("Estudiante creado");
    e.target.reset();
}

function listarEstudiantes() {
    let tbody = document.querySelector("#tablaEstudiantes tbody");
    tbody.innerHTML = "";

    estudiantes.forEach((est, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${index}</td>
                <td>${est.nombre}</td>
                <td>${est.apellido}</td>
                <td>${est.edad}</td>
                <td>${est.carrera}</td>
                <td>${est.estrato}</td>
                <td><button onclick="abrirModal(${index})">Editar</button></td>
            </tr>
        `;
    });
}

listarEstudiantes();

function eliminarEstudiante() {
    let id = document.getElementById("idEliminar").value;

    if (id < 0 || id >= estudiantes.length) {
        alert("ID no válido");
        return;
    }

    estudiantes.splice(id, 1);
    guardarLocalStorage();
    listarEstudiantes();
    alert("Estudiante eliminado");
}

function abrirModal(id) {
    idActualizar = id;
    let est = estudiantes[id];

    document.getElementById("u_nombre").value = est.nombre;
    document.getElementById("u_apellido").value = est.apellido;
    document.getElementById("u_edad").value = est.edad;
    document.getElementById("u_carrera").value = est.carrera;
    document.getElementById("u_estrato").value = est.estrato;

    document.getElementById("modalActualizar").classList.remove("oculto");
}

function cerrarModal() {
    const modal = document.getElementById("modalActualizar");
    modal.classList.add("oculto");
}

function guardarActualizacion() {
    estudiantes[idActualizar] = {
        nombre: document.getElementById("u_nombre").value,
        apellido: document.getElementById("u_apellido").value,
        edad: document.getElementById("u_edad").value,
        carrera: document.getElementById("u_carrera").value,
        estrato: document.getElementById("u_estrato").value
    };

    guardarLocalStorage();
    listarEstudiantes();
    cerrarModal();
    alert("Estudiante actualizado correctamente");
}
