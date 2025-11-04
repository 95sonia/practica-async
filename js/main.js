//seleccionar elemento del DOM que quiero modificar:
const infoUsuario = document.querySelector(".infoUser");

//creo un objeto con datos para pintarlos en el DOM
let objetoDatos = { nombre: "Sonia", email: "thebridge56@gmail.com" };

document.addEventListener('click', (ev) => {
    if (ev.target.matches("button ,estiloBotones")) {
        mostrarUsuario();
    }
});

/**
 * Funcion para acceder a la API y DEVUELVE una promesa
 * @returns {promesa}
 */
function accederDatos() {
    let promesa = new Promise((resolve, reject) => {
        if (true == true) {
            resolve(objetoDatos);
        } else {
            reject("No hay datos disponibles");
        }
    });
    return promesa; // siempre retorna la promesa!!!
}

/**
 * Función asíncrona que obtiene los datos y los pinta en el DOM
 * Siempre devulve una promesa
 * (Partiendo del ejercicio anterior SOLO he añadido esta funcion, la he invocado arriba dentro del evento y he borrado la funcion resolver promesa)
 */
async function mostrarUsuario() {
    try {
        const usuario = await accederDatos(); // espera a que la promesa se resuelva antes de continuar
        pintarDatos(usuario);
    } catch (error) {
        pintarError(error);
    }
}

//console.log(mostrarUsuario())

/**
 * Funcion que pinta los datos del usuario en el DOM
 * Limpia el contenedor donde se escriben los datos antes de que aparezcan para que no se repitan uno debajo de otro
 * crea un párrafo para email y otro para nombre
 */
const pintarDatos = () => {
    infoUsuario.innerHTML = "";
    const nombre = document.createElement('P');
    nombre.textContent = `Nombre: ${objetoDatos.nombre} `;
    nombre.classList.add('estiloTexto');
    const email = document.createElement('P');
    email.textContent = `Email: ${objetoDatos.email}`;
    email.classList.add('estiloTexto');
    infoUsuario.append(nombre, email);
}

/**
 * Funcion para pintar el mensaje de error en el DOM cuando no hay datos en la API
 * Limpia el contenedor antes de que añadir el mensaje para no duplicar y crea un párrafo
 */

const pintarError = () => {
    infoUsuario.innerHTML = "";
    const textoError = document.createElement('P');
    textoError.textContent = 'No hay datos disponibles';
    textoError.classList.add('estiloTexto');
    infoUsuario.append(textoError);
}


