// Inicialización de EmailJS (el código IIFE o auto-ejecutable)
(function(){
    emailjs.init({
        publicKey: "egGtAANMV7LXdeCb1", // Tu Public Key
    });
})();

// Lógica del Formulario de Contacto
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const serviceID = 'service_l7e2u9o'; // Tu Service ID
    const templateID = 'template_i8d1r2o'; // Tu Template ID

    emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
            Swal.fire({
                title: '¡Reserva enviada!',
                text: 'Recibirás una confirmación pronto.',
                icon: 'success'
            });
            document.getElementById('contact-form').reset();
        }, (err) => {
            Swal.fire({
                title: 'Error de envío',
                text: 'Ocurrió un error. Por favor, inténtalo de nuevo.',
                icon: 'error'
            });
            console.log('ERROR:', err);
        });
});

// Lógica del Menú Desplegable
document.querySelector('.menu-desplegable').addEventListener('click', function() {
    document.querySelector('nav ul').classList.toggle('mostrando');
});

// Lógica del Carrusel
const slides = document.querySelectorAll('.carrusel-slide');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

showSlide(currentSlide);
setInterval(nextSlide, 5000); // Cambia de slide cada 5 segundos

// Lógica del Modal de Paquetes
const modal = document.getElementById("modal-paquete");
const modalImg = document.getElementById("modal-imagen");
const botonesVerMas = document.querySelectorAll(".paquetes-item .boton");
const spanCerrar = document.querySelector(".modal-cerrar");

botonesVerMas.forEach(boton => {
    boton.addEventListener('click', function(event) {
        event.preventDefault();
        modal.style.display = "block";
        modalImg.src = this.dataset.image;
    });
});

spanCerrar.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}