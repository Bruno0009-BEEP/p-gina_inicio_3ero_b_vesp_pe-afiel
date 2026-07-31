function abrirDetalles(nombre, desc, precio, img) {
    document.getElementById('modalTitulo').textContent = nombre;
    document.getElementById('modalDesc').textContent = desc;
    document.getElementById('modalPrecio').textContent = precio;
    document.getElementById('modalImg').src = img;
    document.getElementById('modalDetalles').style.display = 'flex';
}

function cerrarDetalles() {
    document.getElementById('modalDetalles').style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == document.getElementById('modalDetalles')) {
        cerrarDetalles();
    }
}