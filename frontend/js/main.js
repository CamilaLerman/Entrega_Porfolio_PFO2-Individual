function copyEmail(){
    navigator.clipboard.writeText('camilalerman939@gmail.com')
        .then(() => {alert('Email copiado al portapapeles')})
        .catch(err => {alert('Error al copiar el email',err)});
}

window.copyEmail = copyEmail;

/*
const btnFlotante = document.getElementById('plus-contacto');
const btnFlotanteContainer = document.querySelector('.btn-flotante');

btnFlotante.addEventListener('click', () => {
    btnFlotanteContainer.classList.toggle('active');
});

//Función para quitar la sombra del nav en el inicio y agregarla al scrollear
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');

    if (window.scrollY > 40) {
        header.classList.add('shadow');
    } else {
        header.classList.remove('shadow');
    }
});
*/

document.addEventListener('DOMContentLoaded', () => {

    /* ========== MENÚ HAMBURGUESA ========== */
    const nav = document.querySelector('nav');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelectorAll('.nav-links a');

    if (nav && navToggle) {
        // Abrir / cerrar con el ícono
        navToggle.addEventListener('click', () => {
            nav.classList.toggle('open');

            // Cambiar icono hamburguesa a X
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-xmark');
            }
        });

        // Cerrar menú al hacer clic en un link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');

                const icon = navToggle.querySelector('i');
                if (icon) {
                    icon.classList.add('fa-bars');
                    icon.classList.remove('fa-xmark'); // o fa-times
                }
            });
        });
        // Cerrar menú al hacer clic fuera del menú
        document.addEventListener('click', (e) => {
            const clickDentroNav = nav.contains(e.target);
            if (nav.classList.contains('open') && !clickDentroNav) {
                closeMenu();
            }
        });
    }

    /* ========== BOTÓN FLOTANTE CONTACTO ========== */
    const btnFlotante = document.getElementById('plus-contacto');
    const btnFlotanteContainer = document.querySelector('.btn-flotante');

    if (btnFlotante && btnFlotanteContainer) {
        btnFlotante.addEventListener('click', () => {
            btnFlotanteContainer.classList.toggle('active');
        });
    }

    /* ========== SOMBRA DEL HEADER AL SCROLLEAR ========== */
    window.addEventListener('scroll', () => {
    const header = document.querySelector('header');

    if (window.scrollY > 40) {
        header.classList.add('shadow');
    } else {
        header.classList.remove('shadow');
    }
    });
});