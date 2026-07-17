// Carga los datos guardados en localStorage y los muestra en Perfil.html
document.addEventListener('DOMContentLoaded', function() {
    const nombre = localStorage.getItem('nombreUsuario') || '';
    const correo = localStorage.getItem('correo') || '';
    const p = document.getElementById('mostrarRespuesta');
    if (p) {
        if (nombre || correo) {
            p.innerHTML = `
                <div class="user-card">
                    <img class="user-avatar" src="https://static.vecteezy.com/system/resources/thumbnails/002/318/271/small/user-profile-icon-free-vector.jpg" alt="Avatar">
                    <div class="user-details">
                        <div class="user-name">${nombre}</div>
                        <div class="user-email">${correo}</div>
                        <div class="user-pass">${localStorage.getItem('contrasena') || ''}</div>
                    </div>
                </div>
            `;
        } else {
            p.textContent = 'No hay datos de usuario guardados.';
        }
    }
});