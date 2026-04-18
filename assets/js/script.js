const formulario = document.querySelector('form');
const boton = document.getElementById('boton');
const manejarEnvio = (event) => {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const email = document.getElementById('email').value;
    const gender = document.getElementById('gender').value;
    const fecha = document.getElementById('fecnacimiento').value;
    const pais = document.querySelector('input[name="paisorigen"]:checked')?.value;
    const tyc = document.getElementById('tyc').checked;

    if (nombre === "" || apellido === "" || !gender || email === "" || fecha === "" || !pais || !tyc) {
        alert("Por favor, rellena los campos obligatorios.");
        return;
    }

    alert("Los datos fueron enviados correctamente");

    const lista = document.getElementById('lista');
    const item = document.createElement('li');
    item.textContent = `Registro exitoso: ${nombre} ${apellido} ${email} ${fecha} ${pais}`;
    lista.appendChild(item);
};

boton.addEventListener('click', manejarEnvio);