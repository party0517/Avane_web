
const boton = document.getElementById('Mostrar');
const tabla = document.getElementById('miTabla');

boton.addEventListener('click', function() {
    tabla.style.display = 'table';
});

async function Refresh(e) {
    e.preventDefault();
    console.log("Obteniendo datos")
    try {
        const response = await fetch('http://127.0.0.1:5000/Refresh');
        const data = await response
    }
    catch (error) {
        console.error("There was an error handling the request", error);
    }
}
document.getElementById('refresh').addEventListener('submit', Refresh);

async function processForm(e) {
    e.preventDefault();
    const requestBody = {
        name: document.getElementById('name').value,
        code: document.getElementById('code').value
    };
    console.log(requestBody);

    const response = await fetch('http://localhost:5000/process', {
        method: 'POST',
        headers: { 'Content-type': 'application/json'},
        body: JSON.stringify(requestBody)
    });
    const result = await response.json();
    console.log(result);
}

document.getElementById('userForm').addEventListener('submit', processForm);
